"use client";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { getAwards, createAward, deleteAward } from "../actions";
import { competitions } from "@/data/competitions";
import { Plus, Trash2, X, Trophy, Target } from "lucide-react";

type AwardRecord = { id: string; name: string; competition: string | null; level: string; date: Date; description: string | null };
const levelLabels: Record<string, string> = { INTERNATIONAL: "Intl", NATIONAL: "National", SCHOOL: "School" };
const levels = Object.keys(levelLabels);

const sampleAwards = [
  { name: "AMC 12 — Top 5% Honor Roll, Qualified for AIME", competition: "AMC 12",   level: "INTERNATIONAL", date: "2024-11-15", description: "" },
  { name: "UKChO — Gold Certificate", competition: "UKChO",     level: "INTERNATIONAL", date: "2024-01-28", description: "Top 8% of 14,915 participants worldwide." },
  { name: "BPhO Round 1 — Silver",     competition: "BPhO",     level: "INTERNATIONAL", date: "2023-11-10", description: "" },
  { name: "NEC China Finals — National Finalist", competition: "NEC",  level: "NATIONAL",    date: "2023-06-05", description: "3rd in Critical Thinking round." },
  { name: "School Math Star of the Year", competition: null,      level: "SCHOOL",        date: "2023-03-20", description: "" },
];

export default function AwardsPage() {
  const router = useRouter();
  const [awards, setAwards] = useState<AwardRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", competition: "", level: "INTERNATIONAL", date: "", description: "" });
  const [search, setSearch] = useState("");

  useEffect(() => { getAwards().then((r) => { setAwards(r); setLoading(false); }).catch(() => setLoading(false)); }, []);
  const filteredComps = useMemo(() => { if (!search) return competitions.slice(0, 6); return competitions.filter((c) => c.name.toLowerCase().includes(search) || c.nameZh.includes(search)).slice(0, 6); }, [search]);
  function selectComp(c: typeof competitions[0]) { setForm((f) => ({ ...f, competition: c.name, name: c.name })); setSearch(""); }
  async function handleAdd() { if (!form.name || !form.date) return; await createAward({ ...form, competition: form.competition || undefined, date: new Date(form.date) }); const u = await getAwards(); setAwards(u); setShowForm(false); setForm({ name: "", competition: "", level: "INTERNATIONAL", date: "", description: "" }); router.refresh(); }
  async function handleDelete(id: string) { await deleteAward(id); setAwards((prev) => prev.filter((a) => a.id !== id)); }
  const displayAwards = awards.length > 0 ? awards : [];
  const showingSample = awards.length === 0;
  const compEmoji = (s: string) => s === "Math" ? "🧮" : s === "Chemistry" ? "🧪" : s === "Physics" ? "📐" : s === "Economics" ? "📊" : "🏆";

  if (loading) return <div className="flex items-center justify-center h-full text-sm text-slate-400">Loading...</div>;

  return (
    <div className="p-4 max-w-4xl">
      <div className="flex justify-between items-start mb-8">
        <div><div className="text-sm text-slate-500 mt-1">🏆 Academic Honors</div><h1 className="text-[30px] leading-9 font-extrabold text-slate-900">Awards &amp; Honors</h1></div>
        <button onClick={() => setShowForm(!showForm)} className="mt-4 bg-white border border-slate-200 rounded-md px-4 py-2 shadow-sm font-bold text-sm text-slate-700">{showForm ? <><X className="h-4 w-4 inline mr-1" />Cancel</> : <><Plus className="h-4 w-4 inline mr-1" />Add Award</>}</button>
      </div>

      {showForm && (
        <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-md shadow-sm p-3 mb-8 flex-wrap">
          <input className="h-9 rounded-md border border-slate-300 px-3 text-sm w-52" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Award name *" />
          <select className="h-9 rounded-md border border-slate-300 px-3 text-sm bg-white" value={form.level} onChange={(e) => setForm((f) => ({ ...f, level: e.target.value }))}>{levels.map((l) => <option key={l} value={l}>{levelLabels[l]}</option>)}</select>
          <input className="h-9 rounded-md border border-slate-300 px-3 text-sm" type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
          <div className="relative"><input className="h-9 rounded-md border border-slate-300 px-3 text-sm w-44" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Competition" />{search && filteredComps.length > 0 && <div className="absolute z-10 w-56 bg-white border border-slate-200 rounded-md mt-1 max-h-48 overflow-y-auto shadow-lg">{filteredComps.map((c) => <button key={c.name} className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50" onClick={() => selectComp(c)}><b>{c.name}</b><div className="text-xs text-slate-400">{c.subject} · {c.level}</div></button>)}</div>}</div>
          <button onClick={handleAdd} disabled={!form.name || !form.date} className="bg-blue-600 text-white rounded-md px-5 py-2 text-sm font-bold shadow-sm disabled:opacity-40">Save</button>
        </div>
      )}

      {/* ── Awards list — Dashboard deadline-item density ── */}
      <section className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden mb-8">
        <div className="px-4 py-3 border-b"><h2 className="font-bold text-xl text-slate-600">All Awards</h2></div>
        {showingSample && <div className="bg-blue-50 border-b border-blue-200 px-4 py-2 text-xs text-blue-600 font-semibold">📋 Showing sample awards — add your own to replace these.</div>}
        <div className="divide-y divide-slate-100">
          {(showingSample ? sampleAwards : displayAwards).map((a: any, i: number) => {
            const d = new Date(a.date);
            const mon = d.toLocaleString("en-US", { month: "short" }).toUpperCase();
            const day = d.getDate();
            const lvl = a.level || "SCHOOL";
            const isIntl = lvl === "INTERNATIONAL";
            const isNat = lvl === "NATIONAL";
            const lvlChip = isIntl ? "bg-orange-50 text-orange-600 border-orange-300" : isNat ? "bg-green-50 text-green-600 border-green-300" : "bg-purple-50 text-purple-600 border-purple-300";
            return (
              <div key={showingSample ? i : a.id} className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors group">
                {/* Date box */}
                <div className="w-12 h-[53px] border border-blue-200 rounded overflow-hidden text-center shrink-0"><div className={`h-[21px] text-white text-xs leading-[21px] font-semibold ${day > 20 ? "bg-red-400" : "bg-slate-400"}`}>{mon}</div><div className="text-lg font-extrabold">{day}</div></div>
                {/* Content: 2 lines exactly like Dashboard */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <b className="text-slate-900 text-[15px]">{a.name}</b>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border-2 ${lvlChip}`}>{levelLabels[lvl]}</span>
                    {a.competition && <span className="text-xs text-slate-400">{a.competition}</span>}
                  </div>
                  <div className="text-[13px] text-slate-500 mt-1 flex items-center gap-3">
                    <span>📅 {d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                    {a.description && <span className="text-slate-400 flex items-center gap-1"><span className="text-slate-300">ⓘ</span> {a.description}</span>}
                  </div>
                </div>
                {/* Level badge — compact right icon like Dashboard score */}
                <div className="w-8 text-center shrink-0"><span className="text-lg">{isIntl ? "🌍" : isNat ? "🇨🇳" : "🏫"}</span></div>
                {!showingSample && <button onClick={() => handleDelete(a.id)} className="text-slate-300 hover:text-red-500 transition-colors p-1 opacity-0 group-hover:opacity-100"><Trash2 className="h-4 w-4" /></button>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Browse — like Dashboard Quick Links */}
      <section className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
        <h2 className="p-4 font-bold text-xl text-slate-600">🔍 Browse Competitions</h2>
        <div className="border-t bg-slate-50 p-4 grid grid-cols-5 gap-4">
          {competitions.slice(0, 5).map((c) => (
            <button key={c.name} onClick={() => { selectComp(c); setShowForm(true); }} className="h-[94px] border border-slate-200 rounded-md bg-white flex flex-col items-center justify-center gap-2 font-extrabold text-lg hover:border-blue-300 transition-colors">
              <span className="text-2xl">{compEmoji(c.subject)}</span>{c.name}<span className="text-xs text-slate-400 font-normal">{c.subject}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
