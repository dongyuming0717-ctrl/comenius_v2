"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProfile, getAcademicRecords, getActivities, getAwards, getReflections, getAggregatedTimeline } from "../actions";
import { BookOpen, Trophy, Sparkles, Target, ArrowRight, Clock, TrendingUp, Star } from "lucide-react";

type Profile = any; type Records = any[]; type TimelineEvent = any;

const GRADE_PERIODS = [
  { id: "G9", label: "G9 · Junior Entry Programme", icon: "🌱", range: ["G9上(JEP)", "G9下(JEP)"], startYear: 2022 },
  { id: "G10", label: "G10 · IGCSE Foundation", icon: "📚", range: ["G10上期中(IG)", "G10上期末(IG)", "G10下期中(IG)", "G10下期末(IG)"], startYear: 2023 },
  { id: "G11", label: "G11 · AS Level", icon: "🚀", range: ["G11上期中(AS)", "G11上期末(AS)", "G11下期中(AS)", "G11下期末(AS)"], startYear: 2024 },
  { id: "G12", label: "G12 · A2 Level", icon: "🎯", range: ["G12上期中(A2)", "G12上期末(A2)", "G12下期中(A2)", "G12下期末(A2)"], startYear: 2025 },
] as const;

export default function MyStoryPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [academics, setAcademics] = useState<Records>([]);
  const [activities, setActivities] = useState<Records>([]);
  const [awards, setAwards] = useState<Records>([]);
  const [reflections, setReflections] = useState<Records>([]);
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getProfile(), getAcademicRecords(), getActivities(), getAwards(), getReflections(), getAggregatedTimeline()])
      .then(([p, ac, act, aw, re, tl]) => {
        setProfile(p); setAcademics(ac); setActivities(act); setAwards(aw); setReflections(re); setTimeline(tl);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-5 text-[14px] text-[#8a98aa]">Loading your story...</div>;

  const displayName = profile ? [profile.englishName, profile.chineseName].filter(Boolean).join(" · ") || "Student" : "Student";
  const totalItems = academics.length + activities.length + awards.length + reflections.length;
  const hasData = totalItems > 0;

  // Group by grade level
  function getItemsForPeriod(terms: readonly string[]) {
    const gradeAcademics = academics.filter((a: any) => terms.some((t: string) => a.term.includes(t)));
    return { academics: gradeAcademics };
  }

  return (
    <div className="max-w-3xl mx-auto p-5 space-y-8">
      {/* Hero */}
      <div className="text-center py-8">
        <h1 className="text-3xl font-bold text-[#111827]" >
          {displayName}'s Story
        </h1>
        <p className="text-sm text-[#8a98aa] mt-2">Your growth journey, told through your achievements</p>
        {profile?.targetMajors && profile.targetMajors.length > 0 && (
          <div className="flex items-center justify-center gap-2 mt-3">
            <Target className="h-3.5 w-3.5 text-[#176de7]" />
            <span className="text-[13px] text-[#176de7] font-bold">{(profile.targetMajors as string[]).join(", ")}</span>
          </div>
        )}
      </div>

      {!hasData ? (
        <div className="text-center py-16 bg-white rounded-[5px] border border-[#e1e6ed]">
          <BookOpen className="h-10 w-10 text-[#cbd5e1] mx-auto mb-3" />
          <p className="text-[#8a98aa] text-sm">Your story is just beginning.</p>
          <p className="text-[#94a3b8] text-[12px] mt-1">Start adding academic records, activities, and awards to see your journey unfold.</p>
        </div>
      ) : (
        <>
          {/* Grade-level chapters */}
          {GRADE_PERIODS.map((period) => {
            const { academics: periodAcademics } = getItemsForPeriod(period.range);
            if (periodAcademics.length === 0) {
              // Show empty state
              return (
                <div key={period.id} className="relative pl-8 border-l-2 border-[#e1e6ed] pb-6">
                  <div className="absolute -left-3 top-0 w-6 h-6 rounded-[10px] bg-[#f1f5f9] border-2 border-[#e1e6ed] flex items-center justify-center text-[10px]">{period.icon}</div>
                  <h2 className="text-sm font-semibold text-[#94a3b8]">{period.label}</h2>
                  <p className="text-[12px] text-[#94a3b8] mt-1">— No data yet —</p>
                </div>
              );
            }

            return (
              <div key={period.id} className="relative pl-8 border-l-2 border-[#176de7]/20 pb-8">
                <div className="absolute -left-3 top-0 w-6 h-6 rounded-[10px] bg-[#176de7] border-2 border-white flex items-center justify-center text-[10px] shadow-sm">{period.icon}</div>
                <h2 className="text-sm font-semibold text-[#176de7] mb-3">{period.label}</h2>

                {/* Academics in this period */}
                {periodAcademics.length > 0 && (
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-1.5">
                      {periodAcademics.map((a: any) => (
                        <span key={a.id} className="text-[11px] px-2 py-1 bg-[#eaf4ff] text-[#176de7] rounded-[6px] font-bold">
                          {a.subject.split("(")[0].trim()}: {a.score}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Activities started in this period */}
                {(() => {
                  const periodActivities = activities.filter((a: any) => {
                    const date = new Date(a.startDate ?? a.createdAt);
                    return date.getFullYear() >= period.startYear;
                  });
                  if (periodActivities.length === 0) return null;
                  return (
                    <div className="text-[11px] text-[#42526b]">
                      <TrendingUp className="h-3 w-3 inline mr-1" />
                      {periodActivities.length} activities this period
                    </div>
                  );
                })()}
              </div>
            );
          })}
        </>
      )}

      {/* Reflection highlights */}
      {reflections.length > 0 && (
        <div className="bg-white border border-[#e1e6ed] rounded-[5px] p-5">
          <h3 className="text-[12px] font-semibold text-[#111827] mb-3 flex items-center gap-2"><Star className="h-3.5 w-3.5 text-[#f97316]" /> Reflection Highlights</h3>
          <div className="space-y-2">
            {reflections.slice(0, 5).map((r: any) => (
              <div key={r.id} className="text-[12px] text-[#42526b] pl-3 border-l-2 border-[#f97316]">
                <span className="font-bold text-[#111827]">{r.title}</span>
                <span className="text-[#94a3b8] mx-2">·</span>
                <span>{new Date(r.date).toLocaleDateString("zh-CN", { month: "short", day: "numeric" })}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick links */}
      <div className="flex items-center justify-center gap-4 pt-4">
        <Link href="/portfolio" className="text-[12px] text-[#909898] hover:text-[#176de7] flex items-center gap-1">Dashboard <ArrowRight className="h-3 w-3" /></Link>
        <Link href="/portfolio/academic" className="text-[12px] text-[#909898] hover:text-[#176de7] flex items-center gap-1">Academics <ArrowRight className="h-3 w-3" /></Link>
        <Link href="/portfolio/activities" className="text-[12px] text-[#909898] hover:text-[#176de7] flex items-center gap-1">Activities <ArrowRight className="h-3 w-3" /></Link>
      </div>
    </div>
  );
}
