"use client";

import { useEffect, useState } from "react";
import { Search, ChevronDown, ChevronUp, Bookmark, BookmarkCheck, ExternalLink, Trophy, Target, Users, Globe, Clock, Award, BookOpen, Zap } from "lucide-react";
import { competitions, CompetitionEntry, subjectLabels } from "@/data/knowledge-competitions";
import { getTrackedItems, trackItem, untrackItem } from "../../actions";

const difficultyLabels: Record<number, string> = {
  1: "入门",
  2: "初级",
  3: "中级",
  4: "高级",
  5: "顶级",
};

const subjectColors: Record<string, string> = {
  Math: "bg-[#eaf4ff] text-blue-700 border-blue-200",
  Physics: "bg-indigo-50 text-indigo-700 border-indigo-200",
  Chemistry: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Biology: "bg-[#eefff5] text-[#0cae51] border-[#17c964]",
  Economics: "bg-[#fff7ec] text-[#f97316] border-[#f97316]",
  Business: "bg-cyan-50 text-cyan-700 border-cyan-200",
  CS: "bg-purple-50 text-purple-700 border-purple-200",
};

export default function CompetitionsPage() {
  const [selectedSubject, setSelectedSubject] = useState<string>("全部");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(new Set());
  const [trackedKeys, setTrackedKeys] = useState<Set<string>>(new Set());
  const [trackedItemMap, setTrackedItemMap] = useState<Map<string, string>>(new Map());

  useEffect(() => {
    getTrackedItems().then((items) => {
      const keys = new Set<string>();
      const map = new Map<string, string>();
      items.forEach((i: any) => { keys.add(i.itemKey); map.set(i.itemKey, i.id); });
      setTrackedKeys(keys); setTrackedItemMap(map);
    });
  }, []);

  const filtered = competitions.filter((c) => {
    if (selectedSubject !== "全部" && c.subject !== selectedSubject) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return c.name.toLowerCase().includes(q) || c.nameZh.includes(q) || c.key.includes(q);
    }
    return true;
  });

  const handleTrack = async (item: CompetitionEntry) => {
    const itemKey = `${item.key}_0`;
    if (trackedKeys.has(itemKey)) {
      const id = trackedItemMap.get(itemKey);
      if (id) { await untrackItem(id); setTrackedKeys((prev) => { const next = new Set(prev); next.delete(itemKey); return next; }); }
    } else {
      await trackItem(itemKey, "COMPETITION");
      setTrackedKeys((prev) => { const next = new Set(prev); next.add(itemKey); return next; });
      getTrackedItems().then((items) => {
        const map = new Map<string, string>(); items.forEach((i: any) => map.set(i.itemKey, i.id)); setTrackedItemMap(map);
      });
    }
  };

  const allSubjects = Object.keys(subjectLabels);
  const trackedCount = trackedKeys.size;

  return (
    <div className="space-y-5 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-[30px] font-extrabold text-gray-900" >
          Competition Database
        </h1>
        <p className="text-[14px] text-[#8a98aa] mt-1">
          30+ international competitions with qualification paths, strategies, and application value — curated for your admissions journey
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Competitions", value: String(competitions.length), icon: Trophy, sub: `${allSubjects.length} subjects` },
          { label: "Difficulty Range", value: "1 – 5", icon: Target, sub: "入门到顶级" },
          { label: "Tracked", value: String(trackedCount), icon: BookmarkCheck, sub: "in your plan" },
          { label: "Updated", value: "2026", icon: Clock, sub: "latest cycles" },
        ].map(({ label, value, icon: Icon, sub }) => (
          <div key={label} className="bg-white rounded-[5px] border border-[#cbd5e1] px-4 py-3.5">
            <div className="flex items-center gap-2 mb-1.5">
              <Icon className="h-3.5 w-3.5 text-[#176de7]" />
              <p className="text-[11px] text-[#8a98aa] font-bold uppercase tracking-wide">{label}</p>
            </div>
            <p className="text-[20px] font-extrabold text-gray-900">{value}</p>
            <p className="text-[11px] text-[#8a98aa] mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      {/* Filter & Search */}
      <div className="bg-white rounded-[5px] border border-[#cbd5e1] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-bold text-[#8a98aa] mr-1">Subject:</span>
          {["全部", ...allSubjects].map((s) => (
            <button
              key={s}
              onClick={() => setSelectedSubject(s)}
              className={`px-3.5 py-1.5 rounded-[10px] text-[13px] font-bold transition-all ${
                selectedSubject === s
                  ? "bg-[#176de7] text-white shadow-sm"
                  : "bg-[#F4F3F3] text-[#8a98aa] hover:bg-[#F3E1E0] hover:text-[#176de7]"
              }`}
            >
              {s === "全部" ? "All" : `${s} ${subjectLabels[s]}`}
            </button>
          ))}
          <div className="flex-1" />
          <div className="relative w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8a98aa]" />
            <input
              placeholder="Search competitions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-[#F4F3F3] border border-[#cbd5e1] rounded-[6px] text-[13px] placeholder:text-[#8a98aa] focus:outline-none focus:ring-2 focus:ring-[#176de7]/20 focus:border-[#176de7]"
            />
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center gap-2 text-[13px] text-[#8a98aa]">
        <span>{filtered.length} competitions</span>
        {searchQuery && <span>matching &ldquo;{searchQuery}&rdquo;</span>}
        {selectedSubject !== "全部" && <span>in {subjectLabels[selectedSubject] ?? selectedSubject}</span>}
      </div>

      {/* Competition Cards */}
      <div className="space-y-3">
        {filtered.map((comp) => {
          const isExpanded = expandedKeys.has(comp.key);
          const itemKey = `${comp.key}_0`;
          const isTracked = trackedKeys.has(itemKey);
          const diff = difficultyLabels[comp.difficulty];
          const subColor = subjectColors[comp.subject] || "bg-gray-50 text-gray-700 border-gray-200";

          return (
            <div key={comp.key} className={`bg-white rounded-[5px] border overflow-hidden transition-all ${isTracked ? "border-[#176de7] ring-1 ring-[#176de7]/20" : "border-[#cbd5e1] hover:border-gray-300"}`}>
              {/* Card Header — clickable div for expand (not button, to avoid nested button) */}
              <div
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setExpandedKeys(prev => { const next = new Set(prev); isExpanded ? next.delete(comp.key) : next.add(comp.key); return next; }); } }}
                onClick={() => { const next = new Set(expandedKeys); isExpanded ? next.delete(comp.key) : next.add(comp.key); setExpandedKeys(next); }}
                className="w-full text-left px-5 py-4 flex items-start gap-4 hover:bg-[#eaf4ff]/30 transition-colors cursor-pointer"
              >
                {/* Abbreviation Badge */}
                <div className="w-12 h-12 rounded-[5px] bg-[#176de7] flex items-center justify-center text-white text-[14px] font-bold shrink-0 tracking-tight">
                  {comp.abbr}
                </div>

                {/* Main Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="text-[15px] font-semibold text-gray-900">{comp.name}</h3>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-[10px] border ${subColor}`}>
                      {subjectLabels[comp.subject] ?? comp.subject}
                    </span>
                    <span className="text-[12px] text-[#8a98aa]">Level {comp.difficulty} · {diff}</span>
                  </div>
                  <p className="text-[12px] text-[#8a98aa]">{comp.nameZh} · {comp.organization}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="text-[11px] text-[#8a98aa] flex items-center gap-1">
                      <Users className="h-3 w-3" /> Grade {comp.suitableFor.join(", ")}
                    </span>
                    <span className="text-[11px] text-[#8a98aa] flex items-center gap-1">
                      <Globe className="h-3 w-3" /> {comp.language}
                    </span>
                    <span className="text-[11px] font-bold text-[#176de7]">{comp.level}</span>
                  </div>
                  {/* Quick links in header */}
                  <div className="flex items-center gap-3 mt-2">
                    {comp.registrationUrl && (
                      <a
                        href={comp.registrationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-[12px] font-bold text-[#176de7] hover:text-[#145dc4]"
                      >
                        <ExternalLink className="h-3 w-3" /> Official Website
                      </a>
                    )}
                    <span className="text-[11px] text-[#8a98aa]">{comp.fee}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => handleTrack(comp)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-[12px] font-bold transition-colors ${
                      isTracked
                        ? "bg-[#176de7] text-white"
                        : "border border-[#cbd5e1] text-[#8a98aa] hover:border-[#176de7] hover:text-[#176de7]"
                    }`}
                  >
                    {isTracked ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                    {isTracked ? "Tracked" : "Track"}
                  </button>
                  {isExpanded ? <ChevronUp className="h-4 w-4 text-[#8a98aa]" /> : <ChevronDown className="h-4 w-4 text-[#8a98aa]" />}
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="px-5 pb-5 pt-0 border-t border-[#eef2f6]">
                  {/* Intro block */}
                  <div className="bg-[#eaf4ff] rounded-[5px] p-4 my-4 border border-[#F3E1E0]">
                    <p className="text-[13px] text-gray-800 leading-relaxed">{comp.intro}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    {/* Description — full text, no truncation */}
                    <div>
                      <h4 className="text-[12px] font-semibold text-gray-900 mb-1.5 flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-[#176de7]" /> Overview
                      </h4>
                      <p className="text-[12px] text-[#8a98aa] leading-relaxed whitespace-pre-line">{comp.description}</p>
                    </div>

                    {/* Key Info */}
                    <div className="grid grid-cols-2 gap-2 content-start">
                      {[
                        { label: "Eligibility", value: comp.eligibility },
                        { label: "Language", value: comp.language },
                        { label: "Format", value: comp.format },
                        { label: "Duration", value: comp.duration },
                        { label: "Registration", value: comp.registrationPeriod },
                        { label: "Fee", value: comp.fee ?? "—" },
                      ].map(({ label, value }) => (
                        <div key={label} className="bg-[#F4F3F3] rounded-[6px] p-2.5">
                          <p className="text-[10px] text-[#8a98aa] uppercase font-bold">{label}</p>
                          <p className="text-[12px] text-gray-900 mt-0.5 font-bold">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Rounds */}
                  {comp.rounds.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-[12px] font-semibold text-gray-900 mb-2 flex items-center gap-1.5">
                        <Zap className="h-3.5 w-3.5 text-[#176de7]" /> Competition Rounds
                      </h4>
                      <div className="bg-[#F4F3F3] rounded-[5px] overflow-hidden">
                        <table className="w-full text-[12px]">
                          <thead>
                            <tr className="border-b border-[#cbd5e1]">
                              <th className="text-left px-4 py-2.5 text-[#8a98aa] font-bold">Round</th>
                              <th className="text-left px-4 py-2.5 text-[#8a98aa] font-bold">Date</th>
                              <th className="text-left px-4 py-2.5 text-[#8a98aa] font-bold">Format</th>
                              <th className="text-left px-4 py-2.5 text-[#8a98aa] font-bold">Notes</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#e5e7eb]">
                            {comp.rounds.map((r, i) => (
                              <tr key={i} className="hover:bg-white/50 transition-colors">
                                <td className="px-4 py-2.5">
                                  <span className="font-bold text-gray-900">{r.name}</span>
                                  <br /><span className="text-[11px] text-[#8a98aa]">{r.nameZh}</span>
                                </td>
                                <td className="px-4 py-2.5 text-[#8a98aa]">{r.date}</td>
                                <td className="px-4 py-2.5 text-[#8a98aa]">{r.format}</td>
                                <td className="px-4 py-2.5 text-[#8a98aa] text-[11px]">{r.notes ?? "—"}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Qualification Path */}
                  {comp.qualificationPath && (
                    <div className="mb-4">
                      <h4 className="text-[12px] font-semibold text-gray-900 mb-2 flex items-center gap-1.5">
                        <Target className="h-3.5 w-3.5 text-[#176de7]" /> Qualification Path
                      </h4>
                      <div className="bg-[#F4F3F3] rounded-[5px] p-3.5 text-[12px] text-gray-800 leading-relaxed whitespace-pre-line">
                        {comp.qualificationPath}
                      </div>
                    </div>
                  )}

                  {/* Awards & Scoring */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="text-[12px] font-semibold text-gray-900 mb-1.5 flex items-center gap-1.5">
                        <Award className="h-3.5 w-3.5 text-[#176de7]" /> Awards
                      </h4>
                      <p className="text-[12px] text-[#8a98aa] leading-relaxed">{comp.awards}</p>
                    </div>
                    <div>
                      <h4 className="text-[12px] font-semibold text-gray-900 mb-1.5 flex items-center gap-1.5">
                        <Award className="h-3.5 w-3.5 text-[#176de7]" /> Scoring & Cutoffs
                      </h4>
                      <p className="text-[12px] text-[#8a98aa] leading-relaxed">{comp.scoring}</p>
                      <p className="text-[12px] text-[#8a98aa] leading-relaxed mt-1">{comp.medalCriteria}</p>
                    </div>
                  </div>

                  {/* Syllabus */}
                  <div className="mb-4">
                    <h4 className="text-[12px] font-semibold text-gray-900 mb-1.5">Syllabus</h4>
                    <p className="text-[12px] text-[#8a98aa] leading-relaxed">{comp.syllabus}</p>
                  </div>

                  {/* Application Value — only show if not empty */}
                  {comp.valueInApplication && (
                    <div className="bg-white border border-[#cbd5e1] rounded-[5px] p-4">
                      <h4 className="text-[12px] font-semibold text-gray-900 mb-1.5 flex items-center gap-1.5">
                        <Trophy className="h-3.5 w-3.5 text-[#176de7]" /> Value in University Applications
                      </h4>
                      <p className="text-[12px] text-[#8a98aa] leading-relaxed">{comp.valueInApplication}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 bg-white rounded-[5px] border border-[#cbd5e1]">
          <Search className="h-8 w-8 text-[#8a98aa] mx-auto mb-3" />
          <p className="text-[#8a98aa] text-sm">No competitions match your criteria</p>
          <button onClick={() => { setSelectedSubject("全部"); setSearchQuery(""); }} className="text-[13px] text-[#176de7] hover:underline mt-2">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
