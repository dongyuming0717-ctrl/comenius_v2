"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, MapPin, Heart, BookmarkCheck, Bookmark, ArrowRight, Check } from "lucide-react";
import { usSchools, ukSchools, hkSchools, countryInfo } from "@/data/knowledge-schools";
import { getTrackedItems, trackItem, untrackItem } from "../../actions";
import { schoolAbbrs } from "@/data/school-abbrs";

type Country = "US" | "UK" | "HK";

function getInitials(name: string): string {
  // Try name-based lookup first
  for (const [key, abbr] of Object.entries(schoolAbbrs)) {
    if (name.toLowerCase().includes(key.replace(/_/g, " "))) return abbr;
  }
  // Fallback: first letters of uppercase words, minus "University" and "College"
  const words = name.split(" ").filter(w => w[0] === w[0]?.toUpperCase() && w !== "University" && w !== "College" && w !== "of" && w !== "the");
  return words.map(w => w[0]).join("").slice(0, 4).toUpperCase();
}

function BannerGradient({ color, initials }: { color: string; initials: string }) {
  return (
    <div className="h-20 relative flex items-center justify-center overflow-hidden" style={{ background: `linear-gradient(135deg, ${color}, ${color}dd 40%, ${color}88 100%)` }}>
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `linear-gradient(45deg, white 1px, transparent 1px), linear-gradient(-45deg, white 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />
      <span className="text-white text-xl font-bold relative z-10 drop-shadow-md">{initials}</span>
    </div>
  );
}

export default function SchoolsPage() {
  const searchParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
  const persona = searchParams?.get("persona") || "cathy";

  const [country, setCountry] = useState<Country>("US");
  const [searchQuery, setSearchQuery] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [trackedKeys, setTrackedKeys] = useState<Set<string>>(new Set());
  const [trackedItemMap, setTrackedItemMap] = useState<Map<string, string>>(new Map());
  const [showCompare, setShowCompare] = useState(false);

  useEffect(() => {
    getTrackedItems().then((items) => {
      const keys = new Set<string>(); const map = new Map<string, string>();
      items.forEach((i: any) => { keys.add(i.itemKey); map.set(i.itemKey, i.id); });
      setTrackedKeys(keys); setTrackedItemMap(map);
    });
  }, []);

  const toggleSelect = (key: string) => {
    setSelected(prev => { const n = new Set(prev); n.has(key) ? n.delete(key) : n.add(key); return n; });
  };

  const handleTrack = async (itemKey: string, itemType: string) => {
    if (trackedKeys.has(itemKey)) {
      const id = trackedItemMap.get(itemKey);
      if (id) { await untrackItem(id); setTrackedKeys(p => { const n = new Set(p); n.delete(itemKey); return n; }); }
    } else {
      await trackItem(itemKey, itemType);
      setTrackedKeys(p => { const n = new Set(p); n.add(itemKey); return n; });
      getTrackedItems().then(items => { const m = new Map<string, string>(); items.forEach((i: any) => m.set(i.itemKey, i.id)); setTrackedItemMap(m); });
    }
  };

  const allSchools = country === "US" ? usSchools : country === "UK" ? ukSchools : hkSchools;
  const filtered = allSchools.filter(s => !searchQuery || s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.nameZh.includes(searchQuery));
  const selectedSchools = allSchools.filter(s => selected.has(s.key));
  const total = usSchools.length + ukSchools.length + hkSchools.length;

  return (
    <div className="space-y-5 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-[30px] font-extrabold text-gray-900" >School Deadlines</h1>
        <p className="text-[14px] text-[#8a98aa] mt-1">Application rounds, deadlines & requirements for top universities. Select schools to compare.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[{ label: "Total", value: String(total), sub: "schools" }, { label: "US", value: String(usSchools.length), sub: countryInfo.US.nameZh }, { label: "UK", value: String(ukSchools.length), sub: countryInfo.UK.nameZh }, { label: "HK", value: String(hkSchools.length), sub: countryInfo.HK.nameZh }].map(({ label, value, sub }) => (
          <div key={label} className="bg-white rounded-[5px] border border-[#cbd5e1] px-4 py-3"><p className="text-[11px] text-[#8a98aa] font-bold uppercase">{label}</p><p className="text-[20px] font-extrabold text-gray-900 mt-0.5">{value}</p><p className="text-[11px] text-[#8a98aa]">{sub}</p></div>
        ))}
      </div>

      {/* Filter + Search */}
      <div className="bg-white rounded-[5px] border border-[#cbd5e1] p-4 flex flex-wrap items-center gap-2">
        {(["US", "UK", "HK"] as Country[]).map(c => (
          <button key={c} onClick={() => setCountry(c)} className={`px-4 py-2 rounded-[10px] text-[13px] font-bold transition-all ${country === c ? "bg-[#176de7] text-white shadow-sm" : "bg-[#F4F3F3] text-[#8a98aa] hover:bg-[#F3E1E0] hover:text-[#176de7]"}`}>{countryInfo[c].flag} {countryInfo[c].nameZh}</button>
        ))}
        <div className="flex-1" />
        <div className="relative w-56">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8a98aa]" />
          <input placeholder="Search schools..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-9 pr-3 py-2 bg-[#F4F3F3] border border-[#cbd5e1] rounded-[6px] text-[13px] placeholder:text-[#8a98aa] focus:outline-none focus:ring-2 focus:ring-[#176de7]/20 focus:border-[#176de7]" />
        </div>
      </div>

      <div className="flex items-center gap-2 text-[13px] text-[#8a98aa]">
        <span>{filtered.length} schools</span>
        {selected.size > 0 && <span className="text-[#176de7] font-bold">· {selected.size} selected</span>}
      </div>

      {/* School Cards Grid */}
      <div className="grid grid-cols-3 gap-3 items-start">
        {filtered.map(school => {
          const isSelected = selected.has(school.key);
          const itemKey = "deadlines" in school ? `${school.key}_${school.deadlines[0]?.label?.toLowerCase().replace(/\s+/g, "_") ?? "rd"}` : school.key;
          const isTracked = trackedKeys.has(itemKey);
          const c = school.color;

          return (
            <div key={school.key} className="rounded-[5px] border overflow-hidden transition-all" style={{ borderColor: isSelected ? c : '#e5e7eb', backgroundColor: `${c}05` }}>
              {/* Banner */}
              <div className="relative">
                <BannerGradient color={c} initials={getInitials(school.name)} />
                {/* Select checkbox */}
                <button onClick={() => toggleSelect(school.key)} className={`absolute top-2 left-2 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${isSelected ? 'bg-white border-white text-gray-900' : 'border-white/60 text-transparent hover:border-white'}`}>
                  {isSelected && <Check className="h-3.5 w-3.5" />}
                </button>
                {/* Track */}
                <button onClick={(e) => { e.stopPropagation(); handleTrack(itemKey, "US_SCHOOL"); }} className={`absolute top-2 right-2 w-6 h-6 rounded-[10px] flex items-center justify-center transition-colors ${isTracked ? "bg-white text-[#176de7]" : "bg-white/20 hover:bg-white/30 text-white"}`}>
                  {isTracked ? <BookmarkCheck className="h-3 w-3" /> : <Heart className="h-3 w-3" />}
                </button>
              </div>

              <div className="p-3.5">
                <h3 className="text-[13px] font-semibold text-gray-900">{school.name}</h3>
                <p className="text-[11px] text-[#8a98aa] mt-0.5">{school.nameZh}</p>
                <p className="text-[11px] text-[#8a98aa] mt-1 flex items-center gap-1"><MapPin className="h-3 w-3" /> {"ranking" in school ? school.ranking : "ucasDeadline" in school ? "UCAS" : school.applicationSystem}</p>

                <Link href={`/portfolio/apply/schools/${school.key}?persona=${persona}`} className="mt-3 w-full py-1.5 border rounded-[6px] text-[12px] font-bold flex items-center justify-center gap-1 transition-colors no-underline" style={{ borderColor: c, color: c }}>
                  View <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 bg-white rounded-[5px] border border-[#cbd5e1]">
          <Search className="h-8 w-8 text-[#8a98aa] mx-auto mb-3" /><p className="text-[#8a98aa] text-sm">No schools match</p>
          <button onClick={() => setSearchQuery("")} className="text-[13px] text-[#176de7] hover:underline mt-2">Clear</button>
        </div>
      )}

      {/* Compare Toggle Bar */}
      {selected.size > 0 && (
        <div className="sticky bottom-4 z-20 flex items-center justify-between bg-gray-900 text-white rounded-[5px] px-5 py-3 shadow-lg">
          <div className="flex items-center gap-3">
            <span className="text-[14px] font-semibold">{selected.size} school{selected.size > 1 ? "s" : ""} selected</span>
            <span className="text-[11px] text-white/60">
              {selectedSchools.map(s => "nameZh" in s ? s.nameZh : s.name).join(", ")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setSelected(new Set())} className="text-[12px] text-white/60 hover:text-white">Clear</button>
            <button onClick={() => setShowCompare(!showCompare)} className="px-4 py-1.5 bg-white text-gray-900 rounded-[6px] text-[12px] font-bold hover:bg-gray-100">
              {showCompare ? "Hide Compare" : "Compare"}
            </button>
          </div>
        </div>
      )}

      {/* Compare Table */}
      {showCompare && selectedSchools.length >= 2 && (
        <div className="bg-white rounded-[5px] border border-[#cbd5e1] overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-[#cbd5e1] bg-[#F4F3F3]">
                <th className="text-left px-4 py-2.5 text-[#8a98aa] font-bold w-32">Category</th>
                {selectedSchools.map(s => (
                  <th key={s.key} className="text-left px-4 py-2.5 font-semibold text-gray-900">{s.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4F3F3]">
              {[
                { label: "Ranking", get: (s: any) => s.ranking || (s.ucasDeadline ? "UCAS" : s.applicationSystem) },
                { label: "Testing Policy", get: (s: any) => s.testingPolicy || "—" },
                { label: "Interview", get: (s: any) => s.hasInterview !== undefined ? (s.hasInterview ? "Yes" : "No") : s.interviewInfo?.slice(0, 60) || "—" },
                { label: "1st Deadline", get: (s: any) => s.deadlines?.[0] ? `${s.deadlines[0].label || s.deadlines[0].round}: ${s.deadlines[0].date}` : (s.ucasDeadline || "—") },
                { label: "Essays", get: (s: any) => s.supplementEssays?.slice(0, 80) || (s.oxbridge !== undefined ? "See details" : "—") },
              ].map(row => (
                <tr key={row.label}>
                  <td className="px-4 py-2 text-[#8a98aa] font-bold">{row.label}</td>
                  {selectedSchools.map(s => <td key={s.key} className="px-4 py-2 text-gray-700">{row.get(s)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
