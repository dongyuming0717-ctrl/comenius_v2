"use client";

import { Button } from "@/components/ui/button";
import { FileDown } from "lucide-react";
import { useState } from "react";

export function ExportButtons({ studentName }: { studentName: string }) {
  const [exporting, setExporting] = useState<string | null>(null);

  async function exportPDF() {
    setExporting("pdf");
    const container = document.getElementById("portfolio-preview");
    if (!container) { setExporting(null); return; }

    const { default: html2pdf } = await import("html2pdf.js");
    const name = studentName || "student";
    await html2pdf()
      .set({
        margin: [10, 10, 10, 10],
        filename: `${name.replace(/\s+/g, "-")}-portfolio.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 1.5, useCORS: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      } as any)
      .from(container)
      .save();
    setExporting(null);
  }

  function exportWord() {
    setExporting("word");
    const container = document.getElementById("portfolio-preview");
    if (!container) { setExporting(null); return; }

    const html = container.outerHTML;
    const blob = new Blob(
      [`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;font-size:12px;line-height:1.6;color:#1a1a1a;max-width:780px;margin:0 auto;padding:20px}h1{font-size:20px}h2{font-size:16px;border-bottom:1px solid #e5e7eb;padding-bottom:4px;margin-top:20px}table{width:100%;border-collapse:collapse;margin:8px 0}td,th{padding:6px 8px;border:1px solid #e5e7eb;text-align:left}.label{color:#909898}.value{font-weight:600}</style></head><body>${html}</body></html>`],
      { type: "application/msword" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(studentName || "student").replace(/\s+/g, "-")}-portfolio.doc`;
    a.click();
    URL.revokeObjectURL(url);
    setExporting(null);
  }

  return (
    <div className="flex gap-2">
      <Button variant="outline" size="sm" onClick={exportPDF} disabled={!!exporting}>
        <FileDown className="h-4 w-4 mr-1" />
        {exporting === "pdf" ? "Exporting..." : "PDF"}
      </Button>
      <Button variant="outline" size="sm" onClick={exportWord} disabled={!!exporting}>
        <FileDown className="h-4 w-4 mr-1" />
        {exporting === "word" ? "Exporting..." : "Word"}
      </Button>
    </div>
  );
}
