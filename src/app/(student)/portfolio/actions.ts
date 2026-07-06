"use server";

import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

async function getUserId() {
  // Read demo user ID from cookie (set by AccessGate / login flow)
  const h = await headers();
  const cookie = h.get("cookie") || "";
  const match = cookie.match(/demo_user=([^;]+)/);
  if (match) return match[1];

  // Dev mode fallback
  if (process.env.NODE_ENV !== "production") return "dev-user-001";

  // Production: use Better Auth
  const session = await auth.api.getSession({ headers: h });
  if (!session?.user?.id) redirect("/login");
  return session.user.id;
}

// Gracefully handle DB not connected yet
async function safeQuery<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

export async function getPortfolioOverview() {
  const userId = await getUserId();
  const weekAgo = new Date(Date.now() - 7 * 86400000);

  // Optimized: 3 queries instead of 20
  const [counts, timelineData, writingSubs] = await Promise.all([
    // Query 1: all counts + profile in one shot
    safeQuery(() => db.user.findUnique({
      where: { id: userId },
      select: {
        profile: { select: { classGroup: true, chineseName: true, englishName: true } },
        _count: { select: { academicRecords: true, activities: true, awards: true, talents: true, reflections: true, standardizedTests: true, counselingRecords: true, userApplicationItems: true } },
      },
    }), null),
    // Query 2: timeline data
    safeQuery(async () => {
      const [academic, activities, awards, reflections] = await Promise.all([
        db.academicRecord.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 5, select: { id: true, subject: true, score: true, examDate: true, createdAt: true } }),
        db.activity.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 5, select: { id: true, name: true, volunteerHours: true, startDate: true, createdAt: true } }),
        db.award.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 5, select: { id: true, name: true, date: true, createdAt: true } }),
        db.reflection.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 5, select: { id: true, title: true, date: true, createdAt: true } }),
      ]);
      const entries: Array<{ id: string; type: string; title: string; date: string }> = [];
      academic.forEach((r: any) => entries.push({ id: r.id, type: "academic", title: `${r.subject}: ${r.score}`, date: (r.examDate ?? r.createdAt).toISOString().split("T")[0] }));
      activities.forEach((a: any) => entries.push({ id: a.id, type: "activity", title: a.name + (a.volunteerHours ? ` (${a.volunteerHours}h)` : ""), date: (a.startDate ?? a.createdAt).toISOString().split("T")[0] }));
      awards.forEach((a: any) => entries.push({ id: a.id, type: "award", title: a.name, date: (a.date ?? a.createdAt).toISOString().split("T")[0] }));
      reflections.forEach((r: any) => entries.push({ id: r.id, type: "reflection", title: r.title, date: (r.date ?? r.createdAt).toISOString().split("T")[0] }));
      return entries.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 15);
    }, []),
    // Query 3: service hours + upcoming + recent + writing stats (aggregated)
    safeQuery(() => Promise.all([
      db.activity.aggregate({ where: { userId, type: "SERVICE" }, _sum: { volunteerHours: true } }),
      db.userApplicationItem.count({ where: { userId, status: { in: ["tracking", "registered"] } } }),
      db.userApplicationItem.count({ where: { userId } }),
      db.academicRecord.count({ where: { userId, createdAt: { gte: weekAgo } } }),
      db.activity.count({ where: { userId, createdAt: { gte: weekAgo } } }),
      db.award.count({ where: { userId, createdAt: { gte: weekAgo } } }),
      db.submission.findMany({ where: { studentId: userId }, select: { score: true } }),
    ]), [{ _sum: { volunteerHours: 0 } }, 0, 0, 0, 0, 0, []]),
  ]);

  const c = counts?._count;
  const [serviceAgg, upcomingCount, trackedCount, recentA, recentB, recentC, subs] = writingSubs as any;
  const scored = (subs as any[]).filter((s: any) => s.score != null).map((s: any) => s.score!);

  return {
    hasProfile: !!(counts?.profile?.chineseName || counts?.profile?.englishName),
    academicCount: c?.academicRecords || 0,
    activityCount: c?.activities || 0,
    awardCount: c?.awards || 0,
    talentCount: c?.talents || 0,
    reflectionCount: c?.reflections || 0,
    totalVolunteerHours: Math.round(((serviceAgg as any)._sum?.volunteerHours ?? 0) * 10) / 10,
    trackedCount: trackedCount || 0,
    testsCount: c?.standardizedTests || 0,
    recentCount: (recentA || 0) + (recentB || 0) + (recentC || 0),
    upcomingCount: upcomingCount || 0,
    counselingCount: c?.counselingRecords || 0,
    writingStats: {
      totalEssays: (subs as any[]).length,
      avgScore: scored.length > 0 ? Math.round(scored.reduce((a: number, b: number) => a + b, 0) / scored.length) : 0,
      lastScore: scored.length > 0 ? scored[scored.length - 1] : 0,
    },
    timeline: timelineData,
  };
}

// --- Student Profile ---
export async function getProfile() {
  const userId = await getUserId();
  return safeQuery(() => db.studentProfile.findUnique({ where: { userId } }), null);
}

export async function upsertProfile(data: {
  chineseName?: string;
  englishName?: string;
  classGroup?: string;
  homeroomTeacher?: string;
  collegeCounselor?: string;
  targetCountries?: string[];
  targetMajors?: string[];
  targetSchoolsByCountry?: Record<string, string[]>;
}) {
  const userId = await getUserId();
  const payload = {
    chineseName: data.chineseName,
    englishName: data.englishName,
    classGroup: data.classGroup,
    homeroomTeacher: data.homeroomTeacher,
    collegeCounselor: data.collegeCounselor,
    targetCountries: data.targetCountries as any,
    targetMajors: data.targetMajors as any,
    targetSchoolsByCountry: data.targetSchoolsByCountry as any,
  };
  return db.studentProfile.upsert({
    where: { userId },
    create: { userId, ...payload },
    update: payload,
  });
}

// --- Academic Records ---
export async function getAcademicRecords() {
  const userId = await getUserId();
  return safeQuery(
    () => db.academicRecord.findMany({ where: { userId }, orderBy: { examDate: "desc" } }),
    []
  );
}

export async function createAcademicRecord(data: {
  term: string;
  subject: string;
  syllabus?: string;
  score: string;
  examType: string;
  examDate: Date;
  notes?: string;
}) {
  if (!data.term || !data.subject || !data.score) throw new Error("Missing required fields: term, subject, score");
  const userId = await getUserId();
  return db.academicRecord.create({ data: { userId, ...data } });
}

export async function deleteAcademicRecord(id: string) {
  const userId = await getUserId();
  return db.academicRecord.deleteMany({ where: { id, userId } });
}

// --- Activities ---
export async function getActivities() {
  const userId = await getUserId();
  return safeQuery(
    () => db.activity.findMany({ where: { userId }, orderBy: { sortOrder: "asc" } }),
    []
  );
}

export async function createActivity(data: {
  name: string;
  type: string;
  organization?: string;
  role?: string;
  description: string;
  startDate: Date;
  endDate?: Date;
  hoursPerWeek?: number;
  weeksPerYear?: number;
  ongoing?: boolean;
  volunteerHours?: number;
}) {
  if (!data.name || !data.startDate) throw new Error("Missing required fields: name, startDate");
  const userId = await getUserId();
  const maxSort = await db.activity.findFirst({ where: { userId }, orderBy: { sortOrder: "desc" }, select: { sortOrder: true } });
  return db.activity.create({ data: { userId, ...data, sortOrder: (maxSort?.sortOrder ?? 0) + 1 } });
}

export async function updateActivity(id: string, data: any) {
  const userId = await getUserId();
  return db.activity.update({ where: { id, userId }, data });
}
export async function updateAward(id: string, data: any) {
  const userId = await getUserId();
  return db.award.update({ where: { id, userId }, data });
}
export async function updateActivitySortOrder(items: { id: string; sortOrder: number }[]) {
  const userId = await getUserId();
  await Promise.all(
    items.map(({ id, sortOrder }) =>
      db.activity.updateMany({ where: { id, userId }, data: { sortOrder } })
    )
  );
}

export async function deleteActivity(id: string) {
  const userId = await getUserId();
  return db.activity.deleteMany({ where: { id, userId } });
}

// --- Awards ---
export async function getAwards() {
  const userId = await getUserId();
  return safeQuery(
    () => db.award.findMany({ where: { userId }, orderBy: { date: "desc" } }),
    []
  );
}

export async function createAward(data: {
  name: string;
  competition?: string;
  level: string;
  date: Date;
  description?: string;
}) {
  if (!data.name || !data.date) throw new Error("Missing required fields: name, date");
  const userId = await getUserId();
  return db.award.create({ data: { userId, ...data } });
}

export async function deleteAward(id: string) {
  const userId = await getUserId();
  return db.award.deleteMany({ where: { id, userId } });
}

// --- Talents ---
export async function getTalents() {
  const userId = await getUserId();
  return safeQuery(
    () => db.talent.findMany({ where: { userId }, orderBy: { createdAt: "desc" } }),
    []
  );
}

export async function createTalent(data: {
  name: string;
  category: string;
  level?: string;
  description?: string;
}) {
  if (!data.name) throw new Error("Missing required field: name");
  const userId = await getUserId();
  return db.talent.create({ data: { userId, ...data } });
}

export async function updateTalent(id: string, data: {
  name?: string;
  category?: string;
  level?: string;
  description?: string;
}) {
  const userId = await getUserId();
  return db.talent.updateMany({ where: { id, userId }, data });
}

export async function deleteTalent(id: string) {
  const userId = await getUserId();
  return db.talent.deleteMany({ where: { id, userId } });
}

// --- Reflections ---
export async function getReflections() {
  const userId = await getUserId();
  return safeQuery(
    () => db.reflection.findMany({ where: { userId }, orderBy: { date: "desc" } }),
    []
  );
}

export async function createReflection(data: {
  title: string;
  content: string;
  tags: string[];
  date: Date;
}) {
  if (!data.title || !data.date) throw new Error("Missing required fields: title, date");
  const userId = await getUserId();
  return db.reflection.create({ data: { userId, ...data } });
}

export async function updateReflection(id: string, data: { title?: string; content?: string; tags?: string[]; date?: Date }) {
  const userId = await getUserId();
  return db.reflection.updateMany({ where: { id, userId }, data });
}

export async function deleteReflection(id: string) {
  const userId = await getUserId();
  return db.reflection.deleteMany({ where: { id, userId } });
}

// --- Counseling Records ---
export async function getCounselingRecords() {
  const userId = await getUserId();
  return safeQuery(
    () => db.counselingRecord.findMany({ where: { userId }, orderBy: { sessionDate: "desc" } }),
    []
  );
}

export async function createCounselingRecord(data: {
  sessionDate: Date;
  participants: string;
  selfReview: string;
  teacherNote: string;
  familyPlan: string;
  followUp?: string;
}) {
  if (!data.sessionDate) throw new Error("Missing required field: sessionDate");
  const userId = await getUserId();
  return db.counselingRecord.create({ data: { userId, ...data } });
}

export async function updateCounselingRecord(id: string, data: {
  sessionDate?: Date;
  participants?: string;
  selfReview?: string;
  teacherNote?: string;
  familyPlan?: string;
  followUp?: string;
}) {
  const userId = await getUserId();
  return db.counselingRecord.updateMany({ where: { id, userId }, data });
}

export async function deleteCounselingRecord(id: string) {
  const userId = await getUserId();
  return db.counselingRecord.deleteMany({ where: { id, userId } });
}

// --- Standardized Tests ---
export async function getStandardizedTests() {
  const userId = await getUserId();
  return safeQuery(
    () => db.standardizedTest.findMany({ where: { userId }, orderBy: { examDate: "desc" } }),
    []
  );
}

export async function createStandardizedTest(data: {
  examName: string;
  score: string;
  subScores?: Record<string, number>;
  examDate: Date;
  notes?: string;
}) {
  if (!data.examName || !data.score || !data.examDate) throw new Error("Missing required fields: examName, score, examDate");
  const userId = await getUserId();
  return db.standardizedTest.create({
    data: {
      userId,
      examName: data.examName,
      score: data.score,
      subScores: data.subScores ?? undefined,
      examDate: data.examDate,
      notes: data.notes,
    },
  });
}

export async function deleteStandardizedTest(id: string) {
  const userId = await getUserId();
  return db.standardizedTest.deleteMany({ where: { id, userId } });
}

// --- Application Tracking (申请规划) ---

export async function getTrackedItems() {
  const userId = await getUserId();
  return safeQuery(
    () => db.userApplicationItem.findMany({ where: { userId }, orderBy: { createdAt: "desc" } }),
    []
  );
}

export async function trackItem(itemKey: string, itemType: string, notes?: string) {
  const userId = await getUserId();
  // 幂等 — 已存在则返回已有记录
  const existing = await db.userApplicationItem.findUnique({
    where: { userId_itemKey: { userId, itemKey } },
  });
  if (existing) return existing;
  return db.userApplicationItem.create({
    data: { userId, itemKey, itemType, notes },
  });
}

export async function updateTrackedItemStatus(id: string, status: string) {
  const userId = await getUserId();
  return db.userApplicationItem.updateMany({
    where: { id, userId },
    data: { status },
  });
}

export async function untrackItem(id: string) {
  const userId = await getUserId();
  return db.userApplicationItem.deleteMany({ where: { id, userId } });
}

// --- Writing Lab ---
export async function getRecentSubmissions() {
  const userId = await getUserId();
  return safeQuery(
    () => db.submission.findMany({
      where: { studentId: userId },
      orderBy: { submittedAt: "desc" },
      take: 5,
      select: { id: true, score: true, feedback: true, submittedAt: true, assignment: { select: { title: true } } },
    }),
    []
  );
}

// --- Aggregated Timeline ---
export async function getAggregatedTimeline() {
  const userId = await getUserId();
  type TimelineEvent = { id: string; type: string; module: string; title: string; date: string; href: string };

  const events: TimelineEvent[] = [];

  const [academic, activities, awards, reflections, tests, counseling, tracked] = await Promise.all([
    safeQuery(() => db.academicRecord.findMany({ where: { userId }, orderBy: { examDate: "desc" } }), []),
    safeQuery(() => db.activity.findMany({ where: { userId }, orderBy: { startDate: "desc" } }), []),
    safeQuery(() => db.award.findMany({ where: { userId }, orderBy: { date: "desc" } }), []),
    safeQuery(() => db.reflection.findMany({ where: { userId }, orderBy: { date: "desc" } }), []),
    safeQuery(() => db.standardizedTest.findMany({ where: { userId }, orderBy: { examDate: "desc" } }), []),
    safeQuery(() => db.counselingRecord.findMany({ where: { userId }, orderBy: { sessionDate: "desc" } }), []),
    safeQuery(() => db.userApplicationItem.findMany({ where: { userId }, orderBy: { targetDate: "asc" } }), []),
  ]);

  academic.forEach((r: any) => events.push({ id: r.id, type: "academic", module: "Academic", title: `${r.subject}: ${r.score}`, date: (r.examDate ?? r.createdAt).toISOString().split("T")[0], href: "/portfolio/academic" }));
  activities.forEach((a: any) => events.push({ id: a.id, type: "activity", module: "Activity", title: a.name, date: (a.startDate ?? a.createdAt).toISOString().split("T")[0], href: "/portfolio/activities" }));
  awards.forEach((a: any) => events.push({ id: a.id, type: "award", module: "Award", title: a.name, date: (a.date ?? a.createdAt).toISOString().split("T")[0], href: "/portfolio/awards" }));
  reflections.forEach((r: any) => events.push({ id: r.id, type: "reflection", module: "Reflection", title: r.title, date: (r.date ?? r.createdAt).toISOString().split("T")[0], href: "/portfolio/reflections" }));
  tests.forEach((t: any) => events.push({ id: t.id, type: "test", module: "Test", title: `${t.examName}: ${t.score}`, date: (t.examDate ?? t.createdAt).toISOString().split("T")[0], href: "/portfolio/tests" }));
  counseling.forEach((c: any) => events.push({ id: c.id, type: "counseling", module: "Counseling", title: `Counseling Session`, date: (c.sessionDate ?? c.createdAt).toISOString().split("T")[0], href: "/portfolio/counseling" }));
  tracked.forEach((t: any) => {
    if (t.targetDate) events.push({ id: t.id, type: "deadline", module: "Deadline", title: t.itemKey, date: new Date(t.targetDate).toISOString().split("T")[0], href: "/portfolio/apply" });
  });

  return events.sort((a, b) => b.date.localeCompare(a.date));
}

// --- Data Completeness Check ---
export async function checkDataCompleteness() {
  const userId = await getUserId();
  const checks: Array<{ module: string; label: string; href: string; status: "ok" | "incomplete" | "missing"; issue: string }> = [];

  const profile = await safeQuery(() => db.studentProfile.findUnique({ where: { userId } }), null);
  if (!profile) checks.push({ module: "profile", label: "Profile", href: "/portfolio/profile", status: "missing", issue: "Not started" });
  else {
    if (!profile.chineseName && !profile.englishName) checks.push({ module: "profile", label: "Profile", href: "/portfolio/profile", status: "incomplete", issue: "Missing name" });
    if (!profile.classGroup) checks.push({ module: "profile", label: "Profile", href: "/portfolio/profile", status: "incomplete", issue: "Missing class group" });
    if (!profile.targetMajors || (profile.targetMajors as any[]).length === 0) checks.push({ module: "profile", label: "Profile", href: "/portfolio/profile", status: "incomplete", issue: "Missing target majors" });
  }

  const [acadCount, actCount, awdCount, refCount, testCount] = await Promise.all([
    safeQuery(() => db.academicRecord.count({ where: { userId } }), 0),
    safeQuery(() => db.activity.count({ where: { userId } }), 0),
    safeQuery(() => db.award.count({ where: { userId } }), 0),
    safeQuery(() => db.reflection.count({ where: { userId } }), 0),
    safeQuery(() => db.standardizedTest.count({ where: { userId } }), 0),
  ]);

  if (acadCount === 0) checks.push({ module: "academic", label: "Academic Records", href: "/portfolio/academic", status: "missing", issue: "No grades added" });
  else {
    // Check if recent terms have data
    const latest = await safeQuery(() => db.academicRecord.findFirst({ where: { userId }, orderBy: { examDate: "desc" } }), null);
    if (latest && new Date(latest.examDate) < new Date("2025-01-01")) checks.push({ module: "academic", label: "Academic Records", href: "/portfolio/academic", status: "incomplete", issue: "No recent grades" });
  }

  if (testCount === 0) checks.push({ module: "tests", label: "Tests", href: "/portfolio/tests", status: "missing", issue: "No test scores added" });
  if (actCount === 0) checks.push({ module: "activities", label: "Activities", href: "/portfolio/activities", status: "missing", issue: "No activities added" });
  else if (actCount < 5) checks.push({ module: "activities", label: "Activities", href: "/portfolio/activities", status: "incomplete", issue: `Only ${actCount}/10 for Common App` });
  else {
    // Check for missing descriptions
    const noDesc = await safeQuery(() => db.activity.count({ where: { userId, description: "" } }), 0);
    if (noDesc > 0) checks.push({ module: "activities", label: "Activities", href: "/portfolio/activities", status: "incomplete", issue: `${noDesc} missing description` });
  }

  if (awdCount === 0) checks.push({ module: "awards", label: "Awards", href: "/portfolio/awards", status: "missing", issue: "No awards added" });
  else if (awdCount < 3) checks.push({ module: "awards", label: "Awards", href: "/portfolio/awards", status: "incomplete", issue: `Only ${awdCount} awards (goal: 5)` });

  if (refCount === 0) checks.push({ module: "reflections", label: "Reflections", href: "/portfolio/reflections", status: "missing", issue: "No reflections written" });
  else if (refCount < 5) checks.push({ module: "reflections", label: "Reflections", href: "/portfolio/reflections", status: "incomplete", issue: `Only ${refCount} entries` });

  const trackedCount = await safeQuery(() => db.userApplicationItem.count({ where: { userId } }), 0);
  if (trackedCount === 0) checks.push({ module: "apply", label: "Apply Plan", href: "/portfolio/apply", status: "missing", issue: "No schools tracked" });
  else if (trackedCount < 3) checks.push({ module: "apply", label: "Apply Plan", href: "/portfolio/apply", status: "incomplete", issue: `Only ${trackedCount} schools (goal: 5+)` });

  if (checks.length === 0) checks.push({ module: "all", label: "All Clear", href: "/portfolio", status: "ok", issue: "Everything looks great!" });

  return checks;
}
