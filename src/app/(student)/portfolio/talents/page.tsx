"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getTalents, createTalent, deleteTalent } from "../actions";
import { Plus, Trash2, X } from "lucide-react";

const cats = ["Language","Music","Art","Coding","Sports","Leadership","Other"];
const catIcon: Record<string,string> = { Language:"🗣️", Music:"🎵", Art:"🎨", Coding:"💻", Sports:"⚽", Leadership:"👑", Other:"✨" };
const catColor: Record<string,string> = { Language:"border-blue-400 bg-blue-50 text-blue-600", Music:"border-purple-400 bg-purple-50 text-purple-600", Art:"border-orange-400 bg-orange-50 text-orange-600", Coding:"border-green-400 bg-green-50 text-green-600", Sports:"border-green-400 bg-green-50 text-green-600", Leadership:"border-red-400 bg-red-50 text-red-600", Other:"border-slate-300 bg-slate-50 text-slate-500" };

export default function TalentsPage() {
  const router = useRouter();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", category: "Language", level: "" });

  useEffect(() => { getTalents().then((r) => { setItems(r); setLoading(false); }).catch(() => setLoading(false)); }, []);
  async function handleSave() { if (!form.name) return; await createTalent({ name: form.name, category: form.category, level: form.level || undefined }); const u = await getTalents(); setItems(u); setShowForm(false); setForm({ name: "", category: "Language", level: "" }); router.refresh(); }
  async function handleDelete(id: string) { await deleteTalent(id); setItems((prev) => prev.filter((t) => t.id !== id)); }

  if (loading) return <div className="flex items-center justify-center h-full text-sm text-slate-400">Loading...</div>;

  return (
    <div className="p-4">
      <div className="flex justify-between items-start mb-8">
        <div><div className="text-sm text-slate-500 mt-1">✨ Skills & Languages</div><h1 className="text-[30px] leading-9 font-extrabold text-slate-900">Talents &amp; Skills</h1></div>
        <button onClick={() => setShowForm(!showForm)} className="mt-4 bg-blue-600 text-white rounded-md px-4 py-2 shadow-sm font-bold text-sm">{showForm ? <X className="h-4 w-4" /> : "+ Add Talent"}</button>
      </div>

      {/* Quick add — compact bar */}
      {showForm && (
        <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-md shadow-sm p-4 mb-8">
          <input className="h-9 rounded-md border border-slate-300 px-3 text-sm w-40" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Name *" />
          <select className="h-9 rounded-md border border-slate-300 px-3 text-sm bg-white" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>{cats.map((c) => <option key={c} value={c}>{c}</option>)}</select>
          <input className="h-9 rounded-md border border-slate-300 px-3 text-sm w-36" value={form.level} onChange={(e) => setForm((f) => ({ ...f, level: e.target.value }))} placeholder="Level" />
          <button onClick={handleSave} disabled={!form.name} className="bg-blue-600 text-white rounded-md px-4 py-2 text-sm font-bold shadow-sm disabled:opacity-40">Save</button>
        </div>
      )}

      {/* Card Wall — like image gallery, NOT a list */}
      {items.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-md shadow-sm text-center py-16 text-sm text-slate-400">No talents yet. Add your first skill above.</div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
          <div className="p-4"><h2 className="font-bold text-xl text-slate-600">All Talents</h2></div>
          <div className="border-t bg-slate-50 p-4">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
              {items.map((t: any) => (
                <div key={t.id} className="group relative">
                  <div className={`h-[120px] border-2 rounded-md bg-white flex flex-col items-center justify-center gap-2 font-extrabold text-sm ${catColor[t.category] || catColor.Other}`}>
                    <span className="text-3xl">{catIcon[t.category] || "✨"}</span>
                    <span className="text-center leading-tight">{t.name}</span>
                    {t.level && <span className="text-xs font-semibold opacity-70">{t.level}</span>}
                  </div>
                  <button onClick={() => handleDelete(t.id)} className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"><Trash2 className="h-3 w-3" /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
