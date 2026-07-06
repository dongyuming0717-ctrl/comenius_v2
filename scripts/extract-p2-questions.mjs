// Extract Paper 2 question part data
// Each paper has lines: id: '0455-XX-...', code: '0455/XX', session: '...'
// Followed by question parts: { id: '0455-XX-Xx', label: '...', text: '...', marks: N, type: '...' }
import fs from "fs";

const srcPath = "/Users/yumingdong/Desktop/Comenius academy/online-proctoring/client/src/pages/econ-p2/data/all-papers.ts";
const outPath = "/Users/yumingdong/comenius-v2/src/data/p2-question-lookup.json";

const data = fs.readFileSync(srcPath, "utf8");
const lines = data.split("\n");

const lookup = {};
let paperId = "", code = "", session = "";

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  // Detect paper header: id on line i, code on i+1, session on i+2
  const idMatch = line.match(/^\s*id:\s*'(0455-\d{2}-[a-z0-9-]+)',\s*$/);
  if (idMatch && i + 2 < lines.length) {
    const codeLine = lines[i + 1];
    const sessLine = lines[i + 2];
    const codeMatch = codeLine.match(/^\s*code:\s*'([^']+)',\s*$/);
    const sessMatch = sessLine.match(/^\s*session:\s*'([^']+)',\s*$/);
    if (codeMatch && sessMatch) {
      paperId = idMatch[1];
      code = codeMatch[1];
      session = sessMatch[1];
      continue;
    }
  }

  // Detect question part
  if (!paperId) continue;
  const partMatch = line.match(/id:\s*'(\d{4}-\d{2}-\d[a-z])',\s*label:\s*'([^']+)',\s*text:\s*'([^']+)',\s*marks:\s*(\d+),\s*type:\s*'([^']+)'/);
  if (partMatch) {
    const compoundKey = `${paperId}|${partMatch[1]}`;
    lookup[compoundKey] = {
      id: partMatch[1],
      label: partMatch[2],
      text: partMatch[3],
      marks: parseInt(partMatch[4], 10),
      type: partMatch[5],
      paperId,
      code,
      session,
    };
  }
}

fs.writeFileSync(outPath, JSON.stringify(lookup, null, 2));
console.log(`Extracted ${Object.keys(lookup).length} question parts → ${outPath}`);
