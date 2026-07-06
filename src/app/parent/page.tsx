"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProfile, getPortfolioOverview, checkDataCompleteness, getCounselingRecords } from "../(student)/portfolio/actions";
import { CostCalculator } from "@/components/portfolio/cost-calculator";
import { Users, TrendingUp, Calendar, MessageSquare, Target, Clock, FileText, GraduationCap } from "lucide-react";

export default function ParentPortalPage() {
  const [profile, setProfile] = useState<any>(null);
  const [overview, setOverview] = useState<any>(null);
  const [completeness, setCompleteness] = useState<any[]>([]);
  const [counseling, setCounseling] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getProfile(), getPortfolioOverview(), checkDataCompleteness(), getCounselingRecords()])
      .then(([p, o, c, cs]) => { setProfile(p); setOverview(o); setCompleteness(c); setCounseling(cs as any[]); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-6 text-sm text-zinc-400">Loading...</div>;

  const displayName = profile ? [profile.englishName, profile.chineseName].filter(Boolean).join(" · ") || "Your Child" : "Your Child";
  const incompleteCount = completeness.filter(c => c.status !== "ok").length;
  const checklistPct = completeness.length > 0 ? Math.round((completeness.filter(c => c.status === "ok").length / completeness.length) * 100) : 0;
  const latestCounseling = counseling.length > 0 ? counseling[0] : null;
  const targetSchool = profile?.targetSchoolsByCountry ? Object.values(profile.targetSchoolsByCountry as Record<string, string[]>).flat()[0] : null;

  return (
    <div className="min-h-screen bg-[#F4F3F3]">
      {/* Header */}
      <header className="bg-white border-b border-zinc-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Users className="h-5 w-5 text-[#BD4843]" />
          <div>
            <h1 className="text-sm font-semibold text-zinc-900">Parent Portal</h1>
            <p className="text-[11px] text-zinc-400">{displayName}'s Progress</p>
          </div>
        </div>
        <Link href="/" className="text-[11px] text-zinc-400 hover:text-[#BD4843]">← Back to Home</Link>
      </header>

      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-3">
          <StatBlock icon={Target} label="Portfolio Done" value={`${checklistPct}%`} color="text-[#BD4843]" />
          <StatBlock icon={TrendingUp} label="Activities" value={overview?.activityCount || 0} color="text-blue-500" />
          <StatBlock icon={GraduationCap} label="Academic Entries" value={overview?.academicCount || 0} color="text-green-500" />
          <StatBlock icon={Calendar} label="Deadlines" value={overview?.trackedCount || 0} color="text-amber-500" />
        </div>

        {/* Data Gaps Warning */}
        {incompleteCount > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="text-[12px] font-semibold text-amber-700 mb-1">{incompleteCount} items need attention</p>
            <div className="flex flex-wrap gap-1.5">
              {completeness.filter(c => c.status !== "ok").slice(0, 5).map(c => (
                <span key={c.module} className="text-[10px] px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full">{c.label}: {c.issue}</span>
              ))}
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {/* Academic Snapshot */}
          <div className="bg-white rounded-xl border p-5">
            <h2 className="text-[12px] font-semibold text-zinc-700 mb-3 flex items-center gap-2"><FileText className="h-4 w-4 text-[#BD4843]" /> Academic Snapshot</h2>
            {overview?.academicCount > 0 ? (
              <div className="space-y-2">
                {overview.timeline?.filter((t: any) => t.type === "academic").slice(0, 5).map((t: any) => (
                  <div key={t.id} className="flex justify-between text-[12px]"><span className="text-zinc-500">{t.title}</span><span className="text-zinc-400">{t.date}</span></div>
                ))}
              </div>
            ) : (
              <p className="text-[12px] text-zinc-300">No academic records yet</p>
            )}
          </div>

          {/* Counseling */}
          <div className="bg-white rounded-xl border p-5">
            <h2 className="text-[12px] font-semibold text-zinc-700 mb-3 flex items-center gap-2"><MessageSquare className="h-4 w-4 text-[#BD4843]" /> Latest Counseling</h2>
            {latestCounseling ? (
              <div className="space-y-2">
                <p className="text-[12px] text-zinc-600">{new Date(latestCounseling.sessionDate).toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" })}</p>
                <p className="text-[11px] text-zinc-400">Participants: {latestCounseling.participants}</p>
                {latestCounseling.familyPlan && (
                  <div className="mt-2 p-2 bg-[#FDF3F2] rounded-lg">
                    <p className="text-[10px] font-medium text-[#BD4843] mb-0.5">Family Action Plan</p>
                    <p className="text-[11px] text-zinc-600 whitespace-pre-wrap line-clamp-3">{latestCounseling.familyPlan}</p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-[12px] text-zinc-300">No counseling sessions yet</p>
            )}
          </div>

          {/* Upcoming Deadlines */}
          <div className="bg-white rounded-xl border p-5">
            <h2 className="text-[12px] font-semibold text-zinc-700 mb-3 flex items-center gap-2"><Clock className="h-4 w-4 text-red-500" /> Upcoming Deadlines</h2>
            {overview?.upcomingCount > 0 ? (
              <p className="text-[12px] text-amber-600 font-medium">{overview.upcomingCount} deadlines approaching</p>
            ) : (
              <p className="text-[12px] text-zinc-300">No upcoming deadlines</p>
            )}
          </div>

          {/* Cost Calculator */}
          {targetSchool && <CostCalculator schoolName={targetSchool} />}
        </div>

        {/* Counselor Booking */}
        <div className="bg-white rounded-xl border p-5 text-center">
          <h2 className="text-[12px] font-semibold text-zinc-700 mb-2">Book a Parent-Teacher Meeting</h2>
          <p className="text-[11px] text-zinc-400 mb-3">Schedule a meeting with your child's college counselor</p>
          <button className="px-4 py-2 bg-[#BD4843] text-white rounded-lg text-[12px] font-medium hover:bg-[#A33D38]">
            <Calendar className="h-3.5 w-3.5 inline mr-1" /> Request Meeting
          </button>
        </div>
      </div>
    </div>
  );
}

function StatBlock({ icon: Icon, label, value, color }: any) {
  return (
    <div className="bg-white rounded-xl border p-4">
      <Icon className={`h-4 w-4 mb-2 ${color}`} />
      <p className="text-xl font-bold text-zinc-900">{value}</p>
      <p className="text-[10px] text-zinc-400">{label}</p>
    </div>
  );
}
