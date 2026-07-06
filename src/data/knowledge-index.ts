// 统一知识库索引 — 将所有竞赛、学校、申请系统条目统一导出
// 供时间线页和追踪页使用

import { competitions, CompetitionEntry, subjectLabels } from "./knowledge-competitions";
import { usSchools, ukSchools, hkSchools, USSchool, UKSchool, HKSchool } from "./knowledge-schools";
import { applicationSystems, ApplicationSystem, SystemMilestone, applicationStrategy } from "./knowledge-systems";

// ---- 统一的知识条目类型 ----
export interface KnowledgeItem {
  key: string;
  type: "COMPETITION" | "US_SCHOOL" | "UK_SCHOOL" | "HK_SCHOOL" | "SYSTEM_MILESTONE";
  name: string;
  nameZh: string;
  country: string;
  subject: string;          // 学科 (竞赛) 或 区域分类
  dates: { label: string; labelZh: string; date: string; endDate?: string; notes?: string }[];
}

// ---- 将竞赛转为统一条目 ----
function compToItems(c: CompetitionEntry): KnowledgeItem[] {
  return c.examDates.map((d, i) => ({
    key: `${c.key}_${i}`,
    type: "COMPETITION" as const,
    name: c.name,
    nameZh: c.nameZh,
    country: "INTL",
    subject: c.subject,
    dates: [{
      label: d.label,
      labelZh: d.labelZh,
      date: d.date,
    }],
  }));
}

// ---- 将 US 学校转为统一条目 ----
function usSchoolToItems(s: USSchool): KnowledgeItem[] {
  return s.deadlines.map(d => ({
    key: `${s.key}_${d.label.toLowerCase().replace(/\s+/g, "_")}`,
    type: "US_SCHOOL" as const,
    name: s.name,
    nameZh: s.nameZh,
    country: "US",
    subject: s.ranking,
    dates: [{
      label: d.label,
      labelZh: d.labelZh,
      date: d.date,
      notes: d.notes,
    }],
  }));
}

// ---- 将 UK 学校转为统一条目 ----
function ukSchoolToItems(s: UKSchool): KnowledgeItem[] {
  const items: KnowledgeItem[] = [{
    key: `${s.key}_ucas`,
    type: "UK_SCHOOL" as const,
    name: s.name,
    nameZh: s.nameZh,
    country: "UK",
    subject: s.oxbridge ? "Oxbridge" : "Russell Group",
    dates: [{ label: "UCAS Deadline", labelZh: "UCAS 截止", date: s.ucasDeadline, notes: s.oxbridge ? "牛剑截止为 10月15日" : "大部分专业截止 1月29日" }],
  }];
  // 入学考试日期
  s.admissionsTests.forEach(t => {
    items.push({
      key: `${s.key}_${t.test.toLowerCase().replace(/\s+/g, "_")}`,
      type: "UK_SCHOOL" as const,
      name: s.name,
      nameZh: s.nameZh,
      country: "UK",
      subject: t.course,
      dates: [{ label: t.test, labelZh: t.test, date: t.deadline.includes("-") ? "2026-10-15" : t.deadline, notes: t.course }],
    });
  });
  return items;
}

// ---- 将 HK 学校转为统一条目 ----
function hkSchoolToItems(s: HKSchool): KnowledgeItem[] {
  return s.deadlines.map(d => ({
    key: `${s.key}_${d.round.toLowerCase().replace(/\s+/g, "_")}`,
    type: "HK_SCHOOL" as const,
    name: s.name,
    nameZh: s.nameZh,
    country: "HK",
    subject: "Hong Kong",
    dates: [{
      label: d.round,
      labelZh: d.roundZh,
      date: d.date,
      notes: d.notes,
    }],
  }));
}

// ---- 将申请系统里程碑转为统一条目 ----
function systemTimelineToItems(s: ApplicationSystem): KnowledgeItem[] {
  return s.timeline.map(m => ({
    key: `${s.key}_${m.label.toLowerCase().replace(/\s+/g, "_")}`,
    type: "SYSTEM_MILESTONE" as const,
    name: s.name,
    nameZh: s.nameZh,
    country: s.country,
    subject: s.name,
    dates: [{
      label: m.label,
      labelZh: m.labelZh,
      date: m.date,
      endDate: m.endDate,
      notes: m.notes,
    }],
  }));
}

// ---- 构建完整知识库 ----
function buildAllItems(): KnowledgeItem[] {
  const items: KnowledgeItem[] = [];

  competitions.forEach(c => {
    items.push(...compToItems(c));
  });

  usSchools.forEach(s => {
    items.push(...usSchoolToItems(s));
  });

  ukSchools.forEach(s => {
    items.push(...ukSchoolToItems(s));
  });

  hkSchools.forEach(s => {
    items.push(...hkSchoolToItems(s));
  });

  applicationSystems.forEach(s => {
    items.push(...systemTimelineToItems(s));
  });

  return items;
}

export const allKnowledgeItems: KnowledgeItem[] = buildAllItems();

// ---- 按分类获取 ----
export function getItemsByType(type: string): KnowledgeItem[] {
  return allKnowledgeItems.filter(i => i.type === type);
}

export function getItemsByCountry(country: string): KnowledgeItem[] {
  return allKnowledgeItems.filter(i => i.country === country);
}

export function getItemsBySubject(subject: string): KnowledgeItem[] {
  return allKnowledgeItems.filter(i => i.subject === subject);
}

export function getItemByKey(key: string): KnowledgeItem | undefined {
  return allKnowledgeItems.find(i => i.key === key);
}

// ---- 按日期排序的时间线 ----
export function getTimelineItems(filter?: {
  types?: string[];
  countries?: string[];
  startDate?: string;
  endDate?: string;
}): KnowledgeItem[] {
  let items = [...allKnowledgeItems];

  if (filter?.types?.length) {
    items = items.filter(i => filter.types!.includes(i.type));
  }
  if (filter?.countries?.length) {
    items = items.filter(i => filter.countries!.includes(i.country));
  }

  // Sort by first date
  items.sort((a, b) => {
    const dateA = a.dates[0]?.date ?? "9999";
    const dateB = b.dates[0]?.date ?? "9999";
    return dateA.localeCompare(dateB);
  });

  return items;
}

// ---- 旧 competitions.ts 名称 → 新 knowledge-competitions.ts key 映射 ----
// 用于 Awards 页面竞赛搜索→Apply 知识库的桥接
export function oldCompNameToKey(name: string): string | undefined {
  const map: Record<string, string> = {
    "AMC 8": "amc", "AMC 10": "amc", "AMC 12": "amc", "AIME": "amc",
    "Euclid": "euclid", "UKMT-SMC": "ukmt_bmo", "UKMT-BMO": "ukmt_bmo",
    "HiMCM": "amc", "STEP": "step", "MAT": "mat", "IMMC": "amc",
    "BPhO Round 1": "bpho", "BPhO Round 2": "bpho",
    "Physics Bowl": "physics_bowl", "SIN": "physics_bowl",
    "PUPC": "pupc", "JPC": "bpho", "IPC": "bpho", "SPC": "bpho",
    "UKChO": "ukcho", "USNCO": "ukcho", "CCC": "ccc", "CCO": "ccc",
    "BBO": "bbo", "USABO": "usabo", "Brain Bee": "usabo",
    "NEC": "nec", "IEO": "ieo",
    "John Locke Essay": "john_locke", "Marshall Essay": "marshall",
    "KWHS": "kwhs", "FBLA": "nec", "Diamond Challenge": "nec",
    "USACO": "usaco", "ACSL": "usaco",
  };
  return map[name];
}

// ---- 导出所有数据 (供页面直接 import) ----
export { competitions, usSchools, ukSchools, hkSchools, applicationSystems, applicationStrategy, subjectLabels };
export type { CompetitionEntry, USSchool, UKSchool, HKSchool, ApplicationSystem, SystemMilestone };
