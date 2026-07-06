"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCounselingRecords, createCounselingRecord, deleteCounselingRecord } from "../actions";
import { Plus, Trash2, X } from "lucide-react";

export default function CounselingPage() {
  const router = useRouter();
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ sessionDate: "", participants: "", topic: "", notes: "" });

  useEffect(() => { getCounselingRecords().then((r) => { setRecords(r); setLoading(false); }).catch(() => setLoading(false)); }, []);
  async function handleSave() { if (!form.sessionDate) return; await createCounselingRecord({ sessionDate: new Date(form.sessionDate), participants: form.participants, selfReview: form.notes, teacherNote: form.topic }); const u = await getCounselingRecords(); setRecords(u); setShowForm(false); setForm({ sessionDate: "", participants: "", topic: "", notes: "" }); router.refresh(); }
  async function handleDelete(id: string) { await deleteCounselingRecord(id); setRecords((prev) => prev.filter((r) => r.id !== id)); }

  const thisSem = records.filter((r:any) => new Date(r.sessionDate) > new Date(Date.now()-90*86400000)).length;
  const parts = new Set(records.map((r:any) => r.participants).filter(Boolean)).size;
  const withNotes = records.filter((r:any) => r.selfReview || r.teacherNote).length;
  const recent = records.slice(0, 5);

  const quickTopics = ["University List Review","Personal Statement","Summer Planning","Course Selection","Interview Prep","Scholarship Search","Career Exploration","Study Skills"];

  if (loading) return <div className="flex items-center justify-center h-full text-sm text-slate-400">Loading...</div>;

  return (
    <div className="p-4">
      <div className="flex justify-between items-start mb-8">
        <div><div className="text-sm text-slate-500 mt-1">💬 College Counseling</div><h1 className="text-[30px] leading-9 font-extrabold text-slate-900">Counseling Records</h1></div>
        <button onClick={() => setShowForm(!showForm)} className="mt-4 bg-blue-600 text-white rounded-md px-4 py-2 shadow-sm font-bold text-sm">{showForm ? <X className="h-4 w-4" /> : "+ Add Session"}</button>
      </div>

      {showForm && (
        <div className="bg-white border border-slate-200 rounded-md shadow-sm p-4 mb-8 space-y-3">
          <div className="flex gap-3 flex-wrap">
            <input className="h-9 rounded-md border border-slate-300 px-3 text-sm" type="date" value={form.sessionDate} onChange={(e) => setForm((f) => ({ ...f, sessionDate: e.target.value }))} />
            <input className="h-9 rounded-md border border-slate-300 px-3 text-sm flex-1 min-w-[200px]" value={form.participants} onChange={(e) => setForm((f) => ({ ...f, participants: e.target.value }))} placeholder="Participants (Student, Parent, Counselor)" />
            <input className="h-9 rounded-md border border-slate-300 px-3 text-sm w-48" value={form.topic} onChange={(e) => setForm((f) => ({ ...f, topic: e.target.value }))} placeholder="Topic" />
          </div>
          <textarea className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm resize-none" value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} placeholder="Session notes..." rows={4} />
          <button onClick={handleSave} disabled={!form.sessionDate} className="bg-blue-600 text-white rounded-md px-5 py-2 text-sm font-bold shadow-sm disabled:opacity-40">Save Session</button>
        </div>
      )}

      {/* TWO-COLUMN: Left = timeline, Right = summary */}
      <div className="grid grid-cols-3 gap-6">
        {/* LEFT — Session Timeline (spans 2) */}
        <div className="col-span-2 space-y-4">
          {records.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-md shadow-sm text-center py-16 text-sm text-slate-400">No sessions yet. Add your first session above.</div>
          ) : records.map((r: any) => {
            const d = new Date(r.sessionDate);
            const mon = d.toLocaleString("en-US", { month: "short" }).toUpperCase();
            const day = d.getDate();
            return (
              <div key={r.id} className="bg-white border border-slate-200 rounded-md shadow-sm p-4 flex gap-4 group">
                <div className="w-12 h-[53px] border border-blue-200 rounded overflow-hidden text-center shrink-0"><div className={`h-[21px] text-white text-xs leading-[21px] font-semibold ${day>20 ? "bg-red-400" : "bg-slate-400"}`}>{mon}</div><div className="text-lg font-extrabold">{day}</div></div>
                <div className="min-w-0 flex-1">
                  <b className="text-slate-900">{r.teacherNote || r.topic || "Session"}</b>
                  {r.participants && <div className="text-sm text-slate-500 mt-0.5">{r.participants}</div>}
                  {r.selfReview && <p className="text-sm text-slate-600 mt-2 leading-relaxed line-clamp-3">{r.selfReview}</p>}
                </div>
                <button onClick={() => handleDelete(r.id)} className="text-slate-300 hover:text-red-500 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="h-4 w-4" /></button>
              </div>
            );
          })}
        </div>

        {/* RIGHT — Stats + Quick Topics */}
        <div className="space-y-6">
          <section className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
            <h2 className="p-4 font-bold text-xl text-slate-600">Summary</h2>
            <div className="border-t divide-y divide-slate-100">
              <div className="flex justify-between items-center px-4 py-3"><span className="text-sm text-slate-600">💬 Sessions</span><b>{records.length}</b></div>
              <div className="flex justify-between items-center px-4 py-3"><span className="text-sm text-slate-600">📅 This Semester</span><b className="text-green-500">{thisSem}</b></div>
              <div className="flex justify-between items-center px-4 py-3"><span className="text-sm text-slate-600">👥 People</span><b>{parts}</b></div>
              <div className="flex justify-between items-center px-4 py-3"><span className="text-sm text-slate-600">📋 With Notes</span><b className="text-blue-500">{withNotes}</b></div>
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
            <h2 className="p-4 font-bold text-xl text-slate-600">💡 Quick Topics</h2>
            <div className="border-t bg-slate-50 p-4">
              <div className="space-y-2">
                {quickTopics.map((topic) => (
                  <button key={topic} onClick={() => { setForm({ sessionDate: new Date().toISOString().split("T")[0], participants: "", topic, notes: "" }); setShowForm(true); }} className="w-full text-left p-3 border border-slate-200 rounded-md bg-white hover:border-blue-300 transition-colors text-sm font-semibold text-slate-700">{topic}</button>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
