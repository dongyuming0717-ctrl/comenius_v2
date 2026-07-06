"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronRight, ChevronLeft, X, Plus, Search, Edit3, MapPin, Target, GraduationCap, Users, Globe } from "lucide-react";
import { getProfile, upsertProfile } from "../actions";
import { classGroups, getClassGroup } from "@/data/class-groups";
import { majorCategories, allMajors } from "@/data/majors";
import { getUniversitiesByCountry, countrySchoolLimits } from "@/data/universities";

const countryOptions = ["US", "UK", "HK", "SG", "CA", "AU", "OTHER"] as const;
const countryLabels: Record<string, string> = { US: "United States", UK: "United Kingdom", HK: "Hong Kong", SG: "Singapore", CA: "Canada", AU: "Australia", OTHER: "Other" };

type FormData = {
  chineseName: string; englishName: string; classGroup: string;
  homeroomTeacher: string; collegeCounselor: string;
  targetCountries: string[]; targetMajors: string[]; targetSchoolsByCountry: Record<string, string[]>;
};

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<FormData>({ chineseName: "", englishName: "", classGroup: "", homeroomTeacher: "", collegeCounselor: "", targetCountries: [], targetMajors: [], targetSchoolsByCountry: {} });

  // Wizard state (only used in editing mode for new profiles)
  const [step, setStep] = useState(0);
  const [schoolSearches, setSchoolSearches] = useState<Record<string, string>>({});
  const [majorSearch, setMajorSearch] = useState("");

  useEffect(() => {
    getProfile().then((p) => {
      if (p) {
        setForm({
          chineseName: p.chineseName ?? "", englishName: p.englishName ?? "", classGroup: p.classGroup ?? "",
          homeroomTeacher: p.homeroomTeacher ?? "", collegeCounselor: p.collegeCounselor ?? "",
          targetCountries: Array.isArray(p.targetCountries) ? p.targetCountries as string[] : [],
          targetMajors: Array.isArray(p.targetMajors) ? p.targetMajors as string[] : [],
          targetSchoolsByCountry: (p.targetSchoolsByCountry && typeof p.targetSchoolsByCountry === "object") ? p.targetSchoolsByCountry as Record<string, string[]> : {},
        });
        if (p.chineseName || p.classGroup) { setSaved(true); setStep(3); }
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  function set<K extends keyof FormData>(k: K, v: FormData[K]) { setForm((f) => ({ ...f, [k]: v })); }
  function handleClassChange(v: string) { const cg = getClassGroup(v); set("classGroup", v); set("homeroomTeacher", cg?.homeroomTeacher ?? ""); set("collegeCounselor", cg?.collegeCounselor ?? ""); }
  function toggleCountry(c: string) { const cur = form.targetCountries; const next = cur.includes(c) ? cur.filter((x) => x !== c) : [...cur, c]; set("targetCountries", next); const s = { ...form.targetSchoolsByCountry }; Object.keys(s).forEach((k) => { if (!next.includes(k)) delete s[k]; }); set("targetSchoolsByCountry", s); }
  function addMajor(m: string) { if (!form.targetMajors.includes(m)) set("targetMajors", [...form.targetMajors, m]); setMajorSearch(""); }
  function removeMajor(m: string) { set("targetMajors", form.targetMajors.filter((x) => x !== m)); }
  function addSchool(country: string, school: string) { const s = { ...form.targetSchoolsByCountry }; if (!s[country]) s[country] = []; if (!s[country].includes(school)) s[country] = [...s[country], school]; set("targetSchoolsByCountry", s); setSchoolSearches((x) => ({ ...x, [country]: "" })); }
  function removeSchool(country: string, school: string) { const s = { ...form.targetSchoolsByCountry }; s[country] = s[country].filter((x) => x !== school); if (s[country].length === 0) delete s[country]; set("targetSchoolsByCountry", s); }
  async function handleSave() { setSaving(true); await upsertProfile(form); setSaving(false); setSaved(true); setEditing(false); router.refresh(); }

  const filteredMajors = majorSearch ? allMajors.filter((m) => m.toLowerCase().includes(majorSearch.toLowerCase())).slice(0, 12) : [];
  const displayName = [form.englishName, form.chineseName].filter(Boolean).join(" · ") || "Unnamed Student";
  const totalSchools = Object.values(form.targetSchoolsByCountry).reduce((s, arr) => s + arr.length, 0);

  if (loading) return <div className="flex items-center justify-center h-full text-[14px] text-[#8a98aa]">Loading...</div>;

  /* ══════════════════ PROFILE DISPLAY VIEW ══════════════════ */
  if (saved && !editing) {
    return (
      <div className="max-w-4xl mx-auto space-y-5 p-5">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-[30px] font-extrabold text-[#111827]" >Profile</h1>
            <p className="text-sm text-[#8a98aa] mt-1">Your student profile — powering your CV and recommendations.</p>
          </div>
          <button onClick={() => { setEditing(true); setStep(3); }} className="flex items-center gap-1.5 px-3 py-1.5 text-[13px] text-[#42526b] bg-white border border-[#e1e6ed] rounded-[6px] hover:border-[#176de7] hover:text-[#176de7] transition-all">
            <Edit3 className="h-3.5 w-3.5" /> Edit
          </button>
        </div>

        {/* Name Card */}
        <div className="bg-white rounded-[5px] border border-[#e1e6ed] overflow-hidden">
          <div className="h-20 bg-[#176de7] flex items-end px-6 pb-4">
            <h2 className="text-white text-xl font-bold" >{displayName}</h2>
          </div>
          <div className="p-5 grid grid-cols-3 gap-4">
            <InfoCard icon={GraduationCap} label="Class" value={form.classGroup || "—"} />
            <InfoCard icon={Users} label="Homeroom" value={form.homeroomTeacher || "—"} />
            <InfoCard icon={Users} label="Counselor" value={form.collegeCounselor || "—"} />
          </div>
        </div>

        {/* Targets */}
        <div className="grid grid-cols-2 gap-5">
          {/* Target Countries */}
          <div className="bg-white rounded-[5px] border border-[#e1e6ed] p-5">
            <h3 className="text-sm font-semibold text-[#111827] flex items-center gap-2 mb-3"><Globe className="h-4 w-4 text-[#176de7]" /> Target Countries</h3>
            <div className="flex flex-wrap gap-1.5">
              {form.targetCountries.length > 0 ? form.targetCountries.map((c) => (
                <span key={c} className="px-3 py-1.5 rounded-[10px] text-[12px] font-bold bg-[#eaf4ff] text-[#176de7] border border-[#9bc5ff]">{countryLabels[c]}</span>
              )) : <span className="text-[13px] text-[#8a98aa] italic">No countries selected</span>}
            </div>
          </div>

          {/* Target Majors */}
          <div className="bg-white rounded-[5px] border border-[#e1e6ed] p-5">
            <h3 className="text-sm font-semibold text-[#111827] flex items-center gap-2 mb-3"><Target className="h-4 w-4 text-[#176de7]" /> Target Majors</h3>
            <div className="flex flex-wrap gap-1.5">
              {form.targetMajors.length > 0 ? form.targetMajors.map((m) => (
                <span key={m} className="px-3 py-1.5 rounded-[10px] text-[12px] font-bold bg-[#eaf4ff] text-[#176de7] border border-[#9bc5ff]">{m}</span>
              )) : <span className="text-[13px] text-[#8a98aa] italic">No majors selected</span>}
            </div>
          </div>
        </div>

        {/* Target Schools */}
        <div className="bg-white rounded-[5px] border border-[#e1e6ed] p-5">
          <h3 className="text-sm font-semibold text-[#111827] flex items-center gap-2 mb-4"><MapPin className="h-4 w-4 text-[#176de7]" /> Target Schools · <span className="text-[#909898] font-normal">{totalSchools} total</span></h3>
          {Object.keys(form.targetSchoolsByCountry).length > 0 ? (
            <div className="space-y-4">
              {Object.entries(form.targetSchoolsByCountry).map(([country, schools]) => (
                <div key={country}>
                  <p className="text-[12px] font-semibold text-[#42526b] uppercase tracking-wide mb-2">{countryLabels[country] || country}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {schools.map((s) => (
                      <span key={s} className="px-3 py-1.5 rounded-[10px] text-[12px] bg-[#f8fafc] text-[#111827] border border-[#e1e6ed]">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[13px] text-[#8a98aa] italic">No target schools selected yet.</p>
          )}
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-4 gap-3">
          <StatBox value={String(form.targetCountries.length)} label="Countries" />
          <StatBox value={String(form.targetMajors.length)} label="Majors" />
          <StatBox value={String(totalSchools)} label="Schools" />
          <StatBox value={form.classGroup || "—"} label="Class" />
        </div>
      </div>
    );
  }

  /* ══════════════════ EDIT WIZARD VIEW ══════════════════ */
  const steps = ["Personal", "Class & Teachers", "Targets", "Review"];

  return (
    <div className="max-w-2xl mx-auto space-y-5 p-5">
      <div>
        <h1 className="text-[30px] font-extrabold text-[#111827]" >Profile</h1>
        <p className="text-sm text-[#8a98aa] mt-1">{editing ? "Edit your profile." : "Complete your profile step by step."}</p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center gap-1">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-1">
            <button onClick={() => i <= step && setStep(i)} className={`flex items-center gap-2 px-3 py-1.5 rounded-[6px] text-[12px] font-bold transition-all ${
              i === step ? "bg-[#176de7] text-white" : i < step ? "bg-[#eaf4ff] text-[#176de7]" : "bg-[#f1f5f9] text-[#8a98aa]"
            }`}>
              {i < step ? <Check className="h-3 w-3" /> : <span className="text-[11px]">{i + 1}</span>} {s}
            </button>
            {i < steps.length - 1 && <div className="w-4 h-px bg-[#e2e8f0]" />}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[5px] border border-[#e1e6ed] p-5 min-h-[320px]">
        {step === 0 && (
          <div className="space-y-4">
            <InputField label="Chinese Name" value={form.chineseName} onChange={(v) => set("chineseName", v)} placeholder="e.g. 张凯琳" />
            <InputField label="English Name" value={form.englishName} onChange={(v) => set("englishName", v)} placeholder="e.g. Cathy Zhang" />
          </div>
        )}
        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-1.5"><label className="text-[12px] font-bold text-[#111827]">Class</label>
              <select className="w-full h-[36px] rounded-[5px] border border-[#e1e6ed] px-3 text-[13px] bg-white focus:outline-none focus:ring-2 focus:ring-[#176de7]/20 focus:border-[#176de7]" value={form.classGroup} onChange={(e) => handleClassChange(e.target.value)}>
                <option value="">Select your class...</option>
                {classGroups.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select></div>
            <InputField label="Homeroom Teacher" value={form.homeroomTeacher} onChange={(v) => set("homeroomTeacher", v)} placeholder="Auto-filled from class selection" />
            <InputField label="College Counselor" value={form.collegeCounselor} onChange={(v) => set("collegeCounselor", v)} placeholder="Auto-filled from class selection" />
          </div>
        )}
        {step === 2 && <TargetsForm form={form} set={set} toggleCountry={toggleCountry} addMajor={addMajor} removeMajor={removeMajor} addSchool={addSchool} removeSchool={removeSchool} majorSearch={majorSearch} setMajorSearch={setMajorSearch} filteredMajors={filteredMajors} schoolSearches={schoolSearches} setSchoolSearches={setSchoolSearches} />}
        {step === 3 && (
          <div className="space-y-4">
            <p className="text-sm text-[#42526b]">Review your profile before saving.</p>
            <InputField label="Chinese Name" value={form.chineseName} onChange={(v) => set("chineseName", v)} />
            <InputField label="English Name" value={form.englishName} onChange={(v) => set("englishName", v)} />
            <div className="space-y-1.5"><label className="text-[12px] font-bold text-[#111827]">Class</label>
              <select className="w-full h-[36px] rounded-[5px] border border-[#e1e6ed] px-3 text-[13px] bg-white focus:outline-none focus:ring-2 focus:ring-[#176de7]/20 focus:border-[#176de7]" value={form.classGroup} onChange={(e) => handleClassChange(e.target.value)}>
                <option value="">Select...</option>
                {classGroups.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select></div>
            <InputField label="Homeroom Teacher" value={form.homeroomTeacher} onChange={(v) => set("homeroomTeacher", v)} />
            <InputField label="College Counselor" value={form.collegeCounselor} onChange={(v) => set("collegeCounselor", v)} />
            <div className="py-3 border-t border-[#eef2f6]">
              <p className="text-[12px] text-[#42526b]">Target Countries: <strong>{form.targetCountries.map((c) => countryLabels[c]).join(", ") || "—"}</strong></p>
              <p className="text-[12px] text-[#42526b] mt-1">Target Majors: <strong>{form.targetMajors.join(", ") || "—"}</strong></p>
              <p className="text-[12px] text-[#42526b] mt-1">Target Schools: <strong>{totalSchools} selected</strong></p>
            </div>
            <button onClick={handleSave} disabled={saving} className="w-full py-2.5 bg-[#176de7] text-white rounded-[6px] text-[13px] font-semibold hover:bg-[#145dc4] transition-colors disabled:opacity-50">{saving ? "Saving..." : "Save Profile"}</button>
          </div>
        )}
      </div>

      <div className="flex justify-between">
        <button onClick={() => setStep((s) => s - 1)} disabled={step === 0} className="flex items-center gap-1 px-3 py-1.5 text-[13px] text-[#8a98aa] hover:text-[#344258] disabled:opacity-0 transition-colors rounded-[6px]"><ChevronLeft className="h-4 w-4" /> Back</button>
        {step < 3 && <button onClick={() => setStep((s) => s + 1)} className="flex items-center gap-1 px-4 py-2 bg-[#176de7] text-white rounded-[6px] text-[13px] font-bold hover:bg-[#145dc4] transition-colors">Next <ChevronRight className="h-4 w-4" /></button>}
      </div>
    </div>
  );
}

/* ═══ Shared Components ═══ */
function InputField({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return <div className="space-y-1.5"><label className="text-[12px] font-bold text-[#111827]">{label}</label><input className="w-full h-[36px] rounded-[5px] border border-[#e1e6ed] px-3 text-[13px] text-[#111827] placeholder:text-[#8a98aa] focus:outline-none focus:ring-2 focus:ring-[#176de7]/20 focus:border-[#176de7] transition-all" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} /></div>;
}

function InfoCard({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return <div className="flex items-center gap-3 p-3 rounded-[6px] bg-[#f8fafc]"><div className="w-8 h-8 rounded-[6px] bg-[#eaf4ff] flex items-center justify-center"><Icon className="h-4 w-4 text-[#176de7]" /></div><div><p className="text-[10px] text-[#8a98aa] uppercase tracking-wide">{label}</p><p className="text-[13px] font-semibold text-[#111827]">{value}</p></div></div>;
}

function StatBox({ value, label }: { value: string; label: string }) {
  return <div className="bg-white rounded-[5px] border border-[#e1e6ed] px-4 py-3 text-center"><p className="text-[20px] font-extrabold text-[#176de7]">{value}</p><p className="text-[11px] text-[#8a98aa] mt-0.5">{label}</p></div>;
}

function TargetsForm({ form, set, toggleCountry, addMajor, removeMajor, addSchool, removeSchool, majorSearch, setMajorSearch, filteredMajors, schoolSearches, setSchoolSearches }: any) {
  return <div className="space-y-5">
    <div className="space-y-2"><label className="text-[12px] font-bold text-[#111827]">Target Countries</label><div className="flex flex-wrap gap-2">{countryOptions.map((c: string) => { const active = form.targetCountries.includes(c); return <button key={c} onClick={() => toggleCountry(c)} className={`px-3 py-1.5 rounded-[10px] text-[12px] font-bold border transition-all ${active ? "bg-[#176de7] text-white border-[#176de7]" : "bg-white text-[#42526b] border-[#e1e6ed] hover:border-[#94a3b8]"}`}>{countryLabels[c]} {active && <X className="h-3 w-3 inline ml-1" />}</button>; })}</div></div>
    <div className="space-y-2"><label className="text-[12px] font-bold text-[#111827]">Target Majors</label>
      <div className="flex flex-wrap gap-1.5 mb-2">{form.targetMajors.map((m: string) => <span key={m} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[10px] text-[12px] bg-[#eaf4ff] text-[#176de7] border border-[#9bc5ff]"><button onClick={() => removeMajor(m)}><X className="h-3 w-3 text-[#176de7]/60 hover:text-[#176de7]" /></button> {m}</span>)}</div>
      <div className="relative"><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8a98aa]" /><input className="w-full h-[36px] pl-9 pr-3 rounded-[5px] border border-[#e1e6ed] text-[13px] focus:outline-none focus:ring-2 focus:ring-[#176de7]/20 focus:border-[#176de7]" value={majorSearch} onChange={(e: any) => setMajorSearch(e.target.value)} placeholder="Search or add a major..." /></div>
        {majorSearch && filteredMajors.length > 0 && <div className="absolute z-10 w-full bg-white border border-[#e1e6ed] rounded-[6px] max-h-44 overflow-y-auto mt-1 shadow-lg">{filteredMajors.map((m: string) => <button key={m} className="w-full text-left px-3 py-1.5 text-[13px] hover:bg-[#f8fafc]" onClick={() => addMajor(m)}>{m}</button>)}</div>}
        {!majorSearch && <details className="mt-2"><summary className="text-[12px] text-[#8a98aa] cursor-pointer hover:text-[#176de7]">Browse by category</summary><div className="mt-2 space-y-2 max-h-56 overflow-y-auto border border-[#e1e6ed] rounded-[6px] p-2">{majorCategories.map((g: any) => <div key={g.group}><p className="text-[11px] font-bold text-[#8a98aa] mb-1">{g.group}</p><div className="flex flex-wrap gap-1">{g.options.map((m: string) => { const sel = form.targetMajors.includes(m); return <button key={m} className={`text-[11px] px-2 py-0.5 rounded-[10px] ${sel ? "bg-[#176de7] text-white" : "bg-[#f1f5f9] text-[#42526b] hover:bg-[#e2e8f0]"}`} onClick={() => sel ? removeMajor(m) : addMajor(m)}>{m}</button>; })}</div></div>)}</div></details>}
      </div></div>
    {form.targetCountries.length > 0 && <div className="space-y-2"><label className="text-[12px] font-bold text-[#111827]">Target Schools</label><div className="space-y-2">{form.targetCountries.map((country: string) => { const schools = form.targetSchoolsByCountry[country] || []; const max = countrySchoolLimits[country] || 99; const uniList = getUniversitiesByCountry(country); const search = schoolSearches[country] || ""; const filtered = search ? uniList.filter((u: string) => u.toLowerCase().includes(search.toLowerCase())).slice(0, 10) : []; return <div key={country} className="border border-[#e1e6ed] rounded-[6px] p-3 bg-[#f8fafc]"><div className="flex items-center justify-between mb-2"><span className="text-[13px] font-semibold text-[#111827]">{countryLabels[country]}{max < 99 && <span className="text-[12px] text-[#8a98aa] font-normal ml-1">(max {max})</span>}</span><span className="text-[11px] text-[#8a98aa]">{schools.length}{max < 99 ? `/${max}` : ""} selected</span></div><div className="flex flex-wrap gap-1 mb-2">{schools.map((s: string) => <span key={s} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[10px] text-[12px] bg-white text-[#111827] border border-[#e1e6ed]">{s} <button onClick={() => removeSchool(country, s)}><X className="h-3 w-3 text-[#8a98aa] hover:text-red-500" /></button></span>)}</div>{schools.length < max && <div className="relative"><input className="w-full h-8 rounded-[5px] border border-[#e1e6ed] px-3 text-[12px] focus:outline-none focus:ring-2 focus:ring-[#176de7]/20 focus:border-[#176de7]" value={search} onChange={(e: any) => setSchoolSearches((x: any) => ({ ...x, [country]: e.target.value }))} placeholder={`Search ${country}...`} />{search && filtered.length > 0 && <div className="absolute z-10 w-full bg-white border border-[#e1e6ed] rounded-[6px] max-h-36 overflow-y-auto mt-1 shadow-lg">{filtered.map((s: string) => <button key={s} className="w-full text-left px-3 py-1.5 text-[12px] hover:bg-[#f8fafc] flex items-center gap-1" onClick={() => addSchool(country, s)}><Plus className="h-3 w-3" />{s}</button>)}</div>}</div>}</div>; })}</div></div>}
  </div>;
}
