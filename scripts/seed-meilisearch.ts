/**
 * Seed script: indexes all 503 IGCSE Economics Paper 2 questions into Meilisearch.
 *
 * Usage: npx tsx scripts/seed-meilisearch.ts
 *
 * Requires MEILISEARCH_HOST and MEILISEARCH_API_KEY in .env.local
 */

import "dotenv/config";
import { Meilisearch } from "meilisearch";
import * as path from "path";
import * as fs from "fs";

// ── Load env manually since Next.js won't be running ──
function loadEnv() {
  const envPath = path.resolve(__dirname, "..", ".env.local");
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, "utf-8");
    for (const line of content.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let value = trimmed.slice(eqIdx + 1).trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = value;
    }
  }
}

loadEnv();

const HOST = process.env.MEILISEARCH_HOST || "http://localhost:7700";
const API_KEY = process.env.MEILISEARCH_API_KEY || "";

// ── Topic detection (same logic used in question-bank-panel.tsx) ──
function detectTopic(text: string): string {
  const t = text.toLowerCase();
  if (t.includes("inflation") || t.includes("cpi") || t.includes("price level")) return "4.6";
  if (t.includes("unemployment") || t.includes("labour force")) return "4.5";
  if (t.includes("economic growth") || t.includes("gdp")) return "4.4";
  if (t.includes("interest rate") || t.includes("monetary") || t.includes("supply-side")) return "4.3";
  if (t.includes("fiscal") || t.includes("government spending") || t.includes("budget")) return "4.2";
  if (t.includes("tax")) return "4.2";
  if (t.includes("macroeconomic aim")) return "4.1";
  if (t.includes("trade union") || t.includes("wage") || t.includes("labour mobility") || t.includes("minimum wage")) return "3.3";
  if (t.includes("monopoly") || t.includes("competition") || t.includes("market structure") || t.includes("merger")) return "3.2";
  if (t.includes("bank") || t.includes("function of money")) return "3.4";
  if (t.includes("cost") || t.includes("revenue") || t.includes("profit") || t.includes("economies of scale")) return "3.1";
  if (t.includes("subsidy") || t.includes("price control") || t.includes("maximum price") || t.includes("minimum price") || t.includes("government intervention") || t.includes("regulat") || t.includes("market failure") || t.includes("external cost") || t.includes("external benefit") || t.includes("merit good") || t.includes("public good")) return "2.4";
  if (t.includes("disequilibrium") || t.includes("equilibrium") || t.includes("mixed econom") || t.includes("allocate")) return "2.3";
  if (t.includes("price elasticity") || t.includes("elastic") || t.includes("ped") || t.includes("pes")) return "2.2";
  if (t.includes("demand") || t.includes("supply") || t.includes("substitute") || t.includes("complement")) return "2.1";
  if (t.includes("ppc") || t.includes("production possibility")) return "1.4";
  if (t.includes("opportunity cost")) return "1.3";
  if (t.includes("factor of production") || t.includes("capital good") || t.includes("primary sector") || t.includes("secondary") || t.includes("tertiary")) return "1.2";
  if (t.includes("scarcity") || t.includes("economic problem") || t.includes("free good")) return "1.1";
  if (t.includes("mnc") || t.includes("multinational") || t.includes("globalisation") || t.includes("host country")) return "6.5";
  if (t.includes("balance of payment") || t.includes("current account") || t.includes("trade deficit") || t.includes("trade surplus")) return "6.4";
  if (t.includes("exchange rate") || t.includes("appreciation") || t.includes("depreciation") || t.includes("foreign exchange")) return "6.3";
  if (t.includes("tariff") || t.includes("quota") || t.includes("protection") || t.includes("free trade") || t.includes("infant industry") || t.includes("dumping")) return "6.2";
  if (t.includes("specialis") || t.includes("comparative advantage") || t.includes("export") || t.includes("import")) return "6.1";
  if (t.includes("living standard") || t.includes("hdi") || t.includes("life expectancy") || t.includes("gdp per head")) return "5.1";
  if (t.includes("poverty") || t.includes("income inequality") || t.includes("income distribution")) return "5.2";
  if (t.includes("population") || t.includes("birth") || t.includes("death rate") || t.includes("migration") || t.includes("ageing")) return "5.3";
  return "1.1";
}

interface QuestionPartInfo {
  label: string;
  text: string;
  marks: number;
  type: string;
  paperId: string;
  code: string;
  session: string;
  year?: number;
}

interface SearchDoc {
  id: string;
  label: string;
  text: string;
  marks: number;
  type: string;
  paperId: string;
  code: string;
  session: string;
  topic: string;
  year: number;
}

async function main() {
  console.log(`Connecting to Meilisearch at ${HOST}...`);
  const client = new Meilisearch({ host: HOST, apiKey: API_KEY });

  // Check health
  const health = await client.health();
  console.log(`Meilisearch status: ${health.status}`);

  // Load data
  const dataPath = path.resolve(__dirname, "..", "src", "data", "p2-question-lookup.json");
  if (!fs.existsSync(dataPath)) {
    console.error(`Data file not found: ${dataPath}`);
    process.exit(1);
  }
  const raw = JSON.parse(fs.readFileSync(dataPath, "utf-8")) as Record<string, QuestionPartInfo>;
  const entries = Object.entries(raw);

  console.log(`Loaded ${entries.length} questions from p2-question-lookup.json`);

  const documents: SearchDoc[] = entries.map(([key, q]) => ({
    id: key,
    label: q.label,
    text: q.text,
    marks: q.marks,
    type: q.type,
    paperId: q.paperId,
    code: q.code,
    session: q.session,
    topic: detectTopic(q.text),
    year: q.year || parseInt(q.session?.match(/20\d{2}/)?.[0] || "2023"),
  }));

  // Create or update index
  const indexName = "questions";
  const index = client.index(indexName);

  // Update filterable/sortable/searchable attributes
  await index.updateFilterableAttributes(["marks", "type", "code", "topic", "year"]);
  await index.updateSortableAttributes(["marks", "year"]);
  await index.updateSearchableAttributes(["text", "label", "code", "session", "topic"]);

  // Delete all existing documents and re-add
  try {
    await index.deleteAllDocuments();
  } catch {
    // Index might be empty
  }

  const task = await index.addDocuments(documents);
  console.log(`Indexing ${documents.length} documents... task UID: ${task.taskUid}`);

  // Wait for indexing to complete
  await client.tasks.waitForTask(task.taskUid);

  const stats = await index.getStats();
  console.log(`✅ Done! ${stats.numberOfDocuments} documents indexed.`);
  console.log(`   Index: "${indexName}" is ready for search.`);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
