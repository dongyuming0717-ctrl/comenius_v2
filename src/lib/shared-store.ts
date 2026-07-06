// ──────────────────────────────────────────────
// Shared Data Store — localStorage
// Demo mode: data persists in browser, teacher & student share same localStorage.
// ──────────────────────────────────────────────

const KEY = "comenius-shared";

// ─── Types ───────────────────────────────────
export interface SharedClass {
  id: string; teacherName: string; title: string; name: string;
  code: string; password: string; studentCount: number; createdAt: string;
}
export interface SharedAssignment {
  id: string; classId: string; className: string; paperTitle: string;
  paperCode: string; dueDate: string; status: "active" | "closed";
  submissions: SharedSubmission[]; createdAt: string; questions?: PaperQuestion[];
}
export interface PaperQuestion {
  id: string; label: string; text: string; marks: number; type: string;
}
export interface SharedSubmission {
  id: string; assignmentId: string; studentName: string; content: string;
  status: "submitted" | "graded"; score?: number; feedback?: string;
  submittedAt: string; gradedAt?: string;
}

interface StoreData { classes: SharedClass[]; assignments: SharedAssignment[]; }

// ─── localStorage helpers ────────────────────
function load(): StoreData {
  if (typeof window === "undefined") return { classes: [], assignments: [] };
  try { return JSON.parse(localStorage.getItem(KEY) || "null") || { classes: [], assignments: [] }; }
  catch { return { classes: [], assignments: [] }; }
}
function save(data: StoreData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(data));
}
function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

// ─── Classes ─────────────────────────────────
export function getClasses(): SharedClass[] { return load().classes; }

export function addClass(c: Omit<SharedClass, "id" | "studentCount" | "createdAt">): SharedClass {
  const data = load();
  const cls: SharedClass = { ...c, id: genId(), studentCount: 0, createdAt: new Date().toISOString() };
  data.classes.push(cls); save(data); notify();
  return cls;
}

export function updateClass(id: string, patch: Partial<Pick<SharedClass, "name" | "title" | "code" | "password">>): void {
  const data = load();
  const cls = data.classes.find(c => c.id === id);
  if (cls) Object.assign(cls, patch);
  save(data); notify();
}

export function deleteClass(id: string): void {
  const data = load();
  data.classes = data.classes.filter(c => c.id !== id);
  data.assignments = data.assignments.filter(a => a.classId !== id);
  save(data); notify();
}

export function joinClass(code: string, password: string): SharedClass | null {
  const data = load();
  const cls = data.classes.find(c => c.code === code && c.password === password);
  if (cls) { cls.studentCount++; save(data); notify(); }
  return cls || null;
}

// ─── Assignments ─────────────────────────────
export function getAssignments(): SharedAssignment[] { return load().assignments; }

export function getAssignmentsByClass(classId: string): SharedAssignment[] {
  return load().assignments.filter(a => a.classId === classId);
}

export function addAssignment(
  a: Omit<SharedAssignment, "id" | "submissions" | "createdAt"> & { questions?: PaperQuestion[] }
): SharedAssignment {
  const data = load();
  const asgn: SharedAssignment = { ...a, id: genId(), submissions: [], createdAt: new Date().toISOString() };
  data.assignments.push(asgn); save(data); notify();
  return asgn;
}

export function deleteAssignment(id: string): void {
  const data = load();
  data.assignments = data.assignments.filter(a => a.id !== id);
  save(data); notify();
}

// ─── Submissions ─────────────────────────────
export function submitAssignment(assignmentId: string, studentName: string, content: string): SharedSubmission | null {
  const data = load();
  const asgn = data.assignments.find(a => a.id === assignmentId);
  if (!asgn) return null;
  const sub: SharedSubmission = { id: genId(), assignmentId, studentName, content,
    status: "submitted", submittedAt: new Date().toISOString() };
  asgn.submissions.push(sub); save(data); notify();
  return sub;
}

export function gradeSubmission(assignmentId: string, submissionId: string, score: number, feedback: string): SharedSubmission | null {
  const data = load();
  const asgn = data.assignments.find(a => a.id === assignmentId);
  if (!asgn) return null;
  const sub = asgn.submissions.find(s => s.id === submissionId);
  if (!sub) return null;
  sub.status = "graded"; sub.score = score; sub.feedback = feedback;
  sub.gradedAt = new Date().toISOString();
  save(data); notify();
  return sub;
}

export function getSubmissionsForClass(classId: string): SharedSubmission[] {
  return getAssignmentsByClass(classId).flatMap(a => a.submissions);
}

// ─── Stats ───────────────────────────────────
export function getClassStats(classId: string) {
  const assignments = getAssignmentsByClass(classId);
  const allSubs = assignments.flatMap(a => a.submissions);
  const graded = allSubs.filter(s => s.status === "graded" && s.score != null);
  return {
    paperCount: assignments.length,
    submissionCount: allSubs.length,
    avgScore: graded.length > 0 ? Math.round(graded.reduce((s, x) => s + (x.score || 0), 0) / graded.length) : 0,
    completionRate: assignments.length > 0 ? Math.round((graded.length / assignments.length) * 100) : 0,
  };
}

// ─── Reactive updates ────────────────────────
type Listener = () => void;
const listeners: Set<Listener> = new Set();

export function subscribe(listener: Listener) { listeners.add(listener); return () => listeners.delete(listener); }
export function notify() { listeners.forEach(fn => fn()); }
export function useSharedStore() {}
