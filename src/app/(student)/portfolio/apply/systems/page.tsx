"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Bookmark, BookmarkCheck, ExternalLink, Calendar, AlertTriangle, Globe } from "lucide-react";
import { applicationSystems, applicationStrategy } from "@/data/knowledge-systems";
import { getTrackedItems, trackItem, untrackItem } from "../../actions";

const typeLabels: Record<string, string> = { registration: "Registration", application: "Application", test: "Test", interview: "Interview", offer: "Offer", reply: "Reply", other: "Other" };
const typeColors: Record<string, string> = { registration: "bg-[#eaf4ff] text-blue-700", application: "bg-rose-50 text-rose-700", test: "bg-purple-50 text-purple-700", interview: "bg-[#fff7ec] text-[#f97316]", offer: "bg-[#eefff5] text-[#0cae51]", reply: "bg-teal-50 text-teal-700", other: "bg-[#f1f5f9] text-[#344258]" };

export default function SystemsPage() {
  const [expandedKey, setExpandedKey] = useState<string | null>(null);
  const [trackedKeys, setTrackedKeys] = useState<Set<string>>(new Set());
  const [trackedItemMap, setTrackedItemMap] = useState<Map<string, string>>(new Map());

  useEffect(() => {
    getTrackedItems().then((items) => { const keys = new Set<string>(); const map = new Map<string, string>(); items.forEach((i: any) => { keys.add(i.itemKey); map.set(i.itemKey, i.id); }); setTrackedKeys(keys); setTrackedItemMap(map); });
  }, []);

  const handleTrack = async (itemKey: string) => {
    if (trackedKeys.has(itemKey)) { const id = trackedItemMap.get(itemKey); if (id) { await untrackItem(id); setTrackedKeys((p) => { const n = new Set(p); n.delete(itemKey); return n; }); } }
    else { await trackItem(itemKey, "SYSTEM_MILESTONE"); setTrackedKeys((p) => { const n = new Set(p); n.add(itemKey); return n; }); getTrackedItems().then((items) => { const map = new Map<string, string>(); items.forEach((i: any) => map.set(i.itemKey, i.id)); setTrackedItemMap(map); }); }
  };

  const flags: Record<string, string> = { UK: "🇬🇧", US: "🇺🇸", HK: "🇭🇰" };

  return (
    <div className="max-w-3xl mx-auto space-y-5 p-5">
      <div>
        <h1 className="text-[30px] font-extrabold text-[#111827]" >Application Systems</h1>
        <p className="text-[14px] text-[#8a98aa] mt-1">UCAS · Common App · UC · Non-JUPAS — how they work, key timelines, and requirements</p>
      </div>

      {applicationSystems.map((sys) => {
        const isExpanded = expandedKey === sys.key;
        return (
          <div key={sys.key} className="bg-white rounded-[5px] border border-[#e1e6ed] overflow-hidden transition-all">
            {/* Header */}
            <button onClick={() => setExpandedKey(isExpanded ? null : sys.key)} className="w-full text-left px-5 py-4 flex items-start gap-4 hover:bg-[#f8fafc] transition-colors">
              <span className="text-2xl shrink-0">{flags[sys.country] ?? "🌐"}</span>
              <div className="flex-1 min-w-0">
                <h3 className="text-[15px] font-semibold text-[#111827]">{sys.name} <span className="text-[14px] font-normal text-[#8a98aa]">{sys.nameZh}</span></h3>
                <p className="text-[12px] text-[#8a98aa] mt-0.5">Course limit: {sys.courseLimit} · Fees: {sys.fees}</p>
              </div>
              {isExpanded ? <ChevronUp className="h-4 w-4 text-[#8a98aa] mt-1" /> : <ChevronDown className="h-4 w-4 text-[#8a98aa] mt-1" />}
            </button>

            {/* Expanded Content */}
            {isExpanded && (
              <div className="px-5 pb-5 border-t border-[#eef2f6] space-y-4 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div><h4 className="text-[12px] font-semibold text-[#111827] mb-1">Overview</h4><p className="text-[12px] text-[#42526b] leading-relaxed whitespace-pre-line">{sys.description}</p></div>
                  <div><h4 className="text-[12px] font-semibold text-[#111827] mb-1">How It Works</h4><p className="text-[12px] text-[#42526b] leading-relaxed whitespace-pre-line">{sys.howItWorks}</p></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div><h4 className="text-[12px] font-semibold text-[#111827] mb-1">Personal Statement</h4><p className="text-[12px] text-[#42526b] leading-relaxed whitespace-pre-line">{sys.psRequirements}</p></div>
                  <div><h4 className="text-[12px] font-semibold text-[#111827] mb-1">References</h4><p className="text-[12px] text-[#42526b] leading-relaxed">{sys.referenceRequirements}</p></div>
                </div>

                {/* Timeline */}
                <div>
                  <h4 className="text-[12px] font-semibold text-[#111827] mb-2 flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-[#176de7]" /> Timeline</h4>
                  <div className="border border-[#e1e6ed] rounded-[6px] overflow-hidden">
                    {sys.timeline.map((m, i) => {
                      const itemKey = `${sys.key}_${m.label.toLowerCase().replace(/\s+/g, "_")}`;
                      const isTracked = trackedKeys.has(itemKey);
                      return (
                        <div key={i} className={`flex items-start gap-3 px-4 py-3 border-b border-[#eef2f6] last:border-0 ${m.required ? "bg-[#fff7ec]/30" : ""}`}>
                          <div className="w-24 shrink-0 text-right"><p className="text-[13px] font-semibold text-[#176de7]">{m.date}</p>{m.endDate && <p className="text-[11px] text-[#8a98aa]">to {m.endDate}</p>}</div>
                          <div className="relative flex flex-col items-center pt-1"><div className="w-2.5 h-2.5 rounded-[10px] border-2 border-[#176de7] bg-white z-10" />{i < sys.timeline.length - 1 && <div className="w-px flex-1 bg-[#e2e8f0] absolute top-3" />}</div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap"><p className="text-[13px] font-bold text-[#111827]">{m.label} <span className="font-normal text-[#8a98aa] text-[12px]">({m.labelZh})</span></p><span className={`text-[11px] px-1.5 py-0.5 rounded-[10px] ${typeColors[m.type] ?? "bg-[#f1f5f9] text-[#344258]"}`}>{typeLabels[m.type] ?? m.type}</span>{m.required && <span className="text-[11px] px-1.5 py-0.5 rounded-[10px] bg-[#fff5f5] text-red-600">Required</span>}</div>
                            {m.notes && <p className="text-[11px] text-[#8a98aa] mt-0.5">{m.notes}</p>}
                          </div>
                          <button onClick={() => handleTrack(itemKey)} className={`p-1 rounded transition-colors shrink-0 ${isTracked ? "text-[#176de7]" : "text-[#94a3b8] hover:text-[#42526b]"}`}>{isTracked ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}</button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Warning */}
                <div className="flex items-start gap-2 p-4 bg-[#fff7ec] rounded-[6px] border border-[#f97316]">
                  <AlertTriangle className="h-4 w-4 text-[#f97316] mt-0.5 shrink-0" />
                  <div><h4 className="text-[12px] font-semibold text-amber-800 mb-0.5">Important Notes</h4><p className="text-[12px] text-[#f97316] whitespace-pre-line">{sys.specialNotes}</p></div>
                </div>

                <a href={sys.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[13px] font-bold text-[#176de7] hover:text-[#145dc4] transition-colors"><ExternalLink className="h-3.5 w-3.5" /> Official Website</a>
              </div>
            )}
          </div>
        );
      })}

      {/* Strategy Section */}
      <div className="bg-white rounded-[5px] border border-[#e1e6ed] p-5">
        <h2 className="text-[16px] font-semibold text-[#111827] mb-4">ED/EA/RD Strategy Guide</h2>
        <div className="space-y-3">
          {Object.entries(applicationStrategy).map(([key, val]) => (
            <div key={key} className="border border-[#e1e6ed] rounded-[6px] p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#176de7] text-white">{key.toUpperCase()}</span>
                <h4 className="font-semibold text-[#111827] text-[13px]">{val.title}</h4>
              </div>
              <p className="text-[12px] text-[#42526b] whitespace-pre-line leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
