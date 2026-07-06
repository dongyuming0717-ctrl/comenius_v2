"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getStandardizedTests, createStandardizedTest, deleteStandardizedTest } from "../actions";
import { Plus, Trash2, X } from "lucide-react";

const exams = ["IELTS","TOEFL","SAT","ACT","AP","GRE","GMAT"];
const examMeta: Record<string,{icon:string;color:string;bg:string;border:string}> = {
  IELTS: {icon:"🇬🇧",color:"text-blue-600",bg:"bg-blue-50",border:"border-blue-300"},
  TOEFL: {icon:"🇺🇸",color:"text-green-600",bg:"bg-green-50",border:"border-green-300"},
  SAT:   {icon:"🇺🇸",color:"text-orange-600",bg:"bg-orange-50",border:"border-orange-300"},
  ACT:   {icon:"🇺🇸",color:"text-purple-600",bg:"bg-purple-50",border:"border-purple-300"},
  AP:    {icon:"📝",color:"text-red-600",bg:"bg-red-50",border:"border-red-300"},
  GRE:   {icon:"📝",color:"text-blue-600",bg:"bg-blue-50",border:"border-blue-300"},
  GMAT:  {icon:"📝",color:"text-green-600",bg:"bg-green-50",border:"border-green-300"},
};

export default function TestsPage() {
  const router = useRouter();
  const [tests, setTests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ examName: "IELTS", score: "", examDate: "" });

  useEffect(() => { getStandardizedTests().then((r) => { setTests(r); setLoading(false); }).catch(() => setLoading(false)); }, []);
  async function handleAdd() { if (!form.examDate || !form.score) return; await createStandardizedTest({ examName: form.examName, score: form.score, examDate: new Date(form.examDate) }); const u = await getStandardizedTests(); setTests(u); setShowForm(false); setForm({ examName: "IELTS", score: "", examDate: "" }); router.refresh(); }
  async function handleDelete(id: string) { await deleteStandardizedTest(id); setTests((prev) => prev.filter((t) => t.id !== id)); }

  if (loading) return <div className="flex items-center justify-center h-full text-sm text-slate-400">Loading...</div>;

  return (
    <div className="p-4 max-w-3xl">
      <div className="flex justify-between items-start mb-8">
        <div><div className="text-sm text-slate-500 mt-1">📝 Exam Scores</div><h1 className="text-[30px] leading-9 font-extrabold text-slate-900">Standardized Tests</h1></div>
        <button onClick={() => setShowForm(!showForm)} className="mt-4 bg-blue-600 text-white rounded-md px-4 py-2 shadow-sm font-bold text-sm">{showForm ? <X className="h-4 w-4" /> : "+ Add Score"}</button>
      </div>

      {/* Quick Add — compact bar, not a big form box */}
      {showForm && (
        <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-md shadow-sm p-4 mb-8">
          <select className="h-9 rounded-md border border-slate-300 px-3 text-sm bg-white" value={form.examName} onChange={(e) => setForm((f) => ({ ...f, examName: e.target.value }))}>{exams.map((e) => <option key={e} value={e}>{e}</option>)}</select>
          <input className="h-9 rounded-md border border-slate-300 px-3 text-sm w-28" value={form.score} onChange={(e) => setForm((f) => ({ ...f, score: e.target.value }))} placeholder="Score" />
          <input className="h-9 rounded-md border border-slate-300 px-3 text-sm" type="date" value={form.examDate} onChange={(e) => setForm((f) => ({ ...f, examDate: e.target.value }))} />
          <button onClick={handleAdd} disabled={!form.score || !form.examDate} className="bg-blue-600 text-white rounded-md px-4 py-2 text-sm font-bold shadow-sm disabled:opacity-40 whitespace-nowrap">Save</button>
        </div>
      )}

      {/* Big Score Cards — like credit cards, NOT a list */}
      {tests.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-md shadow-sm text-center py-16 text-sm text-slate-400">No test scores yet. Add your first score above.</div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {tests.map((t: any) => {
            const meta = examMeta[t.examName] || examMeta.IELTS;
            return (
              <div key={t.id} className={`bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden ${meta.border} border-t-4 group`}>
                <div className={`${meta.bg} px-5 py-4 flex items-center justify-between`}>
                  <div className="flex items-center gap-2"><span className="text-3xl">{meta.icon}</span><b className="text-slate-900">{t.examName}</b></div>
                  <button onClick={() => handleDelete(t.id)} className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="h-4 w-4" /></button>
                </div>
                <div className="p-5 text-center">
                  <div className={`text-5xl font-extrabold ${meta.color}`}>{t.score}</div>
                  <div className="text-sm text-slate-400 mt-2">{new Date(t.examDate).toLocaleDateString("zh-CN")}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
