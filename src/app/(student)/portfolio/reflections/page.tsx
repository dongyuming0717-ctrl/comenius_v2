"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getReflections, createReflection, deleteReflection } from "../actions";
import { Plus, Trash2, X } from "lucide-react";

const tagOptions = ["Academic","CAS","Personal","Career","University","Skills","Growth","Challenge","Achievement"];
const tagColor: Record<string,string> = { Academic:"bg-blue-50 text-blue-600 border-blue-300", CAS:"bg-orange-50 text-orange-600 border-orange-300", Personal:"bg-purple-50 text-purple-600 border-purple-300", Career:"bg-green-50 text-green-600 border-green-300", University:"bg-blue-50 text-blue-600 border-blue-300", Skills:"bg-green-50 text-green-600 border-green-300", Growth:"bg-purple-50 text-purple-600 border-purple-300", Challenge:"bg-red-50 text-red-600 border-red-300", Achievement:"bg-orange-50 text-orange-600 border-orange-300" };

export default function ReflectionsPage() {
  const router = useRouter();
  const [entries, setEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", content: "", tags: [] as string[], date: "" });

  useEffect(() => { getReflections().then((r) => { setEntries(r); setLoading(false); }).catch(() => setLoading(false)); }, []);
  function toggleTag(t: string) { setForm((f) => ({ ...f, tags: f.tags.includes(t) ? f.tags.filter((x) => x !== t) : [...f.tags, t] })); }
  async function handleSave() { if (!form.title || !form.date) return; await createReflection({ title: form.title, content: form.content, tags: form.tags, date: new Date(form.date) }); const u = await getReflections(); setEntries(u); setShowForm(false); setForm({ title: "", content: "", tags: [], date: "" }); router.refresh(); }
  async function handleDelete(id: string) { await deleteReflection(id); setEntries((prev) => prev.filter((e) => e.id !== id)); }

  if (loading) return <div className="flex items-center justify-center h-full text-sm text-slate-400">Loading...</div>;

  return (
    <div className="p-4 max-w-3xl">
      <div className="flex justify-between items-start mb-8">
        <div><div className="text-sm text-slate-500 mt-1">💭 Personal Growth</div><h1 className="text-[30px] leading-9 font-extrabold text-slate-900">Reflections</h1><p className="text-sm text-slate-500 mt-1">{entries.length} entries written</p></div>
        <button onClick={() => setShowForm(!showForm)} className="mt-4 bg-blue-600 text-white rounded-md px-4 py-2 shadow-sm font-bold text-sm">{showForm ? <X className="h-4 w-4" /> : "✏️ Write"}</button>
      </div>

      {/* Quick Write — compact bar */}
      {showForm && (
        <div className="bg-white border border-slate-200 rounded-md shadow-sm p-4 mb-8 space-y-3">
          <div className="flex gap-3"><input className="flex-1 h-9 rounded-md border border-slate-300 px-3 text-sm" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="Title" /><input className="h-9 rounded-md border border-slate-300 px-3 text-sm" type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} /></div>
          <div className="flex flex-wrap gap-1.5">{tagOptions.map((t) => <button key={t} onClick={() => toggleTag(t)} className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border-2 ${form.tags.includes(t) ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"}`}>{t}</button>)}</div>
          <textarea className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm resize-none" value={form.content} onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))} placeholder="What did you learn? How did you grow?" rows={4} />
          <button onClick={handleSave} disabled={!form.title || !form.date} className="bg-blue-600 text-white rounded-md px-5 py-2 text-sm font-bold shadow-sm disabled:opacity-40">Save</button>
        </div>
      )}

      {/* Timeline — date boxes, not a list */}
      <div className="relative pl-8 border-l-2 border-slate-200 space-y-0">
        {entries.length === 0 ? (
          <div className="text-center py-16 text-sm text-slate-400 bg-white border border-slate-200 rounded-md shadow-sm">No reflections yet. Start writing above.</div>
        ) : entries.map((e: any, i: number) => {
          const d = new Date(e.date);
          const mon = d.toLocaleString("en-US", { month: "short" }).toUpperCase();
          const day = d.getDate();
          return (
            <div key={e.id} className="relative pb-8 last:pb-0">
              {/* Timeline dot */}
              <div className="absolute -left-[38px] top-0 w-[17px] h-[17px] rounded-full border-2 border-white bg-blue-500 shadow-sm" />
              {/* Date box */}
              <div className="inline-flex items-start gap-3 bg-white border border-slate-200 rounded-md shadow-sm p-4 w-full">
                <div className="w-12 h-[53px] border border-blue-200 rounded overflow-hidden text-center shrink-0"><div className={`h-[21px] text-white text-xs leading-[21px] font-semibold ${day > 20 ? "bg-red-400" : "bg-slate-400"}`}>{mon}</div><div className="text-lg font-extrabold">{day}</div></div>
                <div className="min-w-0 flex-1">
                  <b className="text-slate-900">{e.title}</b>
                  <div className="flex gap-1.5 mt-1.5 flex-wrap">{Array.isArray(e.tags) && e.tags.map((t: string) => <span key={t} className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border-2 ${tagColor[t] || "bg-slate-50 text-slate-500 border-slate-200"}`}>{t}</span>)}</div>
                  {e.content && <p className="text-sm text-slate-600 mt-2 leading-relaxed">{e.content}</p>}
                </div>
                <button onClick={() => handleDelete(e.id)} className="text-slate-300 hover:text-red-500 shrink-0"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
