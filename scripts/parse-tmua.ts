/**
 * parse-tmua.ts — Iterative TMUA markdown → structured questions parser
 *
 * Usage: npx tsx scripts/parse-tmua.ts
 *
 * Iteration 1: Parse 2022-1, fix digit spacing + answer format detection
 */

import * as fs from "fs";
import * as path from "path";

// ============================================================
// Types
// ============================================================

interface TMUAQuestion {
  id: string;            // "2022-1-q1"
  year: string;          // "2022"
  paper: string;         // "1"
  questionNum: number;   // 1-20
  content: string;       // Markdown+LaTeX question stem
  options: string[];     // 8 options (A-H), raw markdown/LaTeX
  answer: number;        // index 0-7 into options (0=A, 1=B, ...)
  answerLetter: string;  // "A"-"H"
  images: string[];      // relative image paths
  needsReview: boolean;  // true if human review needed
  reviewNote?: string;   // reason for review
}

interface PaperMeta {
  year: string;
  paper: string;
  paperId: string;       // "2022-1"
}

interface AnswerKey {
  [paperId: string]: string[];  // e.g. "2022-1": ["C","D","F",...]
}

// ============================================================
// Config
// ============================================================

const PAPERS_DIR = "/Users/yumingdong/Downloads/试卷";
const ANSWERS_PATH = path.join(__dirname, "tmua-answers.json");
const OUTPUT_PATH = path.join(__dirname, "..", "src", "data", "tmua-questions.ts");

// ============================================================
// Step 1: Fix digit spacing in LaTeX
// Patterns: within $...$ or $$...$$, digit-digit spaces are NEVER legitimate
// Must preserve spaces like "\text{or}" or variable names
// ============================================================

function fixDigitSpacing(md: string): string {
  // Fix within $$...$$ blocks
  md = md.replace(/\$\$([\s\S]*?)\$\$/g, (_, math) => {
    return "$$" + fixMathDigits(math) + "$$";
  });
  // Fix within $...$ blocks (inline math, but not $$)
  md = md.replace(/(?<!\$)\$(?!\$)([\s\S]*?)\$(?!\$)/g, (_, math) => {
    return "$" + fixMathDigits(math) + "$";
  });
  return md;
}

function fixMathDigits(math: string): string {
  // Apply repeatedly until no more changes (handles 3+ digit numbers)
  let prev = "";
  while (prev !== math) {
    prev = math;
    // Fix spaced digits: "1 0" -> "10", "5 1" -> "51", "1 7 6" -> "176"
    // Only fix when both sides are digits
    math = math.replace(/(\d)\s+(\d)/g, "$1$2");
  }
  return math;
}

// ============================================================
// Step 2: Normalize <eq> tags
// ============================================================

function normalizeEqTags(md: string): string {
  return md.replace(/<eq>(.*?)<\/eq>/g, "$$$1$$");
}

// ============================================================
// Step 3: Clean preamble (headers, instructions, BLANK PAGE markers)
// ============================================================

function stripPreamble(md: string): string {
  // Find the first question marker (1、or ## 1 or ^1  or ^1\n) and strip everything before it
  const q1Match = md.match(/(?:^|\n)(1[、,.]\s*|##\s+1\s|1\s+(?:How|Find|Which|What|Given|Two|The|A\s|For|In|Let|If|Consider|Solve|Prove|An\s|P\s|Q\s|S\s|a\s|f\s))/m);
  if (q1Match && q1Match.index !== undefined) {
    const start = q1Match.index + 1; // skip the newline
    return md.substring(start).trim();
  }
  // Fallback: try first BLANK PAGE (use indexOf, not lastIndexOf)
  const firstBlank = md.indexOf("BLANK PAGE");
  if (firstBlank !== -1) {
    const afterBlank = md.indexOf("\n", firstBlank);
    if (afterBlank !== -1) {
      const candidate = md.substring(afterBlank + 1).trim();
      if (candidate.length > 0) return candidate;
    }
  }
  return md;
}

// ============================================================
// Step 4: Clean page numbers that bled into text
// Patterns like "128 A" where 128 is a page number, or "r  \n" artifacts
// ============================================================

function cleanPageArtifacts(md: string): string {
  // Only remove page numbers that are clearly NOT option values:
  // 1. A large number (>=50) at end of line, before next question marker
  // 2. Orphan page numbers on their own line
  md = md.replace(/\b([5-9]\d|[1-9]\d{2,})\b\s*$/gm, "");
  // Remove completely orphan 2-3 digit numbers on their own line (page numbers)
  md = md.replace(/^\s*\d{2,3}\s*$/gm, "");
  return md;
}

// ============================================================
// Step 5: Split into question blocks
// ============================================================

interface RawBlock {
  questionNum: number | null;
  content: string;
  detectedBy: string;
}

function splitIntoBlocks(md: string): RawBlock[] {
  const blocks: RawBlock[] = [];

  // Strategy: find all question number markers
  // Pattern 1: "数字、" (Chinese comma) — most common
  // Pattern 2: "## 数字" (markdown heading)
  // Pattern 3: "^数字 " (plain number at line start, followed by content)

  const markerPatterns: { regex: RegExp; label: string }[] = [
    { regex: /^(\d{1,2})[、,.]\s*/m, label: "chinese_comma" },
    { regex: /^##\s+(\d{1,2})\b/m, label: "md_heading" },
    { regex: /^(\d{1,2})\s+(?=(?:How|Find|Which|What|Given|Two|The|A\s|For|In|Let|If|Consider|Solve|Prove|An?\s|[PQRS]\s|[af]\s|Calculate|Evaluate|Determine|Sketch|State|Show|Work|Express|Simplify|Expand|Factorise|Differentiate|Integrate))/m, label: "plain_number" },
  ];

  // Find all marker positions
  interface Marker {
    pos: number;
    num: number;
    label: string;
  }
  const markers: Marker[] = [];

  for (const { regex, label } of markerPatterns) {
    let match: RegExpExecArray | null;
    const r = new RegExp(regex.source, "gm");
    while ((match = r.exec(md)) !== null) {
      // Avoid duplicates at same position
      if (!markers.some(m => Math.abs(m.pos - match!.index) < 3)) {
        markers.push({ pos: match.index, num: parseInt(match[1]), label });
      }
    }
  }

  // Sort by position
  markers.sort((a, b) => a.pos - b.pos);

  // Build blocks
  for (let i = 0; i < markers.length; i++) {
    const start = markers[i].pos;
    const end = i + 1 < markers.length ? markers[i + 1].pos : md.length;
    const content = md.substring(start, end).trim();
    blocks.push({
      questionNum: markers[i].num,
      content,
      detectedBy: markers[i].label,
    });
  }

  return blocks;
}

// ============================================================
// Step 6: Extract answer options from a question block
// Returns: [options[], remainingContent]
// ============================================================

function extractOptions(blockContent: string): { options: string[]; stem: string } {
  // ── Unified extractor: scan for ALL A-H markers, find the densest cluster ──
  // This is more robust than trying format-specific regexes in sequence

  // First pass: find ALL positions where [A-H] appears followed by content
  interface OptionHit {
    letter: string;
    value: string;
    pos: number;
    line: number;
  }

  const lines = blockContent.split("\n");
  const allHits: OptionHit[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Strategy 1: Split by <br> tags to recover inline options
    const brParts = line.split(/<br\s*\/?>/i);
    for (const part of brParts) {
      const m = part.trim().match(/^([A-H])\s+(.*)/);
      if (m) {
        allHits.push({ letter: m[1], value: m[2].trim(), pos: i * 10000 + brParts.indexOf(part), line: i });
      }
    }

    // Strategy 2: Split by "A " through "H " inline (non-<br> format)
    if (!line.includes("<br>")) {
      // Match: [A-H] followed by space, then content (number, $, \, or minus)
      const markers = [...line.matchAll(/(?:^|\s)([A-H])\s+(\$[^$]+\$|\\frac\s*\{[^}]+\}\s*\{[^}]+\}|[−\-0-9.]+(?:\s*[−\-0-9.]*)?|\\[a-zA-Z]+\s*\{[^}]*\}|[A-Z][a-z].*?)(?=\s+[A-H]\s+|$)/g)];
      for (const mm of markers) {
        // Avoid duplicates with br-split results
        if (!allHits.some(h => h.line === i && h.letter === mm[1])) {
          allHits.push({ letter: mm[1], value: mm[2].trim(), pos: i * 10000 + (mm.index || 0), line: i });
        }
      }
    }

    // Strategy 3: Simple "A value" on its own line
    const simpleM = line.match(/^\s*([A-H])\s+(.+)/);
    if (simpleM && !allHits.some(h => h.line === i && h.letter === simpleM[1])) {
      allHits.push({ letter: simpleM[1], value: simpleM[2].trim(), pos: i * 10000, line: i });
    }

    // Strategy 4: Image-based option: "A\n\n![](img.jpg)" (may have blank lines between)
    const imgM = line.match(/^\s*([A-H])\s*$/);
    if (imgM) {
      // Look ahead up to 3 lines for an image
      for (let j = i + 1; j < Math.min(i + 4, lines.length); j++) {
        const imgMatch = lines[j].match(/!\[.*?\]\((images\/[^)]+)\)/);
        if (imgMatch && !allHits.some(h => h.line === i && h.letter === imgM[1])) {
          allHits.push({ letter: imgM[1], value: imgMatch[0], pos: i * 10000, line: i });
          break;
        }
        // Stop if we hit another letter or non-empty, non-image line
        if (lines[j].trim() && !lines[j].match(/^!\[/)) break;
      }
    }
  }

  // Strategy 5: Display math $$...$$ per option with \mathbf{A} etc.
  const displayMathBlocks = [...blockContent.matchAll(/\$\$([\s\S]*?)\$\$/g)];
  for (const dm of displayMathBlocks) {
    const inner = dm[1].trim();
    const lm = inner.match(/\\(?:mathrm|mathbf|textbf)\s*\{?([A-H])\}?\s*(.*)/s);
    if (lm) {
      const letter = lm[1];
      const value = lm[2].trim();
      // Find line number for this $$ block
      const lineNum = blockContent.substring(0, dm.index).split("\n").length - 1;
      if (!allHits.some(h => h.letter === letter && Math.abs(h.line - lineNum) <= 1)) {
        allHits.push({ letter, value: `$$${inner}$$`, pos: dm.index, line: lineNum });
      }
    }
  }

  // Group hits by proximity (options should be close together)
  // Sort by position
  allHits.sort((a, b) => a.pos - b.pos);

  // Find the longest consecutive sequence of A-H (or near-consecutive, allowing gaps)
  const groups: OptionHit[][] = [];
  let current: OptionHit[] = [];
  const expectedLetters = "ABCDEFGH";

  for (const hit of allHits) {
    if (current.length === 0) {
      current.push(hit);
    } else {
      const lastLetter = current[current.length - 1].letter;
      const expectedNext = expectedLetters[expectedLetters.indexOf(lastLetter) + 1];
      // Accept if this hit is the next expected letter, or at most 2 letters ahead
      const hitIdx = expectedLetters.indexOf(hit.letter);
      const lastIdx = expectedLetters.indexOf(lastLetter);
      if (hitIdx > lastIdx && hitIdx <= lastIdx + 3) {
        current.push(hit);
      } else if (hit.pos - current[current.length - 1].pos > 50000) {
        // Large gap: new group
        if (current.length >= 3) groups.push(current);
        current = [hit];
      }
    }
  }
  if (current.length >= 3) groups.push(current);

  // Merge groups that are close together (e.g., A-E inline + F-H display math)
  const mergedGroups: OptionHit[][] = [];
  for (const g of groups) {
    if (mergedGroups.length === 0) {
      mergedGroups.push([...g]);
    } else {
      const lastGroup = mergedGroups[mergedGroups.length - 1];
      const lastEnd = lastGroup[lastGroup.length - 1];
      const thisStart = g[0];
      const lastLetterIdx = "ABCDEFGH".indexOf(lastEnd.letter);
      const thisLetterIdx = "ABCDEFGH".indexOf(thisStart.letter);
      if (thisLetterIdx > lastLetterIdx && thisLetterIdx <= lastLetterIdx + 4 &&
          Math.abs(thisStart.line - lastEnd.line) <= 10) {
        lastGroup.push(...g);
      } else {
        mergedGroups.push([...g]);
      }
    }
  }
  groups.length = 0;
  groups.push(...mergedGroups);

  // Pick the best group: prefer 8 options, then most options
  groups.sort((a, b) => {
    const a8 = a.length === 8 ? 1 : 0;
    const b8 = b.length === 8 ? 1 : 0;
    if (a8 !== b8) return b8 - a8;
    return b.length - a.length;
  });

  const bestGroup = groups[0];

  // Also try format-specific extractors as fallbacks
  const tryFormat = (fn: () => { options: string[]; stem: string } | null) => {
    try { return fn(); } catch { return null; }
  };

  // ── Format A: HTML table ──
  const rA = tryFormat(() => {
    const m = blockContent.match(/<table>([\s\S]*?)<\/table>/);
    if (!m) return null;
    const rows = m[1].match(/<tr><td>([A-H])<\/td><td>(.*?)<\/td><\/tr>/g);
    if (!rows || rows.length < 5) return null;
    const opts: string[] = [];
    for (const row of rows) {
      const rm = row.match(/<td>([A-H])<\/td><td>(.*?)<\/td>/);
      if (rm) opts.push(rm[2].trim());
    }
    if (opts.length < 5) return null;
    return { options: opts, stem: blockContent.replace(m[0], "").trim() };
  });
  if (rA) return rA;

  // ── Format B: \\begin{array}...\\end{array} ──
  const rB = tryFormat(() => {
    const m = blockContent.match(/\\begin\{array\}[\s\S]*?\\end\{array\}/);
    if (!m) return null;
    const opts: string[] = [];
    const matches = m[0].matchAll(/\\mathbf\s*\{([A-H])\}\s*(.*?)(?=\\\\|\$|$)/g);
    for (const mm of matches) opts.push(mm[2].trim());
    if (opts.length < 5) return null;
    return { options: opts, stem: blockContent.replace(m[0], "").trim() };
  });
  if (rB) return rB;

  // ── Format C: Inline <br>-separated ──
  // Pattern: "A value <br>B value <br>..." or "A value<br>B value<br>..."
  const rC = tryFormat(() => {
    // Find a line or region containing multiple <br>-separated A-H markers
    const brRegion = blockContent.match(/(?:^|\n)(.*?(?:[A-H]\s.+?(?:<br\s*\/?>|$)){5,}.*?)(?:\n|$)/s);
    if (!brRegion) return null;
    const region = brRegion[1];
    const parts = region.split(/<br\s*\/?>/i);
    const opts: string[] = [];
    for (const p of parts) {
      const pm = p.trim().match(/^([A-H])\s+(.*)/s);
      if (pm) opts.push(pm[2].trim());
    }
    if (opts.length < 5) return null;
    const stem = blockContent.replace(region, "").trim();
    return { options: opts, stem };
  });
  if (rC) return rC;

  // ── Format D: $$\\mathbf{A}...$$ per line ──
  const rD = tryFormat(() => {
    // Find consecutive $$ blocks with letter labels
    const regions = blockContent.match(/(?:\$\$[\s\S]*?\$\$\s*){3,}/g);
    if (!regions) return null;
    for (const region of regions) {
      const blocks = region.match(/\$\$([\s\S]*?)\$\$/g);
      if (!blocks || blocks.length < 5) continue;
      const opts: string[] = [];
      for (const b of blocks) {
        const inner = b.replace(/^\$\$/, "").replace(/\$\$$/, "").trim();
        const lm = inner.match(/\\(?:mathrm|mathbf|textbf)\s*\{?([A-H])\}?\s*(.*)/s);
        if (lm) opts.push(lm[2].trim());
      }
      if (opts.length >= 5) {
        return { options: opts, stem: blockContent.replace(region, "").trim() };
      }
    }
    return null;
  });
  if (rD) return rD;

  // ── Format E: Inline packed "A val  B val  C val ..." ──
  const rE = tryFormat(() => {
    // Find lines with at least 5 A-H markers packed together
    const lines = blockContent.split("\n");
    for (const line of lines) {
      // Count option markers in this line
      const markers = line.match(/(?:^|\s)([A-H])\s+(?=\$|\\|[-0-9−])/g);
      if (markers && markers.length >= 5) {
        const opts = parseInlineOptions(line);
        if (opts && opts.length >= 5) {
          return { options: opts, stem: blockContent.replace(line, "").trim() };
        }
      }
    }
    return null;
  });
  if (rE) return rE;

  // ── Format F: Multi-line plain — "A value\\nB value\\n..." ──
  const rF = tryFormat(() => {
    const lines = blockContent.split("\n");
    // Find option lines: start with A-H followed by space
    const optionLines: { letter: string; value: string; idx: number }[] = [];
    for (let i = 0; i < lines.length; i++) {
      const m = lines[i].match(/^\s*([A-H])\s+(.*)/);
      if (m) {
        const letter = m[1];
        let value = m[2].trim();
        // Multi-line option: if next line doesn't start with A-H, merge it
        let j = i + 1;
        while (j < lines.length && !/^\s*[A-H]\s+/.test(lines[j]) && lines[j].trim() !== "") {
          value += " " + lines[j].trim();
          j++;
        }
        optionLines.push({ letter, value, idx: i });
      }
    }
    // Find longest consecutive-ish run (allow blank lines between)
    // Group option lines that are close together (gap <= 2 lines)
    const groups: typeof optionLines[] = [];
    let cur: typeof optionLines = [];
    for (const ol of optionLines) {
      if (cur.length === 0 || ol.idx - cur[cur.length - 1].idx <= 2) {
        cur.push(ol);
      } else {
        if (cur.length >= 3) groups.push(cur);
        cur = [ol];
      }
    }
    if (cur.length >= 3) groups.push(cur);
    // Pick the best group (most options, ideally 8)
    groups.sort((a, b) => b.length - a.length);
    const best = groups[0];
    if (!best || best.length < 5) return null;
    const firstIdx = best[0].idx;
    const lastIdx = best[best.length - 1].idx;
    const stemLines = lines.slice(0, firstIdx).join("\n");
    const afterLines = lines.slice(lastIdx + 1).join("\n");
    return {
      options: best.map(o => o.value),
      stem: (stemLines + "\n" + afterLines).trim(),
    };
  });
  if (rF) return rF;

  // ── Format H: Image-based options "A\n![](img.jpg)\nB\n![](img.jpg)" ──
  const rH = tryFormat(() => {
    const lines = blockContent.split("\n");
    const imgOptionLines: { letter: string; image: string; idx: number }[] = [];
    for (let i = 0; i < lines.length; i++) {
      const lm = lines[i].match(/^\s*([A-H])\s*$/);
      if (lm && i + 1 < lines.length) {
        const imgm = lines[i + 1].match(/!\[.*?\]\((images\/[^)]+)\)/);
        if (imgm) {
          imgOptionLines.push({ letter: lm[1], image: imgm[1], idx: i });
        }
      }
    }
    if (imgOptionLines.length >= 4) {
      // Build stem without the image-option lines
      const firstIdx = imgOptionLines[0].idx;
      const lastIdx = imgOptionLines[imgOptionLines.length - 1].idx + 1;
      const stemLines = [...lines.slice(0, firstIdx), ...lines.slice(lastIdx + 1)].join("\n");
      return {
        options: imgOptionLines.map(o => `![](${o.image})`),
        stem: stemLines.trim(),
      };
    }
    return null;
  });
  if (rH) return rH;

  // ── Format G: "A –6 B –3 C –2 D 2 E 3 F 6" style inline with minus signs ──
  const rG = tryFormat(() => {
    const lines = blockContent.split("\n");
    for (const line of lines) {
      // Match "A –6" or "A -6" or "A 6" type patterns
      const opts = parseInlineOptionsMinerU(line);
      if (opts && opts.length >= 5) {
        return { options: opts, stem: blockContent.replace(line, "").trim() };
      }
    }
    return null;
  });
  if (rG) return rG;

  // If best group is <8 options, try to expand from other hits
  let expandedGroup = bestGroup ? [...bestGroup] : [];
  if (expandedGroup.length > 0 && expandedGroup.length < 8) {
    const existingLetters = new Set(expandedGroup.map(h => h.letter));
    for (const hit of allHits) {
      if (!existingLetters.has(hit.letter)) {
        expandedGroup.push(hit);
        existingLetters.add(hit.letter);
        if (expandedGroup.length >= 8) break;
      }
    }
    // Re-sort expanded group by letter
    expandedGroup.sort((a, b) => "ABCDEFGH".indexOf(a.letter) - "ABCDEFGH".indexOf(b.letter));
  }

  // ── Use unified scanner result if we found a good group ──
  const finalGroup = (expandedGroup.length >= 4) ? expandedGroup : (bestGroup || []);
  if (finalGroup.length >= 4) {
    const opts = finalGroup.map(h => h.value);
    const optionLines = new Set(finalGroup.map(h => h.line));
    const stemLines = lines.filter((_, i) => !optionLines.has(i));
    return { options: opts, stem: stemLines.join("\n").trim() };
  }

  // ── LAST RESORT: Greedy A-H extraction from the entire block ──
  // Scan every line and every inline position for A-H followed by content
  const rLast = tryFormat(() => {
    const allOpts: string[] = [];
    // Try to find options scattered across multiple lines
    const lines = blockContent.split("\n");
    for (const line of lines) {
      // Try regex split
      const parts = line.split(/\s+(?=[A-H]\s+(?:\$|\\|[-−0-9]|[A-Z]))/);
      for (const part of parts) {
        const m = part.match(/^([A-H])\s+(.*)/);
        if (m) allOpts.push(m[2].trim());
      }
    }
    if (allOpts.length >= 4) {
      // Remove option lines from stem
      let stem = blockContent;
      for (const line of lines) {
        const markers = line.match(/(?:^|\s)([A-H])\s+(?=\$|\\|[-−0-9]|[A-Z])/g);
        if (markers && markers.length >= 3) {
          stem = stem.replace(line, "");
        }
      }
      return { options: allOpts, stem: stem.trim() };
    }
    return null;
  });
  if (rLast) return rLast;

  return { options: [], stem: blockContent };
}

function parseInlineOptions(line: string): string[] | null {
  // Split by "A ", "B ", etc. pattern where next letter marks a boundary
  // Handle: "A $val$ B $val$ C $val$"
  const parts = line.split(/(?<=\s|^)([A-H])\s+/);
  const opts: string[] = [];
  for (let i = 1; i < parts.length; i += 2) {
    const value = (parts[i + 1] || "").trim();
    if (value.length > 0) opts.push(value);
  }
  return opts.length >= 5 ? opts : null;
}

// MinerU-specific: "A –6 B –3 C –2 D 2 E 3 F 6" where minus sign is en-dash
function parseInlineOptionsMinerU(line: string): string[] | null {
  // Split on pattern: letter + space + content (which may be number, $...$, or \frac)
  // Use a regex that captures A-H followed by their values
  const opts: string[] = [];
  const regex = /(?:^|\s)([A-H])\s+(\$[^$]+\$|\\frac\s*\{[^}]+\}\s*\{[^}]+\}|[−\-0-9.]+(?:\s*[−\-0-9.]*)?)/g;
  let match;
  while ((match = regex.exec(line)) !== null) {
    opts.push(match[2].trim());
  }
  if (opts.length >= 5) return opts;

  // Fallback: simpler split on "A ", "B " etc.
  const fallback = parseInlineOptions(line);
  if (fallback && fallback.length >= 5) return fallback;
  return null;
}

// ============================================================
// Step 7: Extract images from content
// ============================================================

function extractImages(content: string, paperId: string): string[] {
  const images: string[] = [];
  const regex = /!\[.*?\]\(images\/([^)]+)\)/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    images.push(`/tmua-images/${paperId}/${match[1]}`);
  }
  return images;
}

// ============================================================
// Step 8: Parse one paper
// ============================================================

function parsePaper(mdPath: string, paperId: string, answers: AnswerKey): TMUAQuestion[] {
  console.log(`\n=== Parsing ${paperId} ===`);

  let md = fs.readFileSync(mdPath, "utf-8");

  // Strip <style> blocks
  md = md.replace(/<style>[\s\S]*?<\/style>/g, "");
  // Strip <div class="global-header">
  md = md.replace(/<div class="global-header">[\s\S]*?<\/div>/g, "");

  // Handle 2023-2 duplicate prelude: detect if questions 1-3 appear again
  // after a certain point (e.g., after line 68 in 2023-2)
  // For now, just strip everything before the first recognized question marker
  md = stripPreamble(md);

  // Fix digit spacing
  md = fixDigitSpacing(md);

  // Normalize <eq> tags
  md = normalizeEqTags(md);

  // Clean page artifacts
  md = cleanPageArtifacts(md);

  // Split into question blocks
  const rawBlocks = splitIntoBlocks(md);
  console.log(`  Found ${rawBlocks.length} question blocks`);

  // Get answer key for this paper
  const answerLetters = answers[paperId] || [];
  if (answerLetters.length === 0) {
    console.log(`  WARNING: No answer key for ${paperId}`);
  }

  const questions: TMUAQuestion[] = [];

  for (const block of rawBlocks) {
    const { options, stem } = extractOptions(block.content);
    const images = extractImages(stem, paperId);
    const letterToIdx = (l: string) => "ABCDEFGH".indexOf(l);

    const qNum = block.questionNum || 0;
    const answerLetter = answerLetters[qNum - 1] || "?";
    const answerIdx = letterToIdx(answerLetter);

    const needsReview = options.length === 0 || options.length > 8 ||
      (qNum === 0) || (answerIdx < 0 || answerIdx >= (options.length || 8));

    let reviewNote = "";
    if (options.length === 0) reviewNote = "No options extracted";
    else if (options.length !== 8) reviewNote = `Got ${options.length} options (expected 8)`;
    if (qNum === 0) reviewNote += (reviewNote ? "; " : "") + "Question number not detected";
    if (answerIdx < 0 || answerIdx >= (options.length || 8)) {
      reviewNote += (reviewNote ? "; " : "") + `Answer ${answerLetter} out of range for ${options.length} options`;
    }

    questions.push({
      id: `${paperId}-q${qNum}`,
      year: paperId.split("-")[0],
      paper: paperId.split("-")[1],
      questionNum: qNum,
      content: stem,
      options: options.length > 0 ? options : ["(options missing)"],
      answer: answerIdx >= 0 && answerIdx < (options.length || 8) ? answerIdx : -1,
      answerLetter,
      images,
      needsReview,
      reviewNote: reviewNote || undefined,
    });
  }

  // Stats
  const okCount = questions.filter(q => !q.needsReview).length;
  const reviewCount = questions.filter(q => q.needsReview).length;
  console.log(`  Result: ${okCount} OK, ${reviewCount} need review`);
  for (const q of questions.filter(q => q.needsReview)) {
    console.log(`    Q${q.questionNum}: ${q.reviewNote}`);
  }

  return questions;
}

// ============================================================
// Main
// ============================================================

function main() {
  // Load answer keys
  const answers: AnswerKey = JSON.parse(fs.readFileSync(ANSWERS_PATH, "utf-8"));
  console.log(`Loaded answers for ${Object.keys(answers).length} papers`);

  // Parse all papers in the 试卷 directory
  const allQuestions: TMUAQuestion[] = [];
  const paperDirs = fs.readdirSync(PAPERS_DIR).filter(d => !d.startsWith("."));

  for (const dir of paperDirs) {
    const mdPath = path.join(PAPERS_DIR, dir, `${dir}.md`);
    if (!fs.existsSync(mdPath)) {
      console.log(`SKIP ${dir}: no markdown file`);
      continue;
    }
    const questions = parsePaper(mdPath, dir, answers);
    allQuestions.push(...questions);
  }

  // Summary
  const total = allQuestions.length;
  const needsReview = allQuestions.filter(q => q.needsReview).length;
  const ok = total - needsReview;
  console.log(`\n=== OVERALL ===`);
  console.log(`Total: ${total} questions`);
  console.log(`OK: ${ok} (${(ok/total*100).toFixed(1)}%)`);
  console.log(`Needs review: ${needsReview} (${(needsReview/total*100).toFixed(1)}%)`);

  // Output
  const output = `// Auto-generated by scripts/parse-tmua.ts — DO NOT EDIT\n` +
    `// Generated at: ${new Date().toISOString()}\n\n` +
    `export interface TMUAQuestion {\n` +
    `  id: string;\n` +
    `  year: string;\n` +
    `  paper: string;\n` +
    `  questionNum: number;\n` +
    `  content: string;\n` +
    `  options: string[];\n` +
    `  answer: number;\n` +
    `  answerLetter: string;\n` +
    `  images: string[];\n` +
    `  needsReview: boolean;\n` +
    `  reviewNote?: string;\n` +
    `}\n\n` +
    `export const TMUA_QUESTIONS: TMUAQuestion[] = ${JSON.stringify(allQuestions, null, 2)};\n`;

  const outDir = path.dirname(OUTPUT_PATH);
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, output);
  console.log(`\nOutput: ${OUTPUT_PATH}`);
}

main();
