export interface CompetitionEntry {
  name: string;         // 英文名
  nameZh: string;       // 中文名
  subject: string;      // 学科: Math/Physics/Chemistry/Biology/Economics/Computer Science/General
  level: string;        // 级别: International/National
  suitableFor: string;  // 适合年级: G9-G12
}

export const competitions: CompetitionEntry[] = [
  // ============ 数学 ============
  { name: "AMC 8", nameZh: "美国数学竞赛 8", subject: "Math", level: "International", suitableFor: "G9-G10" },
  { name: "AMC 10", nameZh: "美国数学竞赛 10", subject: "Math", level: "International", suitableFor: "G9-G11" },
  { name: "AMC 12", nameZh: "美国数学竞赛 12", subject: "Math", level: "International", suitableFor: "G10-G12" },
  { name: "AIME", nameZh: "美国数学邀请赛", subject: "Math", level: "International", suitableFor: "G10-G12" },
  { name: "Euclid", nameZh: "欧几里得数学竞赛", subject: "Math", level: "International", suitableFor: "G10-G12" },
  { name: "UKMT-SMC", nameZh: "英国数学高级挑战赛", subject: "Math", level: "International", suitableFor: "G10-G12" },
  { name: "UKMT-BMO", nameZh: "英国数学奥林匹克", subject: "Math", level: "International", suitableFor: "G11-G12" },
  { name: "HiMCM", nameZh: "美国高中数学建模竞赛", subject: "Math", level: "International", suitableFor: "G10-G12" },
  { name: "STEP", nameZh: "剑桥数学入学考试", subject: "Math", level: "International", suitableFor: "G12" },
  { name: "MAT", nameZh: "牛津数学入学考试", subject: "Math", level: "International", suitableFor: "G12" },
  { name: "IMMC", nameZh: "国际数学建模挑战赛", subject: "Math", level: "International", suitableFor: "G10-G12" },

  // ============ 物理 ============
  { name: "BPhO Round 1", nameZh: "英国物理奥赛 第一轮", subject: "Physics", level: "International", suitableFor: "G10-G12" },
  { name: "BPhO Round 2", nameZh: "英国物理奥赛 第二轮", subject: "Physics", level: "International", suitableFor: "G11-G12" },
  { name: "Physics Bowl", nameZh: "物理碗", subject: "Physics", level: "International", suitableFor: "G10-G12" },
  { name: "SIN", nameZh: "滑铁卢牛顿物理竞赛", subject: "Physics", level: "International", suitableFor: "G10-G12" },
  { name: "PUPC", nameZh: "普林斯顿物理竞赛", subject: "Physics", level: "International", suitableFor: "G11-G12" },
  { name: "JPC", nameZh: "英国初级物理挑战赛", subject: "Physics", level: "International", suitableFor: "G9-G10" },
  { name: "IPC", nameZh: "英国中级物理挑战赛", subject: "Physics", level: "International", suitableFor: "G10-G11" },
  { name: "SPC", nameZh: "英国高级物理挑战赛", subject: "Physics", level: "International", suitableFor: "G11-G12" },

  // ============ 化学 ============
  { name: "UKChO", nameZh: "英国化学奥林匹克", subject: "Chemistry", level: "International", suitableFor: "G10-G12" },
  { name: "CCC", nameZh: "加拿大化学竞赛", subject: "Chemistry", level: "International", suitableFor: "G9-G11" },
  { name: "CCO", nameZh: "加拿大化学奥林匹克", subject: "Chemistry", level: "International", suitableFor: "G10-G12" },
  { name: "USNCO", nameZh: "美国国家化学奥林匹克", subject: "Chemistry", level: "International", suitableFor: "G10-G12" },
  { name: "JCCO", nameZh: "加拿大初级化学奥林匹克", subject: "Chemistry", level: "International", suitableFor: "G9-G10" },

  // ============ 生物 ============
  { name: "BBO", nameZh: "英国生物奥林匹克", subject: "Biology", level: "International", suitableFor: "G11-G12" },
  { name: "USABO", nameZh: "美国生物奥林匹克", subject: "Biology", level: "International", suitableFor: "G11-G12" },
  { name: "Brain Bee", nameZh: "脑科学竞赛", subject: "Biology", level: "International", suitableFor: "G9-G12" },

  // ============ 经济 & 商科 ============
  { name: "NEC DR", nameZh: "全美经济学挑战赛 DR组", subject: "Economics", level: "International", suitableFor: "G10-G11" },
  { name: "NEC AS", nameZh: "全美经济学挑战赛 AS组", subject: "Economics", level: "International", suitableFor: "G11-G12" },
  { name: "IEO", nameZh: "国际经济学奥林匹克", subject: "Economics", level: "International", suitableFor: "G9-G12" },
  { name: "LSE Economics Essay Competition", nameZh: "LSE 经济论文竞赛", subject: "Economics", level: "International", suitableFor: "G11-G12" },
  { name: "Marshall Society Essay Competition", nameZh: "马歇尔学会经济论文竞赛", subject: "Economics", level: "International", suitableFor: "G10-G12" },
  { name: "RES Young Economist of the Year", nameZh: "皇家经济学会年度青年经济学家", subject: "Economics", level: "International", suitableFor: "G11-G12" },
  { name: "IEA Student Essay Competition", nameZh: "IEA 学生论文竞赛", subject: "Economics", level: "International", suitableFor: "G11-G12" },
  { name: "John Locke (Economics)", nameZh: "约翰·洛克论文竞赛 (经济学)", subject: "Economics", level: "International", suitableFor: "G10-G12" },
  { name: "KWHS", nameZh: "沃顿商业投资挑战赛", subject: "Economics", level: "International", suitableFor: "G10-G12" },
  { name: "WGHS", nameZh: "沃顿全球高中投资大赛", subject: "Economics", level: "International", suitableFor: "G10-G12" },
  { name: "FBLA", nameZh: "未来商业领袖挑战", subject: "Economics", level: "International", suitableFor: "G9-G12" },
  { name: "SIC", nameZh: "中学生投资挑战赛", subject: "Economics", level: "International", suitableFor: "G9-G12" },
  { name: "BPA", nameZh: "商业全能挑战", subject: "Economics", level: "International", suitableFor: "G9-G12" },
  { name: "ASDAN Business Simulation", nameZh: "ASDAN 模拟商赛", subject: "Economics", level: "International", suitableFor: "G9-G12" },

  // ============ 计算机 ============
  { name: "USACO", nameZh: "美国计算机奥林匹克", subject: "Computer Science", level: "International", suitableFor: "G9-G12" },
  { name: "ACSL", nameZh: "美国计算机科学联赛", subject: "Computer Science", level: "International", suitableFor: "G9-G12" },
  { name: "IOI", nameZh: "国际信息学奥林匹克", subject: "Computer Science", level: "International", suitableFor: "G10-G12" },
  { name: "CCC", nameZh: "加拿大计算机竞赛", subject: "Computer Science", level: "International", suitableFor: "G9-G12" },

  // ============ 综合 & 写作 ============
  { name: "John Locke", nameZh: "约翰·洛克论文竞赛", subject: "General", level: "International", suitableFor: "G10-G12" },
  { name: "CTB", nameZh: "China Thinks Big 全球创新研究大挑战", subject: "General", level: "International", suitableFor: "G9-G12" },
  { name: "WSC", nameZh: "世界学者杯", subject: "General", level: "International", suitableFor: "G9-G12" },
  { name: "USAD", nameZh: "美国学术十项全能", subject: "General", level: "International", suitableFor: "G9-G12" },
  { name: "ISEF", nameZh: "国际科学与工程大奖赛", subject: "General", level: "International", suitableFor: "G10-G12" },
  { name: "Conrad Challenge", nameZh: "康莱德创新挑战赛", subject: "General", level: "International", suitableFor: "G9-G12" },
  { name: "iGEM", nameZh: "国际基因工程机器大赛", subject: "General", level: "International", suitableFor: "G10-G12" },
];

export const competitionsBySubject = {
  "Math": "数学",
  "Physics": "物理",
  "Chemistry": "化学",
  "Biology": "生物",
  "Economics": "经济 & 商科",
  "Computer Science": "计算机",
  "General": "综合 & 写作",
} as const;

export const levelLabels: Record<string, string> = {
  "SCHOOL": "校级",
  "DISTRICT": "区级",
  "CITY": "市级",
  "PROVINCE": "省级",
  "NATIONAL": "国家级",
  "INTERNATIONAL": "国际级",
};
