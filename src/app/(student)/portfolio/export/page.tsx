"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { FileDown, Share2, Copy, Link2 as LinkIcon, Check, Loader2, AlertTriangle, FileText } from "lucide-react";
import { getActivities, getAwards, getProfile, getAcademicRecords, getStandardizedTests, getTalents } from "../actions";
import { toast } from "sonner";

/* ═══ CV Sub-Components (inline styles for PDF/Word export) ═══ */
const CV = {
  page: { padding: "48px 56px", fontFamily: "Georgia, 'Times New Roman', serif", fontSize: "11pt", lineHeight: 1.55, color: "#1a1a1a" },
  h1: { fontSize: "20pt", fontWeight: "bold", textAlign: "center" as const, letterSpacing: "1.5pt", textTransform: "uppercase" as const, margin: "0 0 6px 0", color: "#111" },
  contact: { fontSize: "9.5pt", color: "#444", margin: 0, textAlign: "center" as const },
  section: { marginBottom: "16px" },
  h2: { fontSize: "10.5pt", fontWeight: "bold", color: "#111", borderBottom: "1.2pt solid #333", paddingBottom: "3pt", margin: "0 0 8px 0", textTransform: "uppercase" as const, letterSpacing: "0.8pt" },
  itemTitle: { fontWeight: "bold", fontSize: "11pt", color: "#1a1a1a" },
  itemSub: { fontSize: "9pt", color: "#555", margin: "1px 0 0 0", fontStyle: "italic" as const },
  itemDesc: { fontSize: "10pt", color: "#444", margin: "3px 0 0 0", lineHeight: 1.45 },
  bullet: { fontSize: "10pt", color: "#444", margin: "2px 0 2px 14px" },
};

const WORD_STYLES = `
<style>
  @page { size: A4; margin: 18mm 20mm 18mm 22mm; }
  body { font-family: Georgia, 'Times New Roman', serif; font-size: 11pt; line-height: 1.55; color: #1a1a1a; }
  h1 { font-size: 20pt; font-weight: bold; text-align: center; letter-spacing: 1.5pt; text-transform: uppercase; margin-bottom: 6px; color: #111; }
  h2 { font-size: 10.5pt; font-weight: bold; color: #111; border-bottom: 1.2pt solid #333; padding-bottom: 3pt; margin: 16px 0 8px 0; text-transform: uppercase; letter-spacing: 0.8pt; }
  p { margin: 0; }
</style>
`;

export default function ExportPage() {
  const [shareUrl, setShareUrl] = useState("");
  const [creating, setCreating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [caText, setCaText] = useState("");
  const [loadingCa, setLoadingCa] = useState(false);
  const [exporting, setExporting] = useState<string | null>(null);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getProfile(), getActivities(), getAwards(), getAcademicRecords(), getStandardizedTests(), getTalents()])
      .then(([profile, activities, awards, academics, tests, talents]) => setData({ profile, activities, awards, academics, tests, talents }))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  /* ─── Common App Generator ─── */
  const generateCommonAppText = async () => {
    setLoadingCa(true);
    const [activities, awards] = await Promise.all([getActivities(), getAwards()]);
    let text = "=== Common App Activities ===\n\n";
    activities.forEach((a: any, i: number) => { text += `${i + 1}. ${a.name}\n   Role: ${a.role || "—"} | Org: ${a.organization || "—"}\n   ${a.description || ""}\n   ${a.hoursPerWeek || 0}h/wk × ${a.weeksPerYear || 0}wks/yr\n\n`; });
    text += "=== Common App Honors ===\n\n";
    awards.forEach((a: any, i: number) => { text += `${i + 1}. ${a.name}\n   Level: ${a.level} | ${a.date ? new Date(a.date).toLocaleDateString("zh-CN") : ""}\n\n`; });
    setCaText(text); setLoadingCa(false);
  };

  /* ─── Share Link ─── */
  const createShareLink = async () => {
    setCreating(true);
    try {
      const token = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
      await fetch("/api/notify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "create_share", token }) });
      setShareUrl(`${window.location.origin}/portfolio/share/${token}`);
    } catch {
      const token = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
      setShareUrl(`${window.location.origin}/portfolio/share/${token}`);
    }
    setCreating(false);
  };

  /* ─── Export Functions ─── */
  function exportPDF() {
    setExporting("pdf");
    const container = document.getElementById("portfolio-preview");
    if (!container) { setExporting(null); toast.error("Preview not ready."); return; }
    import("html2pdf.js").then(({ default: h2p }) => {
      h2p().set({ margin: [8, 8, 8, 10], filename: "cv.pdf", image: { type: "jpeg", quality: 1 }, html2canvas: { scale: 3, useCORS: true, letterRendering: true }, jsPDF: { unit: "mm", format: "a4", orientation: "portrait" } } as any).from(container).save();
      setExporting(null);
    }).catch(() => { setExporting(null); toast.error("PDF failed."); });
  }

  function exportWord() {
    setExporting("word");
    const c = document.getElementById("portfolio-preview")?.cloneNode(true) as HTMLElement;
    if (!c) { setExporting(null); toast.error("Preview not ready."); return; }
    const blob = new Blob([`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8">${WORD_STYLES}</head><body>${c.outerHTML}</body></html>`], { type: "application/msword" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "cv.doc"; a.click();
    setExporting(null);
  }

  /* ─── Derived values ─── */
  const p = data?.profile;
  const displayName = p ? [p.englishName, p.chineseName].filter(Boolean).join(" · ") || "Student Name" : "Student Name";
  const hasData = data && (p || data.activities?.length || data.awards?.length || data.tests?.length || data.talents?.length);

  return (
    <div className="p-5 max-w-3xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl font-bold text-[#176de7]">Export Center</h1>
        <p className="text-sm text-[#909898] mt-1">Professional CV export from your portfolio data.</p>
      </div>

      {/* CV Preview */}
      <div className="bg-white rounded-[5px] border border-[#e5e7eb] p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-[#111827]">CV Preview</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={exportPDF} disabled={!!exporting || loading}><FileDown className="h-3.5 w-3.5 mr-1" />{exporting === "pdf" ? "..." : "PDF"}</Button>
            <Button variant="outline" size="sm" onClick={exportWord} disabled={!!exporting || loading}><FileDown className="h-3.5 w-3.5 mr-1" />{exporting === "word" ? "..." : "Word"}</Button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="h-5 w-5 animate-spin text-[#909898]" /></div>
        ) : !hasData ? (
          <div className="flex items-center gap-2 p-4 bg-[#fff7ec] rounded-[6px] text-[#f97316] text-sm"><AlertTriangle className="h-4 w-4 shrink-0" />No portfolio data yet. Add your profile, activities, awards, and test scores first.</div>
        ) : (
          <div id="portfolio-preview" className="border border-[#e5e7eb] rounded-[6px] bg-white max-h-[650px] overflow-y-auto" style={CV.page}>
            {/* ═══ HEADER ═══ */}
            <h1 style={CV.h1}>{displayName}</h1>
            <p style={CV.contact}>
              {[p?.classGroup ? `Class of ${p.classGroup}` : null, p?.collegeCounselor ? `Counselor: ${p.collegeCounselor}` : null]
                .filter(Boolean).join("  |  ") || "High School Student"}
            </p>
            {p?.targetMajors?.length > 0 && (
              <p style={{ ...CV.contact, marginTop: "4px", fontStyle: "italic" }}>
                Intended Major: {(p.targetMajors as string[]).join(", ")}
              </p>
            )}

            {/* ═══ EDUCATION ═══ */}
            <div style={CV.section}>
              <h2 style={CV.h2}>Education</h2>
              <div>
                <span style={CV.itemTitle}>{p?.classGroup ? `Class of ${p.classGroup}` : "High School Diploma"}</span>
                {p?.homeroomTeacher && <span style={{ fontSize: "9pt", color: "#555" }}> · Homeroom: {p.homeroomTeacher}</span>}
              </div>
              <p style={CV.itemSub}>
                {p?.targetCountries?.length ? `Target Countries: ${(p.targetCountries as string[]).join(", ")}` : "International applicant"}
              </p>
              {data.academics?.length > 0 && (
                <div style={{ marginTop: "6px" }}>
                  {(data.academics as any[]).slice(0, 5).map((r: any) => (
                    <p key={r.id} style={CV.bullet}>• {r.subject}: {r.score} ({r.examType || r.syllabus || "—"})</p>
                  ))}
                </div>
              )}
            </div>

            {/* ═══ STANDARDIZED TESTS ═══ */}
            {data.tests?.length > 0 && (
              <div style={CV.section}>
                <h2 style={CV.h2}>Standardized Tests</h2>
                {(data.tests as any[]).map((t: any) => (
                  <div key={t.id} style={{ marginBottom: "6px" }}>
                    <span style={CV.itemTitle}>{t.examName}: <span style={{ color: "#176de7" }}>{t.score}</span></span>
                    <span style={{ fontSize: "9pt", color: "#888", marginLeft: "10px" }}>
                      {new Date(t.examDate).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                    </span>
                    {t.subScores && (
                      <p style={{ ...CV.itemSub, fontStyle: "normal" }}>
                        {Object.entries(t.subScores as Record<string, number>).map(([k, v]) => `${k}: ${v}`).join("  |  ")}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* ═══ ACTIVITIES & LEADERSHIP ═══ */}
            {data.activities?.length > 0 && (
              <div style={CV.section}>
                <h2 style={CV.h2}>Activities & Leadership</h2>
                {(data.activities as any[]).slice(0, 8).map((a: any) => (
                  <div key={a.id} style={{ marginBottom: "8px" }}>
                    <span style={CV.itemTitle}>{a.name}</span>
                    <p style={CV.itemSub}>
                      {[a.role, a.organization, a.hoursPerWeek ? `${a.hoursPerWeek}h/wk × ${a.weeksPerYear || 0}wks/yr` : null].filter(Boolean).join(" | ")}
                      {a.ongoing ? " · Ongoing" : ""}{a.volunteerHours ? ` · ${a.volunteerHours} volunteer hrs` : ""}
                    </p>
                    {a.description && <p style={CV.itemDesc}>{a.description}</p>}
                  </div>
                ))}
              </div>
            )}

            {/* ═══ TALENTS & SKILLS ═══ */}
            {data.talents?.length > 0 && (
              <div style={CV.section}>
                <h2 style={CV.h2}>Talents & Skills</h2>
                {(data.talents as any[]).map((t: any) => (
                  <div key={t.id} style={{ marginBottom: "6px" }}>
                    <span style={CV.itemTitle}>{t.name}</span>
                    <span style={{ fontSize: "9pt", color: "#888", marginLeft: "8px" }}>{t.level} · {t.category}</span>
                    {t.description && <p style={CV.itemDesc}>{t.description}</p>}
                  </div>
                ))}
              </div>
            )}

            {/* ═══ AWARDS & HONORS ═══ */}
            {data.awards?.length > 0 && (
              <div style={CV.section}>
                <h2 style={CV.h2}>Awards & Honors</h2>
                {(data.awards as any[]).map((a: any) => (
                  <div key={a.id} style={{ marginBottom: "5px" }}>
                    <span style={CV.itemTitle}>{a.name}</span>
                    <p style={CV.itemSub}>
                      {[a.level, a.competition, a.date ? new Date(a.date).toLocaleDateString("en-US", { year: "numeric", month: "long" }) : null].filter(Boolean).join(" | ")}
                    </p>
                    {a.description && <p style={CV.itemDesc}>{a.description}</p>}
                  </div>
                ))}
              </div>
            )}

            {/* ═══ ADDITIONAL ═══ */}
            <div style={{ marginTop: "12px", borderTop: "0.5pt solid #ccc", paddingTop: "8px", fontSize: "9pt", color: "#666" }}>
              <strong>Languages:</strong> English (Fluent) · Chinese (Native) &nbsp;&nbsp;|&nbsp;&nbsp;
              <strong>Status:</strong> International student applying for undergraduate admission
            </div>

            {p?.targetSchoolsByCountry && Object.keys(p.targetSchoolsByCountry as object).length > 0 && (
              <div style={{ fontSize: "9pt", color: "#666", marginTop: "4px" }}>
                <strong>Target Schools:</strong>{" "}
                {Object.entries(p.targetSchoolsByCountry as Record<string, string[]>).map(([country, schools]) => `${country}: ${schools.join(", ")}`).join("  ·  ")}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Common App */}
      <div className="bg-white rounded-[5px] border border-[#e5e7eb] p-5">
        <h2 className="text-sm font-semibold text-[#111827] mb-3">🇺🇸 Common App Activities & Honors</h2>
        {!caText ? (
          <Button onClick={generateCommonAppText} disabled={loadingCa} className="bg-[#176de7]">{loadingCa ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Loading</> : <><FileDown className="h-4 w-4 mr-2" /> Generate</>}</Button>
        ) : (
          <>
            <Textarea value={caText} readOnly rows={12} className="font-mono text-[12px] mb-3" />
            <Button onClick={() => { navigator.clipboard.writeText(caText); setCopied(true); setTimeout(() => setCopied(false), 2000); }} variant="outline" size="sm">
              {copied ? <Check className="h-3.5 w-3.5 mr-1" /> : <Copy className="h-3.5 w-3.5 mr-1" />}{copied ? "Copied!" : "Copy"}
            </Button>
          </>
        )}
      </div>

      {/* UCAS */}
      <div className="bg-white rounded-[5px] border border-[#e5e7eb] p-5">
        <h2 className="text-sm font-semibold text-[#111827] mb-3">🇬🇧 UCAS Personal Statement</h2>
        <div className="grid gap-2 mb-3">
          {["Why this course/subject?", "How have your studies prepared you?", "What else have you done outside education?"].map((q, i) => (
            <div key={i} className="p-3 bg-[#F4F3F3] rounded-[6px]"><p className="text-sm font-bold text-[#176de7]">Q{i + 1}: {q}</p></div>
          ))}
        </div>
        <Link href="/portfolio/ps-materials" className="flex items-center gap-2 px-4 py-2 bg-[#176de7] text-white rounded-[6px] text-[12px] font-bold hover:bg-[#145dc4] w-fit">
          <FileText className="h-3.5 w-3.5" /> Open PS Materials Collector
        </Link>
      </div>

      {/* Share */}
      <div className="bg-white rounded-[5px] border border-[#e5e7eb] p-5">
        <h2 className="text-sm font-semibold text-[#111827] mb-3 flex items-center gap-2"><LinkIcon className="h-4 w-4" /> Share Portfolio</h2>
        {shareUrl ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2 p-3 bg-[#F4F3F3] rounded-[6px] border"><code className="text-sm text-[#176de7] flex-1 break-all">{shareUrl}</code><Button size="sm" variant="outline" onClick={() => { navigator.clipboard.writeText(shareUrl); toast.success("Copied!"); }}><Copy className="h-3.5 w-3.5" /></Button></div>
          </div>
        ) : (
          <Button onClick={createShareLink} disabled={creating} variant="outline" className="w-full">{creating ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Creating...</> : <><Share2 className="h-4 w-4 mr-2" /> Create Share Link</>}</Button>
        )}
      </div>
    </div>
  );
}
