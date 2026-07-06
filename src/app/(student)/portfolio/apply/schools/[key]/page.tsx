"use client";

import { use, useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Search, Clock, MapPin, Users, BookOpen, FileText, GraduationCap } from "lucide-react";
import { usSchools, ukSchools, hkSchools } from "@/data/knowledge-schools";
import { schoolAbbrs } from "@/data/school-abbrs";
import { getCourses } from "@/data/courses";

const allSchools = [...usSchools, ...ukSchools, ...hkSchools];

function getInitials(name: string): string {
  for (const [key, abbr] of Object.entries(schoolAbbrs)) {
    if (name.toLowerCase().includes(key.replace(/_/g, " "))) return abbr;
  }
  const words = name.split(" ").filter(w => w[0] === w[0]?.toUpperCase() && w !== "University" && w !== "College" && w !== "of");
  return words.map(w => w[0]).join("").slice(0, 4).toUpperCase();
}

export default function SchoolDetailPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = use(params);
  const school = allSchools.find(s => s.key === key);
  const courseData = getCourses(key);
  const [activeCourse, setActiveCourse] = useState<string | null>(null);
  const [filter, setFilter] = useState("");

  if (!school) return <div className="p-5 text-center"><p className="text-[#42526b]">School not found.</p><Link href=".." className="text-[#176de7] text-[14px] hover:underline mt-2 inline-block">Back</Link></div>;

  const c = school.color;
  const isUS = "deadlines" in school && "supplementEssays" in school;
  const isUK = "ucasDeadline" in school;
  const isHK = "offerTimeline" in school;
  const courses = courseData?.courses || [];
  const filtered = filter ? courses.filter(cr => cr.course.toLowerCase().includes(filter.toLowerCase()) || cr.ucas.toLowerCase().includes(filter.toLowerCase())) : courses;

  // Parse US essay prompts into individual cards
  const essayPrompts = useMemo(() => {
    if (!isUS || !("supplementEssays" in school)) return [];
    const raw = school.supplementEssays;
    // Split on numbered patterns like "1. " or "1) "
    const parts = raw.split(/\n(?=\d+[\.\)]\s)/);
    return parts.filter(p => p.trim()).map(p => {
      const match = p.match(/^(\d+[\.\)]\s*)(.+?)(?:\n|$)/);
      const title = match ? match[2].trim() : p.split("\n")[0].trim();
      const text = p.trim();
      return { title: title.length > 80 ? title.slice(0, 80) + "…" : title, text, id: title.slice(0, 20) };
    });
  }, [school, isUS]);

  const rightItems = isUS ? essayPrompts : filtered;
  const rightItemCount = isUS ? essayPrompts.length : filtered.length;
  const rightLabel = isUS ? "essay prompts" : "courses";
  const rightTotal = isUS ? essayPrompts.length : courses.length;

  return (
    <div className="flex h-[calc(100vh-0px)] overflow-hidden bg-[#f8fafc]">
      {/* Floating back link */}
      <Link href=".." className="fixed top-4 left-4 z-50 flex items-center gap-1.5 px-3 py-1.5 text-[13px] text-[#42526b] bg-white/80 backdrop-blur-sm rounded-[5px] border border-[#e1e6ed]/50 shadow-sm hover:text-[#111827] hover:bg-white hover:border-[#94a3b8] transition-all no-underline">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to schools
      </Link>

      {/* ═══ Left Panel — School Info ═══ */}
      <aside className="w-[35%] min-w-[340px] max-w-[440px] h-full sticky top-0 overflow-y-auto flex flex-col bg-white border-r border-[#e1e6ed]/60 px-8 py-10 gap-5">
        {/* Accent bar */}
        <div className="-mx-8 -mt-10 mb-0"><div className="h-1 w-full" style={{ backgroundColor: c }} /></div>

        {/* Identity */}
        <div>
          <div className="w-14 h-14 rounded-[5px] bg-[#f1f5f9] flex items-center justify-center text-xl font-bold" style={{ color: `${c}99` }}>
            {school.name.split(" ").filter((w: string) => w[0] === w[0]?.toUpperCase()).map((w: string) => w[0]).join("").slice(0, 2)}
          </div>
          <h1 className="text-xl font-bold text-[#111827] mt-4 tracking-tight" >{school.name}</h1>
          <p className="text-xs text-[#42526b] mt-1">{school.nameZh}</p>
          <a href={school.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-2 text-[11px] text-[#8a98aa] hover:text-[#111827] no-underline"><ExternalLink className="h-3 w-3" /> Website</a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          {"ranking" in school && <StatPill label="Ranking" value={school.ranking} />}
          {"ucasDeadline" in school && <StatPill label="UCAS" value={school.ucasDeadline} />}
          {"applicationSystem" in school && <StatPill label="Platform" value={school.applicationSystem} />}
          {"testingPolicy" in school && <StatPill label="Testing" value={school.testingPolicy?.slice(0, 25) || "—"} />}
          {"hasInterview" in school && <StatPill label="Interview" value={school.hasInterview ? "Yes" : "No"} />}
          {"oxbridge" in school && school.oxbridge && <StatPill label="Oxbridge" value="Yes" />}
          {"offerTimeline" in school && <StatPill label="Offers" value={school.offerTimeline} />}
        </div>

        {/* Deadlines */}
        {"deadlines" in school && school.deadlines && (
          <div>
            <h3 className="text-[11px] font-semibold text-[#8a98aa] uppercase tracking-widest mb-3">Key Deadlines</h3>
            <div className="space-y-2.5">
              {school.deadlines.map((d: any) => (
                <div key={d.label || d.round} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-[10px] mt-1.5 shrink-0" style={{ backgroundColor: c }} />
                  <div className="min-w-0">
                    <time className="text-[13px] font-semibold text-[#111827] tabular-nums">{d.date}</time>
                    <p className="text-[11px] text-[#8a98aa]">{d.label || d.round}{d.labelZh ? ` · ${d.labelZh}` : ""}</p>
                    {d.notes && <p className="text-[11px] text-[#8a98aa] mt-0.5 leading-relaxed">{d.notes}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {isUK && (
          <div>
            <h3 className="text-[11px] font-semibold text-[#8a98aa] uppercase tracking-widest mb-3">Key Dates</h3>
            <div className="space-y-2.5">
              <DateRow color={c} date={school.ucasDeadline} label="UCAS Deadline" />
              {school.admissionsTests?.map((t: any) => <DateRow key={t.test} color={c} date={t.deadline} label={`${t.course} — ${t.test}`} />)}
            </div>
          </div>
        )}

        {isHK && "deadlines" in school && school.deadlines && (
          <div>
            <h3 className="text-[11px] font-semibold text-[#8a98aa] uppercase tracking-widest mb-3">Key Deadlines</h3>
            <div className="space-y-2.5">
              {school.deadlines.map((d: any) => <DateRow key={d.round} color={c} date={d.date} label={`${d.round}${d.roundZh ? ` · ${d.roundZh}` : ""}`} />)}
            </div>
          </div>
        )}

        {/* Info rows */}
        <div className="space-y-3">
          {isUK && "interviewInfo" in school && school.interviewInfo && <InfoRow icon={Users} label="Interview" value={school.interviewInfo} />}
          {isUK && "collegeSystem" in school && school.collegeSystem && <InfoRow icon={GraduationCap} label="Colleges" value={school.collegeSystem} />}
          {isUK && school.notes && <InfoRow icon={BookOpen} label="Notes" value={school.notes} />}
          {isHK && "requirements" in school && school.requirements && <InfoRow icon={FileText} label="Requirements" value={school.requirements} />}
          {isHK && "interviewInfo" in school && <InfoRow icon={Users} label="Interview" value={school.interviewInfo} />}
        </div>
      </aside>

      {/* ═══ Right Panel — Courses ═══ */}
      <main className="flex-1 h-full overflow-y-auto flex flex-col">
        <div className="sticky top-0 z-20 bg-[#f8fafc]/85 backdrop-blur-md px-8 pt-10 pb-4 flex items-center justify-between border-b border-[#e1e6ed]/40">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8a98aa]" />
            <input className="pl-8 pr-3 py-1.5 w-52 text-[13px] bg-white border border-[#e1e6ed] rounded-[6px] focus:outline-none focus:ring-2 focus:ring-zinc-200 focus:border-[#cbd5e1] placeholder:text-[#8a98aa]" placeholder={isUS ? "Filter essays..." : "Filter courses..."} value={filter} onChange={e => setFilter(e.target.value)} />
          </div>
          <span className="text-[12px] text-[#8a98aa]">{rightItemCount} of {rightTotal} {rightLabel}</span>
        </div>

        <div className="flex-1 px-8 py-6 space-y-2.5">
          {rightItems.map((item: any) => {
            const id = isUS ? item.id : item.ucas;
            const isOpen = activeCourse === id;
            return (
              <div key={id} className="group relative bg-white rounded-[5px] border border-[#e1e6ed]/50 shadow-sm hover:shadow-md hover:border-[#94a3b8] transition-all duration-200 cursor-pointer overflow-hidden" onClick={() => setActiveCourse(isOpen ? null : id)}>
                <div className="absolute left-0 top-0 bottom-0 w-1 transition-colors" style={{ backgroundColor: isOpen ? c : `${c}60` }} />
                <div className="pl-5 pr-4 py-4">
                  {isUS ? (
                    /* ── US Essay Prompt Card ── */
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-[14px] font-semibold text-[#111827] leading-snug">{item.title}</h3>
                        </div>
                        <span className="text-[10px] text-[#8a98aa] shrink-0 font-mono">Prompt</span>
                      </div>
                      <div className="grid transition-all duration-300" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                        <div className="overflow-hidden">
                          <div className="pt-3 mt-3 border-t border-[#eef2f6]">
                            <p className="text-[12px] text-[#344258] leading-relaxed whitespace-pre-line">{item.text}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* ── UK Course Card ── */
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2.5 mb-1">
                            <h3 className="text-[14px] font-semibold text-[#111827] truncate">{item.course}</h3>
                            <span className="shrink-0 px-1.5 py-0.5 text-[10px] font-mono font-bold rounded-md bg-[#f1f5f9] text-[#42526b] border border-[#e1e6ed]/50">{item.ucas}</span>
                          </div>
                          <div className="flex items-center gap-4 text-[11px] text-[#8a98aa]">
                            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {item.duration}</span>
                            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> A-Level: {item.a_level?.length > 55 ? item.a_level.slice(0, 55) + "…" : item.a_level}</span>
                          </div>
                        </div>
                        <span className="text-[11px] text-[#8a98aa] shrink-0">{item.fee_overseas}</span>
                      </div>
                      <div className="grid transition-all duration-300" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                        <div className="overflow-hidden">
                          <div className="pt-4 mt-4 border-t border-[#eef2f6] space-y-3">
                            <div className="grid grid-cols-2 gap-2 text-[12px]">
                              <div className="bg-[#f8fafc] rounded-[6px] p-2.5"><p className="text-[10px] text-[#8a98aa] uppercase font-bold mb-0.5">A-Level</p><p className="text-[#111827] font-bold">{item.a_level}</p></div>
                              <div className="bg-[#f8fafc] rounded-[6px] p-2.5"><p className="text-[10px] text-[#8a98aa] uppercase font-bold mb-0.5">Test</p><p className="text-[#111827] font-bold">{item.test === "none" ? "None" : item.test}</p></div>
                            </div>
                            <div>
                              <p className="text-[10px] text-[#8a98aa] uppercase font-bold tracking-wide mb-1">Course Structure</p>
                              <p className="text-[11px] text-[#42526b] leading-relaxed">{item.structure}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          {rightItems.length === 0 && (
            <div className="text-center py-16"><p className="text-[#8a98aa] text-sm">{isUS ? "No essay prompts found." : "No courses match your filter."}</p></div>
          )}
        </div>
      </main>
    </div>
  );
}

function StatPill({ label, value }: { label: string; value: string }) {
  return <div className="flex flex-col items-center p-2.5 rounded-[6px] bg-[#f8fafc]"><span className="text-[10px] text-[#8a98aa] uppercase tracking-wide font-bold">{label}</span><span className="mt-0.5 text-[13px] font-semibold text-[#111827] tabular-nums text-center leading-tight">{value}</span></div>;
}

function DateRow({ color, date, label }: { color: string; date: string; label: string }) {
  return <div className="flex items-start gap-3"><div className="w-2 h-2 rounded-[10px] mt-1.5 shrink-0" style={{ backgroundColor: color }} /><div className="min-w-0"><time className="text-[13px] font-semibold text-[#111827] tabular-nums">{date}</time><p className="text-[11px] text-[#8a98aa]">{label}</p></div></div>;
}

function InfoRow({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return <div><p className="text-[10px] text-[#8a98aa] uppercase tracking-wider font-bold flex items-center gap-1 mb-0.5"><Icon className="h-3 w-3" /> {label}</p><p className="text-[11px] text-[#42526b] leading-relaxed">{value.length > 150 ? value.slice(0, 150) + "…" : value}</p></div>;
}
