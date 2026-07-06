"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getActivities, getAwards, getAcademicRecords, getReflections, getProfile } from "../actions";
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { BookOpen, GripVertical, Plus, Trash2, FileText, Target, ArrowDown, Check } from "lucide-react";

type Material = { id: string; source: string; text: string; selected: boolean };

const UCAS_LIMIT = 4000;

export default function PSMaterialsPage() {
  const router = useRouter();
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    Promise.all([getActivities(), getAwards(), getAcademicRecords(), getReflections(), getProfile()])
      .then(([activities, awards, academics, reflections, p]) => {
        setProfile(p);
        const items: Material[] = [];
        activities.forEach((a: any) => items.push({ id: `act-${a.id}`, source: "Activity", text: `${a.name}${a.role ? ` — ${a.role}` : ""}${a.organization ? ` at ${a.organization}` : ""}${a.description ? `: ${a.description}` : ""}`, selected: false }));
        awards.forEach((a: any) => items.push({ id: `awd-${a.id}`, source: "Award", text: `${a.name} (${a.level})${a.description ? ` — ${a.description}` : ""}`, selected: false }));
        academics.forEach((a: any) => items.push({ id: `acd-${a.id}`, source: "Academic", text: `${a.subject}: ${a.score} (${a.examType})`, selected: false }));
        reflections.forEach((r: any) => items.push({ id: `ref-${r.id}`, source: "Reflection", text: r.title, selected: false }));
        setMaterials(items);
        setLoading(false);
      }).catch(() => setLoading(false));
  }, []);

  const toggleSelect = (id: string) => setMaterials(prev => prev.map(m => m.id === id ? { ...m, selected: !m.selected } : m));
  const remove = (id: string) => setMaterials(prev => prev.filter(m => m.id !== id));
  const selectedItems = materials.filter(m => m.selected);
  const totalChars = selectedItems.reduce((s, m) => s + m.text.length, 0);
  const remaining = UCAS_LIMIT - totalChars;
  const targetMajor = profile?.targetMajors?.[0] || "your chosen subject";

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  function exportOutline() {
    const outline = selectedItems.map((m, i) => `${i + 1}. [${m.source}] ${m.text}`).join("\n\n");
    const blob = new Blob([`# PS Materials Outline — ${targetMajor}\n\n${outline}`], { type: "text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "ps-materials.txt"; a.click();
  }

  if (loading) return <div className="p-5 text-[14px] text-[#8a98aa]">Loading...</div>;

  return (
    <div className="p-5 max-w-4xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl font-bold text-[#176de7]">PS Materials Collector</h1>
        <p className="text-sm text-[#909898] mt-1">
          Collect and organize materials for your {targetMajor} personal statement. Select items → arrange → export outline.
        </p>
      </div>

      {/* Progress bar */}
      <div className="bg-white rounded-[5px] border border-[#e5e7eb] p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[12px] font-bold text-[#111827]">Selected: {selectedItems.length} items</span>
          <span className={`text-[12px] font-bold ${remaining < 0 ? "text-red-500" : "text-[#0cae51]"}`}>
            {totalChars.toLocaleString()} / {UCAS_LIMIT.toLocaleString()} chars
          </span>
        </div>
        <div className="h-2 bg-[#F4F3F3] rounded-[10px] overflow-hidden">
          <div className={`h-full rounded-[10px] ${remaining < 0 ? "bg-red-500" : "bg-[#176de7]"}`} style={{ width: `${Math.min(100, (totalChars / UCAS_LIMIT) * 100)}%` }} />
        </div>
        {selectedItems.length > 0 && (
          <button onClick={exportOutline} className="mt-3 flex items-center gap-1.5 px-3 py-1.5 bg-[#176de7] text-white rounded-[6px] text-[12px] font-bold hover:bg-[#145dc4]">
            <FileText className="h-3.5 w-3.5" /> Export Outline
          </button>
        )}
      </div>

      {/* Materials grid */}
      {materials.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-[5px] border border-[#e1e6ed]">
          <BookOpen className="h-8 w-8 text-[#cbd5e1] mx-auto mb-3" />
          <p className="text-[#8a98aa] text-sm">No materials yet. Add activities, awards, and academic records first.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {materials.map((m) => (
            <div key={m.id} className={`flex items-start gap-3 p-3 rounded-[5px] border transition-colors cursor-pointer ${m.selected ? "border-[#176de7] bg-[#eaf4ff]" : "border-[#e1e6ed] bg-white hover:border-[#94a3b8]"}`} onClick={() => toggleSelect(m.id)}>
              <span className={`w-5 h-5 rounded-[10px] border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${m.selected ? "bg-[#176de7] border-[#176de7] text-white" : "border-[#cbd5e1]"}`}>
                {m.selected && <Check className="h-3 w-3" />}
              </span>
              <div className="flex-1 min-w-0">
                <span className={`text-[11px] px-1.5 py-0.5 rounded-[10px] ${m.source === "Activity" ? "bg-blue-50 text-blue-600" : m.source === "Award" ? "bg-[#fff7ec] text-[#f97316]" : m.source === "Academic" ? "bg-[#eefff5] text-[#0cae51]" : "bg-purple-50 text-purple-600"}`}>{m.source}</span>
                <p className="text-[13px] text-[#111827] mt-1">{m.text}</p>
              </div>
              <button onClick={(e) => { e.stopPropagation(); remove(m.id); }} className="text-[#94a3b8] hover:text-red-500 shrink-0"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
