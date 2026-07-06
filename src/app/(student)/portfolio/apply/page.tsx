"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, MapPin, Heart, BookmarkCheck, Filter, Trophy, Building2, Timer, ArrowRight, Sparkles, Target, CalendarClock } from "lucide-react";
import { getTrackedItems, getProfile, trackItem } from "../actions";
import { universityNameToKey } from "@/data/universities";
import { usSchools, ukSchools, hkSchools } from "@/data/knowledge-schools";

const allSchools = [...usSchools, ...ukSchools, ...hkSchools];
const countryOptions = ["USA", "UK", "Canada", "Australia", "Netherlands", "Hong Kong"];
const subjectOptions = ["Architecture & Design", "Arts", "Business", "Economics", "Engineering", "Law", "Medicine"];

function getInitials(name: string): string {
  return name.split(" ").filter((w: string) => w[0] === w[0]?.toUpperCase()).map((w: string) => w[0]).join("").slice(0, 3).toUpperCase();
}

export default function ApplyPage() {
  const searchParams = useSearchParams();
  const persona = searchParams.get("persona") || "cathy";
  const [tracked, setTracked] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [recommended, setRecommended] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    Promise.all([getTrackedItems(), getProfile()]).then(([items, p]) => {
      setTracked(items);
      setLoading(false);
      if (p?.targetSchoolsByCountry && typeof p.targetSchoolsByCountry === "object") {
        const targets = p.targetSchoolsByCountry as Record<string, string[]>;
        const recs: typeof recommended = [];
        const trackedKeySet = new Set(items.map((i: any) => i.itemKey));
        Object.entries(targets).forEach(([country, schoolNames]) => {
          schoolNames.forEach((name) => {
            const key = universityNameToKey[name];
            if (!key) return;
            const school = allSchools.find((s: any) => (s as any).key === key);
            if (!school) return;
            const s = school as any;
            const deadlines = s.deadlines ? s.deadlines.map((d: any) => ({ label: d.label, date: d.date })).slice(0, 2) : [];
            if (!trackedKeySet.has(`${key}_${(deadlines[0]?.label ?? "rd").toLowerCase().replace(/\s+/g, "_")}`)) {
              recs.push({ key, name: s.name, nameZh: s.nameZh, country, deadlines, color: s.color, initials: getInitials(s.name) });
            }
          });
        });
        setRecommended(recs.slice(0, 6));
      }
    });
  }, []);

  const handleTrackAll = async () => {
    for (const rec of recommended) {
      const fd = rec.deadlines[0];
      if (fd) {
        try { await trackItem(`${rec.key}_${fd.label.toLowerCase().replace(/\s+/g, "_")}`, rec.country === "US" ? "US_SCHOOL" : rec.country === "UK" ? "UK_SCHOOL" : "HK_SCHOOL"); } catch {}
      }
    }
    const items = await getTrackedItems(); setTracked(items); setRecommended([]);
  };

  const upcomingCount = tracked.filter((t: any) => t.status === "tracking" || t.status === "registered" || t.status === "preparing").length;
  const completedCount = tracked.filter((t: any) => t.status === "completed" || t.status === "applied" || t.status === "admitted").length;
  const uniColors = ["bg-indigo-700", "bg-red-600", "bg-blue-800", "bg-emerald-700", "bg-purple-700", "bg-amber-600"];

  // Strategy conflict detection
  const conflicts: string[] = [];
  const usSchools = tracked.filter((t: any) => t.itemType === "US_SCHOOL");
  const hasED = usSchools.some((t: any) => t.itemKey.toLowerCase().includes("ed"));
  const hasREA = usSchools.some((t: any) => t.itemKey.toLowerCase().includes("rea"));
  const hasEA = usSchools.some((t: any) => t.itemKey.toLowerCase().includes("ea"));
  if (hasED && usSchools.filter((t: any) => t.itemKey.toLowerCase().includes("ed")).length > 1) conflicts.push("ED is binding — you can only apply to one school Early Decision");
  if (hasREA && hasEA) conflicts.push("REA restricts EA to other private US schools. Verify each school's policy");

  if (loading) return <div className="p-5"><p className="text-[13px] text-[#8a98aa]">Loading...</p></div>;

  return (
    <div className="space-y-5 max-w-5xl">
      <div>
        <h1 className="text-[30px] font-extrabold text-[#111827]" >一生一册</h1>
        <p className="text-[14px] text-[#8a98aa] mt-1">Your university application command center — track deadlines, explore schools, and manage your journey.</p>
      </div>

      {conflicts.length > 0 && (
        <div className="bg-[#fff5f5] border border-[#ef4444] rounded-[5px] p-3">
          <p className="text-[12px] font-semibold text-[#ef4444]">Application Strategy Conflicts Detected</p>
          {conflicts.map((c, i) => <p key={i} className="text-[11px] text-red-600 mt-0.5">• {c}</p>)}
        </div>
      )}

      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8a98aa]" />
        <input type="text" placeholder="Search for any university, location or course..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white border border-[#cbd5e1] rounded-[5px] text-[14px] text-[#111827] placeholder:text-[#8a98aa] focus:outline-none focus:ring-2 focus:ring-[#176de7]/20 focus:border-[#176de7] transition-all" />
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[{ label: "Tracking", value: String(tracked.length), sub: "total items", accent: "border-l-[#176de7]" }, { label: "Upcoming", value: String(upcomingCount), sub: "deadlines ahead", accent: "border-l-[#f97316]" }, { label: "Completed", value: String(completedCount), sub: "done", accent: "border-l-[#17c964]" }, { label: "Recommended", value: String(recommended.length), sub: "for you", accent: "border-l-[#8b5cf6]" }].map(({ label, value, sub, accent }) => (
          <div key={label} className={`bg-white rounded-[5px] border border-[#cbd5e1] border-l-4 ${accent} px-4 py-3.5`}><p className="text-[11px] text-[#8a98aa] font-bold uppercase tracking-wide">{label}</p><p className="text-xl font-extrabold text-[#111827] mt-0.5 tabular-nums">{value}</p><p className="text-[11px] text-[#8a98aa]">{sub}</p></div>
        ))}
      </div>

      {recommended.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2"><Target className="h-4 w-4 text-[#176de7]" /><h2 className="text-[16px] font-semibold text-[#111827]">Recommended for you</h2><span className="text-[12px] text-[#8a98aa]">· {recommended.length} schools</span></div>
            <button onClick={handleTrackAll} className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#176de7] text-white rounded-[6px] text-[12px] font-bold hover:bg-[#145dc4] transition-colors"><Sparkles className="h-3.5 w-3.5" />Track All</button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {recommended.map((rec: any, i: number) => (
              <div key={rec.key} className="bg-white rounded-[5px] border border-[#cbd5e1] overflow-hidden hover:shadow-md transition-shadow group">
                <div className={`h-24 ${rec.color || uniColors[i % uniColors.length]} relative flex items-center justify-center`}>
                  <span className="text-white text-xl font-bold opacity-60">{rec.initials}</span>
                  <button className="absolute top-2 right-2 w-7 h-7 rounded-[10px] bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"><Heart className="h-3.5 w-3.5 text-white" /></button>
                </div>
                <div className="p-4">
                  <h3 className="text-[14px] font-semibold text-[#111827]">{rec.nameZh || rec.name}</h3>
                  <p className="text-[12px] text-[#8a98aa] mt-1 flex items-center gap-1"><MapPin className="h-3 w-3" />{rec.name}, {rec.country}</p>
                  {rec.deadlines?.map((d: any, j: number) => (
                    <div key={j} className="flex items-center justify-between text-[11px] mt-1"><span className="text-[#8a98aa]">{d.label}</span><span className="font-mono text-[#111827]">{d.date}</span></div>
                  ))}
                  <Link href={`/portfolio/apply/schools/${rec.key}?persona=${persona}`} className="mt-3 w-full py-2 bg-white border border-[#176de7] text-[#176de7] rounded-[6px] text-[12px] font-bold hover:bg-[#176de7] hover:text-white transition-colors flex items-center justify-center no-underline">View</Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-[16px] font-semibold text-[#111827] mb-3">Quick Access</h2>
        <div className="grid grid-cols-3 gap-4">
          <Link href={`/portfolio/apply/competitions?persona=${persona}`} className="no-underline"><div className="bg-white rounded-[5px] border border-[#cbd5e1] p-4 hover:border-[#176de7] hover:shadow-sm transition-all group"><div className="p-2 rounded-[6px] bg-[#fff7ec] w-fit mb-3"><Trophy className="h-4 w-4 text-[#f97316]" /></div><h3 className="text-[13px] font-semibold text-[#111827] group-hover:text-[#176de7]">Competitions</h3><p className="text-[12px] text-[#8a98aa] mt-1">30+ intl contests with qualification paths</p></div></Link>
          <Link href={`/portfolio/apply/schools?persona=${persona}`} className="no-underline"><div className="bg-white rounded-[5px] border border-[#cbd5e1] p-4 hover:border-[#176de7] hover:shadow-sm transition-all group"><div className="p-2 rounded-[6px] bg-[#eaf4ff] w-fit mb-3"><Building2 className="h-4 w-4 text-[#176de7]" /></div><h3 className="text-[13px] font-semibold text-[#111827] group-hover:text-[#176de7]">School Deadlines</h3><p className="text-[12px] text-[#8a98aa] mt-1">US 40+ / UK 10 / HK 8</p></div></Link>
          <Link href={`/portfolio/apply/timeline?persona=${persona}`} className="no-underline"><div className="bg-white rounded-[5px] border border-[#cbd5e1] p-4 hover:border-[#176de7] hover:shadow-sm transition-all group"><div className="p-2 rounded-[6px] bg-[#eefff5] w-fit mb-3"><Timer className="h-4 w-4 text-[#0cae51]" /></div><h3 className="text-[13px] font-semibold text-[#111827] group-hover:text-[#176de7]">My Timeline</h3><p className="text-[12px] text-[#8a98aa] mt-1">Key dates sorted by month</p></div></Link>
        </div>
      </section>

      <section>
        <h2 className="text-[16px] font-semibold text-[#111827] mb-3">Explore by Country</h2>
        <div className="flex flex-wrap gap-2">{countryOptions.map((c) => <button key={c} className="inline-flex items-center px-3.5 py-2 bg-white border border-[#cbd5e1] rounded-[10px] text-[13px] text-[#111827] hover:bg-[#eaf4ff] hover:border-[#176de7]/30 transition-colors">{c}</button>)}</div>
      </section>

      <section>
        <h2 className="text-[16px] font-semibold text-[#111827] mb-3">Explore by Subject</h2>
        <div className="flex flex-wrap gap-2">{subjectOptions.map((s) => <button key={s} className="inline-flex items-center px-3.5 py-2 bg-white border border-[#cbd5e1] rounded-[10px] text-[13px] text-[#111827] hover:bg-[#eaf4ff] hover:border-[#176de7]/30 transition-colors">{s}</button>)}</div>
      </section>

      {tracked.filter((t: any) => t.status === "tracking" || t.status === "registered").length > 0 && (
        <div className="bg-white rounded-[5px] border border-[#cbd5e1] overflow-hidden">
          <div className="px-5 py-3 border-b border-[#eef2f6]"><h2 className="text-[14px] font-semibold text-[#111827]">Upcoming Deadlines</h2></div>
          <div className="divide-y divide-[#F4F3F3]">
            {tracked.filter((t: any) => t.status === "tracking" || t.status === "registered").slice(0, 6).map((item: any) => (
              <div key={item.id} className="flex items-center justify-between px-5 py-3"><div className="flex items-center gap-3 min-w-0"><CalendarClock className="h-4 w-4 text-[#8a98aa] shrink-0" /><div className="min-w-0"><p className="text-[13px] font-bold text-[#111827] truncate">{item.itemKey.replace(/_/g, " ")}</p><p className="text-[12px] text-[#8a98aa]">{item.itemType}</p></div></div><span className="text-[11px] font-bold px-2.5 py-1 rounded-[10px] bg-[#F4F3F3] text-[#8a98aa] shrink-0">{item.status}</span></div>
            ))}
          </div>
        </div>
      )}

      {/* Post-Submission Checklist */}
      {tracked.filter((t: any) => t.status === "applied" || t.status === "interviewing").length > 0 && (
        <div className="bg-white rounded-[5px] border border-[#cbd5e1] overflow-hidden">
          <div className="px-5 py-3 border-b border-[#eef2f6]"><h2 className="text-[14px] font-semibold text-[#0cae51]">Post-Submission Tasks</h2></div>
          <div className="px-5 py-3 space-y-2">
            {tracked.filter((t: any) => t.status === "applied" || t.status === "interviewing").map((item: any) => {
              const tasks = ["Submit supplemental materials", "Prepare for interview", "Apply for financial aid", "Confirm enrollment deadline", "Apply for student visa/dorm"];
              return (
                <div key={item.id} className="border border-[#eef2f6] rounded-[6px] p-3">
                  <p className="text-[12px] font-bold text-[#111827] mb-2">{item.itemKey.replace(/_/g, " ")}</p>
                  <div className="space-y-1">
                    {tasks.map((task, i) => (
                      <label key={i} className="flex items-center gap-2 text-[11px] text-[#42526b] cursor-pointer">
                        <input type="checkbox" className="rounded" /> {task}
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
