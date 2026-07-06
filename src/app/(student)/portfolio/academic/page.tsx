"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAcademicRecords, createAcademicRecord } from "../actions";
import { cieSubjects, gradeOptions, examTypeOptions } from "@/data/cie-subjects";
import { Edit3, ChevronRight, ChevronLeft, Check } from "lucide-react";

type Entry = { id: string; term: string; subject: string; syllabus: string | null; score: string; examType: string; examDate: Date; notes: string | null };
const allTerms = ["G9上(JEP)","G9下(JEP)","G10上期中(IG)","G10上期末(IG)","G10下期中(IG)","G10下期末(IG)","G11上期中(AS)","G11上期末(AS)","G11下期中(AS)","G11下期末(AS)","G12上期中(A2)","G12上期末(A2)","G12下期中(A2)","G12下期末(A2)"];
const GRADE_MAP: Record<string,number>={"A*":10,"A":9,"B":8,"C":7,"D":6,"E":5,"F":4,"G":3,"U":0};
function gradeToNumber(s:string):number{const t=s.trim();if(GRADE_MAP[t]!==undefined)return GRADE_MAP[t];if(GRADE_MAP[t.replace(/[^A-G*]/g,"")]!==undefined)return GRADE_MAP[t.replace(/[^A-G*]/g,"")]!;const n=parseFloat(t);if(!isNaN(n))return n;const m=t.match(/(\d+)/);return m?parseInt(m[1]):0}

export default function AcademicPage() {
  const router = useRouter();
  const [records, setRecords] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [step, setStep] = useState(0);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [selectedGrade, setSelectedGrade] = useState("G10");
  const [examType, setExamType] = useState("IGCSE");
  const [examDate, setExamDate] = useState("");
  const [gridScores, setGridScores] = useState<Record<string,Record<string,string>>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveSummary, setSaveSummary] = useState<any>(null);

  const grade = gradeOptions.find((g) => g.value === selectedGrade)!;
  const terms = selectedGrade==="G9"?[grade.termUp,grade.termDown].filter(Boolean):[`${grade.termUp}期中`,`${grade.termUp}期末`,grade.termDown?`${grade.termDown}期中`:"",grade.termDown?`${grade.termDown}期末`:""].filter(Boolean);
  useEffect(() => { getAcademicRecords().then((r) => { setRecords(r); setLoading(false); }).catch(() => setLoading(false)); }, []);

  const recordMap: Record<string,Record<string,{score:string;examType:string}>>={};
  const subjectSet=new Set<string>();
  records.forEach((r)=>{subjectSet.add(r.subject);if(!recordMap[r.subject])recordMap[r.subject]={};recordMap[r.subject][r.term]={score:r.score,examType:r.examType}});
  const transcriptSubjects=Array.from(subjectSet).sort();
  const hasData=records.length>0;

  function toggleSubject(sub:string){setSelectedSubjects((p)=>p.includes(sub)?p.filter((s)=>s!==sub):[...p,sub])}
  function setCell(subject:string,term:string,score:string){setGridScores((p)=>{const n={...p};if(!n[subject])n[subject]={};n[subject]={...n[subject],[term]:score};return n})}

  async function handleSave() {
    setSaving(true); const date = examDate?new Date(examDate):new Date();
    const ops = Object.entries(gridScores).flatMap(([subject,termScores])=>Object.entries(termScores).filter(([,s])=>s.trim()).map(([term,score])=>{const sub=cieSubjects.find((s)=>`${s.name} (${s.syllabus})`===subject);return createAcademicRecord({term,subject,syllabus:sub?.syllabus,score,examType,examDate:date})}));
    await Promise.all(ops); const updated=await getAcademicRecords(); setRecords(updated); setSaving(false); setSaved(true);
    const sc=Object.values(gridScores).reduce((sum,t)=>sum+Object.values(t).filter((v)=>v.trim()).length,0);
    setSaveSummary({grade:grade.label,exam:examTypeOptions.find((t)=>t.value===examType)?.label??examType,subjects:selectedSubjects.length,scores:sc}); router.refresh();
  }

  if(loading)return<div className="flex items-center justify-center h-full text-sm text-slate-400">Loading...</div>;

  // ── TRANSCRIPT VIEW ──
  if (hasData && !editing) {
    return (
      <div className="p-4">
        <div className="flex justify-between items-start mb-8">
          <div><div className="text-sm text-slate-500 mt-1">📚 Grade Transcript</div><h1 className="text-[30px] leading-9 font-extrabold text-slate-900">Academic Records</h1><p className="text-sm text-slate-500 mt-1">{records.length} entries across {transcriptSubjects.length} subjects</p></div>
          <button onClick={()=>{setEditing(true);setSaved(false)}} className="mt-4 bg-white border border-slate-200 rounded-md px-4 py-2 shadow-sm font-bold text-sm text-slate-700 flex items-center gap-2"><Edit3 className="h-4 w-4"/>Edit Grades</button>
        </div>

        <section className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden mb-8">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-slate-50 border-b border-slate-200"><th className="text-left p-3 font-semibold text-slate-500 text-xs sticky left-0 bg-slate-50 min-w-[160px]">Subject</th>{allTerms.map((t)=><th key={t} className="text-center p-3 font-semibold text-slate-500 text-[11px] min-w-[60px]">{t.replace(/\(.*\)/,"").trim()}</th>)}</tr></thead>
              <tbody>{transcriptSubjects.map((sub)=>{const te=allTerms.map((term)=>recordMap[sub]?.[term]||null);return<tr key={sub} className="border-b border-slate-100 hover:bg-slate-50"><td className="p-3 font-semibold text-slate-900 sticky left-0 bg-white">{sub}</td>{te.map((entry,i)=>{if(!entry)return<td key={i} className="text-center p-3"><span className="text-slate-200">—</span></td>;const{score,examType:et}=entry;const isPred=et==="PREDICTED"||et==="MOCK";let trend:"up"|"down"|"same"="same",isAnom=false;for(let j=i-1;j>=0;j--){if(te[j]){const c=gradeToNumber(score),p=gradeToNumber(te[j]!.score);if(c>p)trend="up";else if(c<p)trend="down";if(Math.abs(c-p)>=2)isAnom=true;break}}const chip=isAnom?"border-orange-300 bg-orange-50 text-orange-600":trend==="up"?"border-green-300 bg-green-50 text-green-600":trend==="down"?"border-red-300 bg-red-50 text-red-600":"border-blue-300 bg-blue-50 text-blue-600";return<td key={i} className="text-center p-3"><span className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-semibold border-2 ${chip} ${isPred?"italic":""}`}>{score}{trend==="up"&&" ↑"}{trend==="down"&&" ↓"}{isAnom&&" ⚠️"}</span></td>})}</tr>})}</tbody>
            </table>
          </div>
        </section>

        <div className="flex gap-4 text-xs text-slate-500 flex-wrap mb-8">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full border-2 border-green-300 bg-green-50"/>Improved</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full border-2 border-red-300 bg-red-50"/>Declined</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full border-2 border-orange-300 bg-orange-50"/>⚠️ Unusual</span>
          <span className="italic border-2 border-dashed border-slate-200 px-2 rounded-full text-slate-400">Predicted/Mock</span>
        </div>
      </div>
    );
  }

  // ── WIZARD VIEW ──
  const steps = ["Select Subjects","Grade & Exam","Fill Scores"];
  return (
    <div className="p-4 max-w-4xl">
      <div className="flex justify-between items-start mb-8">
        <div><div className="text-sm text-slate-500 mt-1">📚 Grade Entry</div><h1 className="text-[30px] leading-9 font-extrabold text-slate-900">Academic Records</h1></div>
        {hasData&&<button onClick={()=>setEditing(false)} className="text-sm text-slate-500 font-semibold hover:text-blue-600">Back to Transcript</button>}
      </div>

      <div className="flex items-center gap-1 mb-8">{steps.map((s,i)=>(<div key={s} className="flex items-center gap-1"><button onClick={()=>i<=step&&setStep(i)} className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all ${i===step?"bg-blue-600 text-white":i<step?"bg-blue-50 text-blue-600 border border-blue-300":"bg-slate-100 text-slate-400"}`}>{i<step?<Check className="h-4 w-4"/>:<span>{i+1}</span>}{s}</button>{i<steps.length-1&&<div className="w-8 h-px bg-slate-200"/>}</div>))}</div>

      <section className="bg-white border border-slate-200 rounded-md shadow-sm p-6 mb-8 min-h-[300px]">
        {step===0&&(<div className="space-y-4"><p className="text-sm font-bold text-slate-600">Select your CIE subjects</p><div className="flex flex-wrap gap-2">{cieSubjects.map((s)=>{const key=`${s.name} (${s.syllabus})`;const sel=selectedSubjects.includes(key);return<button key={key} onClick={()=>toggleSubject(key)} className={`px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-colors ${sel?"bg-blue-600 text-white border-blue-600":"bg-white text-slate-600 border-slate-200 hover:border-slate-300"}`}>{s.name} ({s.syllabus})</button>})}</div></div>)}
        {step===1&&(<div className="space-y-5"><div className="space-y-2"><label className="text-xs font-bold text-slate-700">Grade</label><div className="flex flex-wrap gap-2">{gradeOptions.map((g)=><button key={g.value} onClick={()=>setSelectedGrade(g.value)} className={`px-4 py-1.5 rounded-full text-xs font-semibold border-2 transition-colors ${selectedGrade===g.value?"bg-blue-600 text-white border-blue-600":"bg-white text-slate-600 border-slate-200 hover:border-slate-300"}`}>{g.label}</button>)}</div></div><div className="space-y-2"><label className="text-xs font-bold text-slate-700">Exam Type</label><select className="w-48 h-9 rounded-md border border-slate-300 px-3 text-sm bg-white" value={examType} onChange={(e)=>setExamType(e.target.value)}>{examTypeOptions.map((t)=><option key={t.value} value={t.value}>{t.label}</option>)}</select></div><div className="space-y-1.5"><label className="text-xs font-bold text-slate-700">Exam Date</label><input className="w-64 h-9 rounded-md border border-slate-300 px-3 text-sm" value={examDate} onChange={(e)=>setExamDate(e.target.value)} type="date"/></div></div>)}
        {step===2&&selectedSubjects.length>0&&(<div className="space-y-5"><div className="flex items-center gap-4 text-sm"><span className="font-semibold text-slate-600">Grade: <span className="text-blue-600">{grade.label}</span></span><span className="font-semibold text-slate-600">Exam: <span className="text-blue-600">{examTypeOptions.find((t)=>t.value===examType)?.label}</span></span></div><div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-slate-200"><th className="text-left p-2 text-xs font-semibold text-slate-500"></th>{selectedSubjects.map((sub)=><th key={sub} className="text-center p-2 text-xs font-semibold text-slate-700">{sub.split("(")[0].trim()}</th>)}</tr></thead><tbody>{terms.map((term)=><tr key={term} className="border-b border-slate-100"><td className="p-2 text-xs font-semibold text-slate-500">{term.replace(/\(.*\)/,"").trim()}</td>{selectedSubjects.map((sub)=><td key={`${sub}-${term}`} className="p-1.5 text-center"><input className="w-16 h-8 text-center rounded-md border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" value={gridScores[sub]?.[term]??""} onChange={(e)=>setCell(sub,term,e.target.value)} placeholder="A*"/></td>)}</tr>)}</tbody></table></div>{!saved&&<button onClick={handleSave} disabled={saving} className="bg-blue-600 text-white rounded-md px-5 py-2 text-sm font-bold shadow-sm disabled:opacity-40">{saving?"Saving...":`Save ${grade.label} Grades`}</button>}{saved&&saveSummary&&<div className="bg-green-50 border-2 border-green-300 rounded-md p-4"><p className="font-extrabold text-green-600">✓ Saved — {saveSummary.grade} {saveSummary.exam}</p><p className="text-green-600 text-xs mt-1">{saveSummary.subjects} subjects · {saveSummary.scores} scores</p></div>}</div>)}
      </section>

      <div className="flex justify-between">
        <button onClick={()=>setStep((s)=>s-1)} disabled={step===0} className="flex items-center gap-1 text-sm text-slate-400 font-semibold hover:text-slate-600 disabled:opacity-0"><ChevronLeft className="h-4 w-4"/>Back</button>
        {step<2&&<button onClick={()=>setStep((s)=>s+1)} className="flex items-center gap-1 bg-blue-600 text-white rounded-md px-4 py-2 text-sm font-bold shadow-sm">Next<ChevronRight className="h-4 w-4"/></button>}
      </div>
    </div>
  );
}
