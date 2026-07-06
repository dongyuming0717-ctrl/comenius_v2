// 竞赛知识库 — 仅收录中国国际学生可参加的竞赛
// Admission Test (STEP/MAT/TMUA) 已移除，另建入学考试库

export interface CompetitionEntry {
  key: string;
  abbr: string;  // 卡片徽章缩写，2-4个字符
  name: string;
  nameZh: string;
  subject: string;
  level: string;
  organization: string;

  intro: string;
  description: string;

  // 官网
  registrationUrl?: string;

  // 关键时间
  registrationPeriod: string;
  examDates: { label: string; labelZh: string; date: string }[];

  fee?: string;
  language: string;

  // 参赛资格
  eligibility: string;

  // 考试形式
  format: string;
  duration: string;
  scoring: string;

  // 奖项
  awards: string;
  medalCriteria: string;

  // 轮次
  rounds: {
    name: string;
    nameZh: string;
    date: string;
    format: string;
    notes?: string;
  }[];

  // 晋级路径 — 需详细写出每级晋级条件
  qualificationPath: string;

  // 考纲
  syllabus: string;

  difficulty: 1 | 2 | 3 | 4 | 5;
  suitableFor: string[];

  // 对申请的价值 — 留空后续补充
  valueInApplication: string;
}

// ═══════════════════════════════════════════════
// 数学
// ═══════════════════════════════════════════════

const AMC10: CompetitionEntry = {
  key: "amc10",
  abbr: "AM10",
  name: "AMC 10",
  nameZh: "美国数学竞赛 AMC 10",
  subject: "Math",
  level: "进阶",
  organization: "MAA (Mathematical Association of America)",
  intro: "美国数学协会 MAA 主办，面向 10 年级及以下学生。AMC 10 成绩优异者可晋级 AIME。Distinguished Honor Roll (前 1%) 是美本理工科申请的硬通货。",
  description: "AMC 10 是 75 分钟 25 道单选题，满分 150 分。内容覆盖初中至高一代数、几何、数论、组合，不含微积分。每年 A/B 两卷，取最高分。中国学生可通过 ASDAN 参加。",
  registrationUrl: "https://www.seedasdan.org/amc/",
  registrationPeriod: "每年 9 月 – 10 月（通过 ASDAN 或学校考点）",
  examDates: [
    { label: "AMC 10 A", labelZh: "A 卷", date: "2026-11-11" },
    { label: "AMC 10 B", labelZh: "B 卷", date: "2026-11-17" },
  ],
  fee: "约 150 RMB（ASDAN）",
  language: "英文（中国大陆有中文翻译版本）",
  eligibility: "10 年级及以下，且考试日不满 17.5 岁。",
  format: "75 分钟，25 道单选题。",
  duration: "75 分钟",
  scoring: "答对 +6 分，不答 +1.5 分，答错 0 分。满分 150。",
  awards: "Distinguished Honor Roll (DHR, 前 1%)；Honor Roll (HR, 前 5%)；Achievement Roll (低年级高分)。",
  medalCriteria: "DHR 通常 ≥120 分（约前 1%）。HR 通常 ≥100 分（约前 5%）。晋级 AIME 线通常 95–105 分（取 A/B 卷较高分）。",
  rounds: [
    { name: "AMC 10 A", nameZh: "A 卷", date: "每年 11 月", format: "75 分钟，25 道选择题，满分 150" },
    { name: "AMC 10 B", nameZh: "B 卷", date: "每年 11 月", format: "75 分钟，25 道选择题，满分 150" },
  ],
  qualificationPath: `AMC 10 是独立竞赛，无先决条件，直接通过 ASDAN 或学校考点报名。
晋级 AIME 的条件：AMC 10 成绩达到当年度 AIME 晋级线（取 A/B 卷较高分）。晋级线每年浮动，通常 95–105 分（约前 2.5%）。
AIME 为邀请制，不可直接报名。AMC 10 成绩约在考后 4-6 周公布，晋级者会收到 AIME 邀请。
注意：AMC 10 的 DHR 和 HR 奖项与 AIME 晋级是两套独立标准 — 奖项只看排名百分比，晋级只看绝对分数。`,
  syllabus: "初中至高一代数、几何、数论、组合。不含微积分。",
  difficulty: 3,
  suitableFor: ["G8", "G9", "G10"],
  valueInApplication: "",
};

const AMC12: CompetitionEntry = {
  key: "amc12",
  abbr: "AM12",
  name: "AMC 12",
  nameZh: "美国数学竞赛 AMC 12",
  subject: "Math",
  level: "进阶",
  organization: "MAA (Mathematical Association of America)",
  intro: "AMC 12 面向 12 年级及以下学生，相比 AMC 10 增加三角函数、复数、对数、圆锥曲线。前 5% 可晋级 AIME。MIT 等院校申请表中专门有 AMC/AIME 成绩填写栏。",
  description: "AMC 12 是 75 分钟 25 道单选题，满分 150 分。内容比 AMC 10 更深，增加三角函数、复数、对数、圆锥曲线。每年 A/B 两卷，中国学生通过 ASDAN 参加。",
  registrationUrl: "https://www.seedasdan.org/amc/",
  registrationPeriod: "每年 9 月 – 10 月（通过 ASDAN 或学校考点）",
  examDates: [
    { label: "AMC 12 A", labelZh: "A 卷", date: "2026-11-11" },
    { label: "AMC 12 B", labelZh: "B 卷", date: "2026-11-17" },
  ],
  fee: "约 150 RMB（ASDAN）",
  language: "英文（中国大陆有中文翻译版本）",
  eligibility: "12 年级及以下，且考试日不满 19.5 岁。",
  format: "75 分钟，25 道单选题。",
  duration: "75 分钟",
  scoring: "答对 +6 分，不答 +1.5 分，答错 0 分。满分 150。",
  awards: "Distinguished Honor Roll (DHR, 前 1%)；Honor Roll (HR, 前 5%)；Achievement Roll。",
  medalCriteria: "DHR 通常 ≥130 分（约前 1%）。HR 通常 ≥100 分（约前 5%）。晋级 AIME 线通常 90–100 分（取 A/B 卷较高分）。",
  rounds: [
    { name: "AMC 12 A", nameZh: "A 卷", date: "每年 11 月", format: "75 分钟，25 道选择题，满分 150" },
    { name: "AMC 12 B", nameZh: "B 卷", date: "每年 11 月", format: "75 分钟，25 道选择题，满分 150" },
  ],
  qualificationPath: `AMC 12 是独立竞赛，无先决条件，直接通过 ASDAN 或学校考点报名。
晋级 AIME 的条件：AMC 12 成绩达到当年度 AIME 晋级线（取 A/B 卷较高分）。晋级线每年浮动，通常 90–100 分（约前 5%）。
注意：AMC 12 的晋级线通常低于 AMC 10（因为 AMC 12 题目更难），但两条路径晋级后参加的是同一场 AIME。
AIME 为邀请制，不可直接报名。成绩约考后 4-6 周公布。`,
  syllabus: "高中代数、几何、数论、组合、三角函数、复数、对数、圆锥曲线。不含微积分。",
  difficulty: 3,
  suitableFor: ["G10", "G11", "G12"],
  valueInApplication: "",
};

const AIME: CompetitionEntry = {
  key: "aime",
  abbr: "AIME",
  name: "AIME",
  nameZh: "美国数学邀请赛 AIME",
  subject: "Math",
  level: "高阶",
  organization: "MAA (Mathematical Association of America)",
  intro: "AIME (American Invitational Mathematics Examination) 是 AMC 10/12 的晋级赛，邀请制，不可直接报名。中国大陆学生参加 AIME II。AIME 入围本身就是极强的学术证明。",
  description: "AIME 是 3 小时 15 道填空题（答案 000–999），满分 15 分。AMC 10 前 2.5% 或 AMC 12 前 5% 自动获邀。中国大陆学生只能参加 AIME II（AIME I 仅限美国本土）。AIME 7+ 分是优秀水平，10+ 分极其出色。",
  registrationUrl: "https://www.seedasdan.org/amc/",
  registrationPeriod: "无需单独报名 — AMC 10/12 成绩公布后自动邀请。中国大陆学生由 ASDAN 通知 AIME II 考试安排。",
  examDates: [
    { label: "AIME II 2027", labelZh: "AIME II（中国学生）", date: "2027-02-15" },
  ],
  fee: "由 AMC 报名费覆盖（AIME 本身不另收费）",
  language: "英文",
  eligibility: "由 AMC 10 前 2.5% 或 AMC 12 前 5% 成绩自动邀请。不可直接报名。中国大陆学生参加 AIME II。",
  format: "3 小时，15 道填空题。答案均为 000–999 之间的整数。需写出推导过程（虽不评分，但建议保留草稿）。",
  duration: "180 分钟",
  scoring: "答对 +1 分，答错或不答 0 分。满分 15 分。无部分分。",
  awards: "Certificate of Excellence（7+ 分）；Certificate of Achievement（参与证明）。",
  medalCriteria: "7+ 分为优秀水平（约前 30% 的 AIME 参赛者）。10+ 分非常出色（约前 10%）。12+ 分极为罕见。",
  rounds: [
    { name: "AIME II", nameZh: "AIME II", date: "每年 2 月", format: "3 小时，15 道填空题，满分 15" },
  ],
  qualificationPath: `不可直接报名。晋级路径：
1. 参加 AMC 10（成绩 ≥ 当年 AIME 晋级线，通常 95–105）或 AMC 12（成绩 ≥ 晋级线，通常 90–100）
2. AMC 成绩约 4-6 周公布，达线者自动收到 AIME 邀请
3. 中国大陆学生被分配参加 AIME II

后续说明：AIME 成绩 + AMC 成绩加权计算 USAMO Index（= AMC 分数 + 10 × AIME 分数）。USAMO 及之后的选拔（USAMO → MOSP → IMO Team）仅限美国公民/永久居民，中国国际学生不可参加。因此对中国学生而言，AIME 是 AMC 体系的终点。`,
  syllabus: "高中竞赛数学全部领域：代数、几何、数论、组合、三角函数。难度远超 AMC，题目设计精巧，强调洞察力而非计算量。",
  difficulty: 5,
  suitableFor: ["G9", "G10", "G11", "G12"],
  valueInApplication: "",
};

const SMC: CompetitionEntry = {
  key: "smc",
  abbr: "SMC",
  name: "SMC — Senior Mathematical Challenge",
  nameZh: "英国高级数学挑战赛 SMC",
  subject: "Math",
  level: "进阶",
  organization: "UKMT (United Kingdom Mathematics Trust)",
  intro: "UKMT 主办的英国规模最大的高中数学竞赛。SMC 高分者可获邀参加 BMO Round 1。对牛剑数学/CS 申请有重要加分。中国学生通过 ASDAN 参加。",
  description: "SMC 是 90 分钟 25 道选择题，面向 Y12-Y13 (G11-G12)。UKMT 每年有超 70 万学生参加各等级竞赛。SMC 是 UKMT 体系最高级别的挑战赛（高于 JMC 和 IMC），前约 1000 名获邀参加 BMO Round 1。",
  registrationUrl: "https://www.seedasdan.org/ukmt/",
  registrationPeriod: "每年 9 月（通过 ASDAN 或 UKMT 合作学校）",
  examDates: [
    { label: "SMC 2026", labelZh: "SMC 考试", date: "2026-10-06" },
  ],
  fee: "约 200 RMB（ASDAN）",
  language: "英文",
  eligibility: "Y12–Y13（英格兰体系，相当于 G11–G12）。中国学生以国际考生身份参加，无年级硬性限制。",
  format: "90 分钟，25 道选择题。",
  duration: "90 分钟",
  scoring: "答对 +4 分，不答 0 分，答错 -1 分。起始分 25 分（即每题最初视为正确），满分 125 分。这种计分方式鼓励学生不盲目猜测。",
  awards: "Gold（前 10%）；Silver（前 20%）；Bronze（前 30%）。此外 UKMT 会评选 \"Best in School\" 和 \"Best in Year\"。",
  medalCriteria: "Gold 约前 10%（通常 85+ 分）。前约 1000 名获邀参加 BMO Round 1（分数线每年浮动，通常约 95–100 分）。",
  rounds: [
    { name: "SMC", nameZh: "SMC 考试", date: "每年 10 月", format: "90 分钟，25 道选择题" },
  ],
  qualificationPath: `直接通过 ASDAN 或 UKMT 合作学校报名，无先决条件。

SMC 成绩前约 1000 名（通常需要 95–100 分以上）获邀参加 BMO Round 1。BMO Round 1 为邀请制，不可直接报名。邀请在 SMC 成绩公布后（约 11 月初）由 UKMT 发出。

BMO Round 2 仅限英国在读学生（需英国学籍），中国国际学生通常止步于 BMO Round 1。

注意区分 UKMT 体系的其他级别：JMC (Junior, Y8及以下) 和 IMC (Intermediate, Y11及以下) 是更低年龄段的挑战赛，中国学生参与较少，不在此收录。`,
  syllabus: "A-Level 数学 + 逻辑推理。代数、几何、数论、组合。难度高于课内但低于 BMO。",
  difficulty: 3,
  suitableFor: ["G10", "G11", "G12"],
  valueInApplication: "",
};

const BMOR1: CompetitionEntry = {
  key: "bmo1",
  abbr: "BMO1",
  name: "BMO Round 1",
  nameZh: "英国数学奥赛第一轮 BMO1",
  subject: "Math",
  level: "高阶",
  organization: "UKMT (United Kingdom Mathematics Trust)",
  intro: "英国最高水平的高中数学竞赛之一。3.5 小时完成 6 道证明题，需完整推理过程。由 SMC 高分者获邀参加。BMO1 Distinction 对牛剑数学系申请是决定性加分。",
  description: "BMO Round 1 是 3.5 小时 6 道证明题，每题 10 分，满分 60 分。与 AMC/AIME 的选择题/填空题不同，BMO 要求写出完整的逻辑推理过程，按步骤给分。中国学生必须先通过 SMC 获邀，不可直接报名。",
  registrationUrl: "https://www.seedasdan.org/ukmt/",
  registrationPeriod: "无需单独报名 — SMC 成绩前约 1000 名自动获 UKMT 邀请。中国学生通过 ASDAN 收到邀请后确认参加。",
  examDates: [
    { label: "BMO Round 1 2026", labelZh: "BMO1", date: "2026-11-19" },
  ],
  fee: "由 SMC 报名费覆盖",
  language: "英文",
  eligibility: "由 SMC 成绩自动邀请，不可直接报名。",
  format: "3.5 小时，6 道证明题。需写出完整推理过程，只有最终答案没有推导步骤不得分。",
  duration: "210 分钟",
  scoring: "每题 10 分，按推理步骤和逻辑完整性给分。满分 60 分。即使最终答案错误，正确的推理步骤也可能获得部分分数。",
  awards: "Certificate of Distinction（前 25%，通常 30+/60）；Certificate of Merit；参与证书。",
  medalCriteria: "Distinction 通常 ≥30 分（前 25%）。40+ 分是非常出色的成绩。BMO1 前约 100 名晋级 BMO Round 2（仅限英国学籍学生）。",
  rounds: [
    { name: "BMO Round 1", nameZh: "BMO1", date: "每年 11 月", format: "3.5 小时，6 道证明题，每题 10 分" },
  ],
  qualificationPath: `不可直接报名。晋级路径：
1. 参加 SMC（每年 10 月），成绩达到前约 1000 名（通常 95–100+ 分）
2. 11 月初收到 UKMT 发出的 BMO1 邀请
3. 11 月中参加 BMO Round 1

后续说明：BMO Round 2 的晋级条件是 BMO1 前约 100 名，但 BMO2 仅限英国学籍学生参加。之后的 IMO 集训营及 IMO 代表队选拔仅限英国公民。因此对中国国际学生而言，BMO1 是 UKMT 体系的终点。

BMO1 Distinction（≥30 分）对牛剑数学/CS 申请是非常有力的学术证明。`,
  syllabus: "代数、几何、数论、组合、不等式、函数方程。难度接近 IMO 范围。需要严谨的证明写作能力，而非快速计算。",
  difficulty: 5,
  suitableFor: ["G11", "G12"],
  valueInApplication: "",
};

const EUCLID: CompetitionEntry = {
  key: "euclid",
  abbr: "EUCL",
  name: "Euclid Mathematics Contest",
  nameZh: "滑铁卢欧几里得数学竞赛",
  subject: "Math",
  level: "进阶",
  organization: "University of Waterloo (CEMC)",
  intro: "滑铁卢大学主办的全球性数学竞赛。Euclid 成绩在加拿大大学申请中含金量极高，滑铁卢数学/CS/工程申请者几乎必备。Honour Roll（前 25%）对录取至关重要。",
  description: "Euclid 是 2.5 小时 10 道大题（部分含多小问），满分 100 分。需要写出完整解题过程，过程分占总分的很大比重。滑铁卢大学申请表格中专门要求填写 Euclid 成绩。",
  registrationUrl: "https://cemc.uwaterloo.ca/contests/euclid.html",
  registrationPeriod: "每年 1 月 – 3 月（通过学校或 ASDAN）",
  examDates: [
    { label: "Euclid 2027", labelZh: "Euclid 考试", date: "2027-04-01" },
  ],
  fee: "约 200 RMB（ASDAN）",
  language: "英文",
  eligibility: "12 年级及以下。建议 G10–G12 参加。无其他限制。",
  format: "2.5 小时，10 道大题，部分含多小问。需写出完整解题过程（partial credit 给分）。",
  duration: "150 分钟",
  scoring: "每题 10 分，满分 100 分。过程分很重要 — 即使答案错误，正确的推理步骤也可得分。",
  awards: "Certificate of Distinction（前 25%）；Honour Roll（按地区和学校进一步细分）；学校奖牌。",
  medalCriteria: "80+ 分通常进入 Honour Roll。65+ 分可获 Certificate of Distinction。",
  rounds: [
    { name: "Euclid", nameZh: "欧几里得竞赛", date: "每年 4 月", format: "2.5 小时，10 道题" },
  ],
  qualificationPath: "无晋级体系。直接通过学校或 ASDAN 报名。每年一次考试，成绩直接作为最终结果。",
  syllabus: "代数、解析几何、三角函数、指数对数、数列、组合、概率、数论基础。接近 A-Level 数学范围。",
  difficulty: 3,
  suitableFor: ["G10", "G11", "G12"],
  valueInApplication: "",
};

// ═══════════════════════════════════════════════
// 物理
// ═══════════════════════════════════════════════

const IPC: CompetitionEntry = {
  key: "ipc",
  abbr: "IPC",
  name: "IPC — Intermediate Physics Challenge",
  nameZh: "英国中级物理挑战赛 IPC",
  subject: "Physics",
  level: "入门",
  organization: "University of Oxford (Department of Physics)",
  intro: "牛津大学物理系主管的 BPhO 体系入门级竞赛，面向 G9–G10 学生。是后续 SPC 的跳板。中国学生可通过 ASDAN 参加。",
  description: "IPC 是 1 小时的物理竞赛，包含选择题和简答题。内容覆盖 GCSE/IGCSE 物理核心领域。成绩优异者获 Gold/Silver/Bronze。是学生物理竞赛旅程的理想起点，难度适中。",
  registrationUrl: "https://www.seedasdan.org/bpho/",
  registrationPeriod: "每年 12 月 – 次年 2 月（通过 ASDAN）",
  examDates: [
    { label: "IPC 2027", labelZh: "IPC 考试", date: "2027-02-15" },
  ],
  fee: "约 200 RMB（ASDAN）",
  language: "英文",
  eligibility: "G9–G10 学生。中国学生通过 ASDAN 以国际考生身份参加。无先决条件。",
  format: "1 小时，选择题 + 简答题。",
  duration: "60 分钟",
  scoring: "满分约 50–60 分。Gold/Silver/Bronze 按比例划定。",
  awards: "Gold（前 10–15%）；Silver；Bronze。",
  medalCriteria: "Gold 约前 10–15%。具体分数线每年浮动。",
  rounds: [
    { name: "IPC", nameZh: "中级物理挑战赛", date: "每年 2–3 月", format: "1 小时，选择题 + 简答题" },
  ],
  qualificationPath: "直接通过 ASDAN 报名，无先决条件。IPC 之后可继续参加 SPC（需下一年度升至 G10–G11）。IPC 本身不直接产生晋级 — 它是独立的入门赛。",
  syllabus: "GCSE/IGCSE 物理：力学、电学、波、热物理、核物理基础。",
  difficulty: 2,
  suitableFor: ["G9", "G10"],
  valueInApplication: "",
};

const SPC: CompetitionEntry = {
  key: "spc",
  abbr: "SPC",
  name: "SPC — Senior Physics Challenge",
  nameZh: "英国高级物理挑战赛 SPC",
  subject: "Physics",
  level: "进阶",
  organization: "University of Oxford (Department of Physics)",
  intro: "牛津物理系主管，面向 G10–G11 学生。SPC 是参加 BPhO Round 1 的必经之路 — BPhO 体系规定必须先通过 SPC 才能晋级 R1。前 500–600 名获邀。",
  description: "SPC 是 1 小时的物理竞赛，内容覆盖 A-Level/AS 物理。必须先通过 SPC 才能参加 BPhO Round 1，这是 BPhO 体系的关键规则。中国学生可通过 ASDAN 参加。SPC 本身有 Gold/Silver/Bronze 奖项。",
  registrationUrl: "https://www.seedasdan.org/bpho/",
  registrationPeriod: "每年 12 月 – 次年 3 月（通过 ASDAN）",
  examDates: [
    { label: "SPC 2027", labelZh: "SPC 考试", date: "2027-03-15" },
  ],
  fee: "约 200 RMB（ASDAN）",
  language: "英文",
  eligibility: "G10–G11 学生。中国学生通过 ASDAN 以国际考生身份参加。不要求先参加 IPC。",
  format: "1 小时，选择题 + 简答题。",
  duration: "60 分钟",
  scoring: "满分约 50–60 分。按比例划定 Gold/Silver/Bronze。",
  awards: "Gold（前 10–15%）；Silver；Bronze。",
  medalCriteria: "Gold 约前 10–15%。前 500–600 名获邀参加 BPhO Round 1（具体分数线每年公布）。",
  rounds: [
    { name: "SPC", nameZh: "SPC 考试", date: "每年 3–5 月", format: "1 小时，选择题 + 简答题" },
  ],
  qualificationPath: `直接通过 ASDAN 报名，不要求先参加 IPC。

晋级 BPhO Round 1 的条件：
1. 参加 SPC（每年 3–5 月），成绩进入前 500–600 名
2. BPhO R1 在同年 11 月举行 — 这意味着学生需先考 SPC（3-5月），成绩公布后（约6-7月）确认是否晋级，再备考同年 11 月的 R1
3. ⚠️ 这是 BPhO 体系的核心规则：不能跳过 SPC 直接报名 BPhO R1

对 G11 学生的时间线：同年春季考 SPC → 夏季出结果 → 秋季考 BPhO R1。`,
  syllabus: "A-Level/AS 物理：力学、电学、波、热物理、核物理、粒子物理基础。",
  difficulty: 3,
  suitableFor: ["G10", "G11"],
  valueInApplication: "",
};

const BPhOR1: CompetitionEntry = {
  key: "bpho_r1",
  abbr: "BPR1",
  name: "BPhO Round 1",
  nameZh: "英国物理奥赛第一轮 BPhO R1",
  subject: "Physics",
  level: "高阶",
  organization: "University of Oxford (Department of Physics)",
  intro: "英国最高水平的高中物理竞赛，由牛津大学物理系主管。2 小时 40 分钟解答题，需完整推理过程。对牛剑物理/工程/自然科学申请含金量极高。必须先通过 SPC 晋级。",
  description: "BPhO R1 是 2 小时 40 分钟约 15–20 道解答题，全部需要写出推理过程。内容覆盖力学、电磁学、热力学、光学、现代物理。中国学生必须先参加 SPC 并达到晋级线才能参加。",
  registrationUrl: "https://www.seedasdan.org/bpho/",
  registrationPeriod: "每年 9–10 月（需先通过同年 SPC 晋级。不可直接报名）",
  examDates: [
    { label: "BPhO R1 2026", labelZh: "BPhO 第一轮", date: "2026-11-06" },
  ],
  fee: "约 300 RMB（ASDAN）",
  language: "英文",
  eligibility: "由 SPC 成绩自动邀请（SPC 前 500–600 名）。不可直接报名。G11–G12 学生为主。",
  format: "2 小时 40 分钟，约 15–20 道解答题，全部需写出完整推理过程。",
  duration: "160 分钟",
  scoring: "满分 100 分。按步骤给分。奖项分级：Top Gold (80+), Gold (65–79), Silver (50–64), Bronze I (35–49), Bronze II (20–34)。",
  awards: "Top Gold（前 5–8%）；Gold（前 15–20%）；Silver；Bronze I；Bronze II。",
  medalCriteria: "Top Gold 通常 ≥80 分（前 5–8%）。Gold 通常 ≥65 分（前 15–20%）。",
  rounds: [
    { name: "BPhO Round 1", nameZh: "BPhO R1", date: "每年 11 月", format: "2 小时 40 分钟，约 15–20 道解答题" },
  ],
  qualificationPath: `不可直接报名。晋级路径：
1. 参加 SPC（每年 3–5 月），成绩进入前 500–600 名
2. 同年 6–7 月收到晋级通知
3. 9–10 月确认参加 BPhO R1
4. 11 月参加考试

后续说明：BPhO Round 2 的晋级条件是 R1 前约 100 名，但 R2 仅限英国学籍学生参加。之后的 IPhO 集训营及代表队选拔仅限英国公民。因此对中国国际学生而言，BPhO R1 是 BPhO 体系的终点。

⚠️ 关键提醒：G11 学生必须在同一年先通过 SPC（3-5月）再考 R1（11月）。错过 SPC 意味着错过当年及下一年（G12 时）的 R1 机会，因为 R1 在学年上半段。`,
  syllabus: "A-Level 物理全部 + 部分大学一年级物理。力学、电磁学、热力学、波动光学、核物理、天体物理基础。",
  difficulty: 5,
  suitableFor: ["G11", "G12"],
  valueInApplication: "",
};

const PHYSICS_BOWL: CompetitionEntry = {
  key: "physics_bowl",
  abbr: "PHB",
  name: "Physics Bowl",
  nameZh: "美国物理杯 Physics Bowl",
  subject: "Physics",
  level: "进阶",
  organization: "AAPT (American Association of Physics Teachers)",
  intro: "美国最具影响力的高中物理竞赛。45 分钟 40 道选择题，考验解题速度和精度。Division 1（基础）和 Division 2（高级）可选。中国学生通过 ASDAN 参加。",
  description: "Physics Bowl 是快速答题竞赛，45 分钟 40 道选择题，平均每题仅 67 秒。Division 1 面向初学物理者，Division 2 面向有更多物理背景的学生。考察的不仅是物理知识，更是解题速度和精度。",
  registrationUrl: "https://www.seedasdan.org/physicsbowl/",
  registrationPeriod: "每年 2 月 – 3 月（通过 ASDAN）",
  examDates: [
    { label: "Physics Bowl 2027", labelZh: "Physics Bowl", date: "2027-03-25" },
  ],
  fee: "约 200 RMB（ASDAN）",
  language: "英文",
  eligibility: "高中学生。Division 1：初学物理。Division 2：有进阶物理基础。自选分组。",
  format: "45 分钟，40 道选择题。涵盖力学、电磁学、热学、光学、现代物理。",
  duration: "45 分钟",
  scoring: "答对 +1 分，不答/答错不扣分。满分 40 分。",
  awards: "全国 Top 10；Regional Winner；Division Top Scorer。",
  medalCriteria: "30+ 分通常可进入全国前 10%。D1 平均分约 15–18；D2 平均分约 16–20。",
  rounds: [
    { name: "Physics Bowl", nameZh: "物理杯", date: "每年 3–4 月", format: "45 分钟，40 道选择题" },
  ],
  qualificationPath: "无晋级体系。直接通过 ASDAN 报名。每年一次考试。选择 D1 或 D2 后不可更改。",
  syllabus: "AP Physics 1/2/C 级别内容。力学、电磁学、波动、热物理、核物理。",
  difficulty: 3,
  suitableFor: ["G9", "G10", "G11"],
  valueInApplication: "",
};

// ═══════════════════════════════════════════════
// 化学
// ═══════════════════════════════════════════════

const UKCHO: CompetitionEntry = {
  key: "ukcho",
  abbr: "UKCh",
  name: "UKChO",
  nameZh: "英国化学奥林匹克竞赛 UKChO",
  subject: "Chemistry",
  level: "高阶",
  organization: "Royal Society of Chemistry (RSC)",
  intro: "英国皇家化学学会主办的英国最高级别中学化学竞赛。Round 1 对全球开放，中国学生可通过 ASDAN 参加。对牛剑化学/自然科学申请是顶级加分。",
  description: "UKChO Round 1 是 2 小时约 5–6 道综合性大题，涉及无机化学、有机化学、物理化学、分析化学。题目风格接近大学预科水平，通常围绕一个真实场景（如某药物合成路线）展开多问。",
  registrationUrl: "https://www.seedasdan.org/ukcho/",
  registrationPeriod: "每年 10 月 – 12 月（通过 ASDAN）",
  examDates: [
    { label: "UKChO 2027", labelZh: "UKChO Round 1", date: "2027-01-20" },
  ],
  fee: "约 300 RMB（ASDAN）",
  language: "英文",
  eligibility: "无限制，全球学生均可参加 Round 1。中国学生通过 ASDAN 报名。",
  format: "2 小时解答题。约 5–6 道综合性大题，通常围绕真实化学场景展开。",
  duration: "120 分钟",
  scoring: "满分约 60–80 分。Gold 约 25–35 分；Silver 约 18–24 分；Bronze 约 12–17 分。分数线每年波动较大。",
  awards: "Gold（前 8–10%）；Silver；Bronze。",
  medalCriteria: "Gold 约前 8–10%，通常 25+ 分即可。分数线因年份和试卷难度波动。",
  rounds: [
    { name: "UKChO Round 1", nameZh: "第一轮", date: "每年 1 月", format: "2 小时，约 5–6 道大题" },
  ],
  qualificationPath: `Round 1 直接通过 ASDAN 报名，无先决条件。

后续说明：UKChO Round 2 的晋级条件是 R1 前约 30 名，但 R2 仅限英国学籍学生参加。之后的 IChO 集训营及代表队选拔仅限英国公民。因此对中国国际学生而言，UKChO Round 1 是终点。`,
  syllabus: "A-Level 化学 + 进阶有机化学、物理化学。涉及 NMR 解析、反应机理、热力学计算。",
  difficulty: 4,
  suitableFor: ["G10", "G11", "G12"],
  valueInApplication: "",
};

const CCC_HEM: CompetitionEntry = {
  key: "ccc",
  abbr: "CCC",
  name: "CCC — Canadian Chemistry Contest",
  nameZh: "加拿大化学竞赛 CCC",
  subject: "Chemistry",
  level: "进阶",
  organization: "Chemical Institute of Canada (CIC)",
  intro: "加拿大全国性化学竞赛，60 分钟 25 道选择题。成绩被加拿大名校和美国大学认可。中国学生可通过 ASDAN 参加。",
  description: "CCC 是 60 分钟 25 道选择题，满分 25 分。内容覆盖加拿大高中化学核心：化学计量学、热化学、化学平衡、酸碱、电化学、有机化学入门。前 10% 获 Certificate of Distinction。",
  registrationUrl: "https://www.seedasdan.org/ccc/",
  registrationPeriod: "每年 2 月 – 3 月（通过 ASDAN）",
  examDates: [
    { label: "CCC 2027", labelZh: "CCC 考试", date: "2027-04-15" },
  ],
  fee: "约 200 RMB（ASDAN）",
  language: "英文",
  eligibility: "高中学生，无年级限制。中国学生通过 ASDAN 以国际考生身份参加。",
  format: "60 分钟，25 道选择题。",
  duration: "60 分钟",
  scoring: "每题 1 分，满分 25 分。",
  awards: "Certificate of Distinction（前 10%）；全国 Top 3%；各赛区奖项。",
  medalCriteria: "20+ 分通常进入全国前 10%。",
  rounds: [
    { name: "CCC", nameZh: "CCC 考试", date: "每年 4 月", format: "60 分钟，25 道选择题" },
  ],
  qualificationPath: `直接通过 ASDAN 报名，无先决条件。

后续说明：CCC 前 10% 的加拿大籍学生可晋级 CCO (Canadian Chemistry Olympiad)。CCO 仅限加拿大学生参加。对中国国际学生而言，CCC 本身即为最终竞赛。`,
  syllabus: "加拿大高中化学：化学计量学、热化学、化学平衡、酸碱、电化学、有机化学入门。",
  difficulty: 3,
  suitableFor: ["G9", "G10", "G11"],
  valueInApplication: "",
};

// ═══════════════════════════════════════════════
// 生物
// ═══════════════════════════════════════════════

const BBO: CompetitionEntry = {
  key: "bbo",
  abbr: "BBO",
  name: "BBO",
  nameZh: "英国生物奥林匹克 BBO",
  subject: "Biology",
  level: "高阶",
  organization: "Royal Society of Biology (RSB)",
  intro: "英国皇家生物学会主办，英国最高级别的中学生物竞赛。2 小时约 90 道题，从分子生物学到生态学全覆盖。中国学生通过 ASDAN 参加。",
  description: "BBO 是 2 小时约 90 道题（选择题、判断题、填空题），内容覆盖 A-Level 生物学全部领域并延伸至大学入门知识。Gold 约前 5–7%。对生物/医学/生命科学申请非常有说服力。",
  registrationUrl: "https://www.seedasdan.org/bbo/",
  registrationPeriod: "每年 1 月 – 3 月（通过 ASDAN）",
  examDates: [
    { label: "BBO 2027", labelZh: "BBO 考试", date: "2027-04-10" },
  ],
  fee: "约 300 RMB（ASDAN）",
  language: "英文",
  eligibility: "高中学生（通常 G10–G12）。中国学生通过 ASDAN 参加。",
  format: "2 小时，约 90 道题（选择题 + 判断题 + 填空题）。",
  duration: "120 分钟",
  scoring: "满分约 140–160 分。Gold/Silver/Bronze 按比例划定。",
  awards: "Gold（前 5–7%）；Silver；Bronze；Highly Commended；Commended。",
  medalCriteria: "Gold 约前 5–7%，分数线约 55–65%（因年份波动）。",
  rounds: [
    { name: "BBO", nameZh: "BBO 考试", date: "每年 4 月", format: "2 小时，约 90 道题" },
  ],
  qualificationPath: `直接通过 ASDAN 报名，无先决条件。

后续说明：BBO 成绩前 16 名的英国学生入选 IBO 代表队选拔。此阶段仅限英国公民。对中国国际学生而言，BBO 本身即为最终竞赛。`,
  syllabus: "A-Level 生物学 + 大学入门：细胞生物学、遗传学、生理学、生态学、进化论、分子生物学。",
  difficulty: 4,
  suitableFor: ["G10", "G11", "G12"],
  valueInApplication: "",
};

const USABO: CompetitionEntry = {
  key: "usabo",
  abbr: "USAB",
  name: "USABO",
  nameZh: "美国生物奥林匹克 USABO",
  subject: "Biology",
  level: "高阶",
  organization: "Center for Excellence in Education (CEE)",
  intro: "美国最具声望的中学生物竞赛。难度覆盖大学一/二年级生物学。中国学生可通过 ASDAN 参加国际版。对美本 Pre-Med/Biology 申请是顶级学术证明。",
  description: "USABO 考试难度极高，对英语阅读速度和生物学词汇量要求极高。中国学生参加国际版（与 USABO Open 同难度）。内容覆盖分子生物学、细胞生物学、遗传学、生理学、生态学、进化、生物化学。",
  registrationUrl: "https://www.seedasdan.org/usabo/",
  registrationPeriod: "每年 11 月 – 次年 1 月（通过 ASDAN）",
  examDates: [
    { label: "USABO 2027", labelZh: "USABO 考试", date: "2027-02-06" },
  ],
  fee: "约 300 RMB（ASDAN）",
  language: "英文",
  eligibility: "高中学生（G10–G12）。中国学生通过 ASDAN 参加国际版本。",
  format: "50 分钟，50 道选择题。难度超 A-Level/AP Biology。",
  duration: "50 分钟",
  scoring: "50 题选择题，满分 50 分。",
  awards: "Gold（前 10–15%）；Silver；Bronze；Honorable Mention。",
  medalCriteria: "Gold 约前 10–15%。具体分数线每年波动。",
  rounds: [
    { name: "USABO", nameZh: "USABO 考试", date: "每年 2 月", format: "50 分钟，50 道选择题" },
  ],
  qualificationPath: `直接通过 ASDAN 报名（国际版），无先决条件。

后续说明：美国本土的 USABO 后续选拔（Semifinal → Final → IBO Team）仅限美国公民/永久居民。中国国际学生参加的是国际版考试，止步于初赛级别。`,
  syllabus: "大学 1–2 年级生物学：分子生物学、细胞生物学、遗传学、生理学、生态学、进化、生物化学、生物信息学。",
  difficulty: 5,
  suitableFor: ["G11", "G12"],
  valueInApplication: "",
};

const BRAIN_BEE: CompetitionEntry = {
  key: "brain_bee",
  abbr: "BB",
  name: "Brain Bee",
  nameZh: "脑科学大赛 Brain Bee",
  subject: "Biology",
  level: "进阶",
  organization: "International Brain Bee (IBB)",
  intro: "全球性的神经科学竞赛。区域赛 → 全国赛 → 国际赛三级晋级。以 Brain Facts 教材为核心。中国赛区由 China Brain Bee 组委会承办，区域赛每年 1–3 月。",
  description: "Brain Bee 考察脑科学和神经科学知识，涵盖记忆、睡眠、情绪、神经解剖、脑疾病、神经影像、遗传学等。中国赛区分 Regionals → National → International 三级。学习资源以免费 Brain Facts 教材为主，官方不认可任何付费培训。",
  registrationUrl: "https://brainbee.org.cn/",
  registrationPeriod: "中国区：每年 1 月（个人报名窗口约 7 天，学校报名提前截止）",
  examDates: [
    { label: "Regional 2026", labelZh: "区域赛", date: "2026-02" },
    { label: "National 2026", labelZh: "全国赛", date: "2026-04-18" },
    { label: "IBB 2026", labelZh: "国际赛", date: "2026-11-06" },
  ],
  fee: "区域赛约 ¥450 RMB；全国赛约 ¥850 RMB",
  language: "中文（中国区）；英文（国际赛）",
  eligibility: "9–12 年级。Junior 组 (G5–G8) 可参加中国区但不晋级国际赛。",
  format: "区域赛：笔试（选择+简答）+ 标本/影像识别 + 病例诊断。全国赛：类似形式，增加难度。国际赛：全英文笔试+口试。",
  duration: "区域赛约半天；全国赛 2 天；国际赛 5 天。",
  scoring: "笔试 + 口试综合评分。各轮次满分不同。",
  awards: "全国赛：一等奖/二等奖/三等奖。国际赛：个人排名（冠军/亚军/季军）。",
  medalCriteria: "全国赛一等奖约前 10%。每个国家仅 1 名代表（全国冠军）晋级国际赛。",
  rounds: [
    { name: "Regional", nameZh: "区域赛", date: "每年 1–3 月", format: "笔试 + 标本识别 + 病例诊断" },
    { name: "National", nameZh: "全国赛", date: "每年 4 月", format: "笔试 + 口试 + 进阶标本识别" },
    { name: "International", nameZh: "国际赛", date: "每年 11 月", format: "全英文笔试 + 口试（与 SfN 年会同期）" },
  ],
  qualificationPath: `三级晋级制：
1. 区域赛（中国各省）：每年 1–3 月。各省前若干名晋级全国赛。
2. 全国赛：每年 4 月（通常 2 天）。全国冠军（1 名）代表中国参加国际赛。
3. 国际赛：每年 11 月与 Society for Neuroscience 年会同期举行。2026 年为线上形式。

注意：每个国家仅 1 名代表晋级国际赛。全国亚军和季军不晋级。这与 AMC→AIME 的批量晋级模式完全不同 — Brain Bee 的全国赛是淘汰率极高的选拔赛。`,
  syllabus: "以 Brain Facts 教材为核心（免费下载），覆盖：神经解剖学、神经生理学、记忆与学习、睡眠与昼夜节律、情绪与压力、神经疾病（阿尔茨海默、帕金森、癫痫等）、神经影像技术（MRI/fMRI/PET）、神经遗传学。",
  difficulty: 3,
  suitableFor: ["G9", "G10", "G11", "G12"],
  valueInApplication: "",
};

const HOSA: CompetitionEntry = {
  key: "ihosa",
  abbr: "HOSA",
  name: "iHOSA",
  nameZh: "健康与公益未来领袖研习社 iHOSA",
  subject: "Biology",
  level: "进阶",
  organization: "iHOSA China (SKT 代理)",
  intro: "全球超 26 万学生参与的健康科学竞赛，分 ATC（学科测试）、CCE（专业进阶）、BCE（公益实践）三大类。中国区由 SKT 承办，可晋级全球站。",
  description: "iHOSA 前身为 HOSA（生物与健康未来领袖挑战），有 50+ 年历史。三大类别分别适合不同方向的学生：ATC 适合巩固学科基础（生物/化学），CCE 适合医学方向深度学习，BCE 适合公益/传媒方向。中国站每年 3 月在珠海举办。",
  registrationUrl: "https://www.webloom.cn/",
  registrationPeriod: "每年 9 月 – 12 月初（通过 Bloom 平台或学校统一报名）",
  examDates: [
    { label: "Primary 2025", labelZh: "初级站", date: "2025-12-28" },
    { label: "China Finals 2026", labelZh: "中国站", date: "2026-03-20" },
    { label: "Global 2026", labelZh: "全球站", date: "2026-06-18" },
  ],
  fee: "约 ¥598 RMB/人（初级站）",
  language: "英文（中国站部分环节可选中文）",
  eligibility: "9–12 年级。ATC 个人参赛；CCE 个人参赛；BCE 3–6 人团队。可跨校组队。",
  format: `三大类别任选：
- ATC（生化学科基础）：线上客观题，45 分钟 45+5 题。D1 (G9-10) 和 D2 (G11-12) 分开。
- CCE（生命健康专业）：线上客观题 + 部分项目含论述题。科目包括行为健康、微生物学、生物化学、病理生理学、生物技术。
- BCE（公益实践）：线上提交作品（30秒公益广告/健康课堂/心理健康传媒等），中国站需现场展示。`,
  duration: "ATC/CCE 初级站 45 分钟；中国站 60 分钟。BCE 无定时考试。",
  scoring: "ATC/CCE：正确 +10 分，错误/不答 0 分。总分 500 分（50 题 + 10 题平局判分题）。",
  awards: "每个项目独立评选 Gold/Silver/Bronze。ATC 的 D1 和 D2 分开评选。中国站参与学生均获研习证明。",
  medalCriteria: "全球站晋级率约 5–50%（因项目报名人数差异大）。",
  rounds: [
    { name: "Primary", nameZh: "初级站（线上）", date: "每年 12 月", format: "ATC/CCE 线上测试；BCE 线上提交作品" },
    { name: "China Finals", nameZh: "中国站（珠海）", date: "每年 3 月", format: "线下测试 + 展示 + 进阶海报" },
    { name: "Global", nameZh: "全球站（美国）", date: "每年 6 月", format: "线下竞技 + 展览" },
  ],
  qualificationPath: `三级晋级制：
1. 初级站（线上，每年 12 月）：ATC/CCE 线上客观测试，BCE 线上提交作品。各项目按成绩排名。
2. 中国站（珠海，每年 3 月）：初级站晋级者参加。ATC/CCE 增加 30% 新知识点。BCE 需现场展示+答辩。所有中国站参与者获进阶证明。
3. 全球站（美国印第安纳波利斯，每年 6 月）：中国站各项目优胜者晋级。晋级率因项目差异大（5–50%）。

中国站特有：ATC/CCE 学生需额外完成\"产业课题学术海报\"（独立评分，不影响主成绩）。`,
  syllabus: "ATC 生物：细胞生命原理、遗传学、生物进化、动植物学（与 AP/IB/A-Level 重合度 >80%）。ATC 化学：结构化学、化学计量学、热力学、酸碱。CCE 各科目有独立考纲。",
  difficulty: 3,
  suitableFor: ["G9", "G10", "G11", "G12"],
  valueInApplication: "",
};

// ═══════════════════════════════════════════════
// 经济
// ═══════════════════════════════════════════════

const NEC: CompetitionEntry = {
  key: "nec",
  abbr: "NEC",
  name: "NEC",
  nameZh: "全美经济学挑战赛 NEC",
  subject: "Economics",
  level: "进阶",
  organization: "Council for Economic Education (CEE)",
  intro: "美国最具影响力的高中生经济学竞赛，团队赛（3–4 人）。分 DR（初学）和 AS（进阶）两组。中国赛区由 ASDAN 承办，可晋级全球站（纽约）。",
  description: "NEC 包括客观题测试、案例分析、团队抢答（超级碗）。中国赛区路径：区域站 → 中国站 → 全球站（纽约）。DR 组适合未修完经济学的学生，AS 组适合已有 AP/IB/A-Level 基础的学生。",
  registrationUrl: "https://www.seedasdan.org/nec/",
  registrationPeriod: "每年 9 月 – 11 月（区域站）",
  examDates: [
    { label: "NEC Regional 2026", labelZh: "区域站", date: "2026-12-12" },
    { label: "NEC China Finals 2027", labelZh: "中国站", date: "2027-03-20" },
    { label: "NEC Global 2027", labelZh: "全球站（纽约）", date: "2027-05" },
  ],
  fee: "区域站约 ¥300 RMB/人",
  language: "英文（中国站双语可选）",
  eligibility: "高中学生。DR 组：未修完经济学课程或首次参赛。AS 组：已修完一门经济学课程。3–4 人组队，可跨校。",
  format: "客观题（微观+宏观+国际经济学，450 分）+ 案例分析（团队分析经济议题）+ 超级碗（抢答）。",
  duration: "中国站 2–3 天",
  scoring: "客观题：15 题微观 + 15 题宏观 + 15 题国际，满分 450。团队取平均分排名。",
  awards: "区域奖 / 全国奖 / 全球奖。个人和团队分别评奖。",
  medalCriteria: "中国站各组别前 4 名团队晋级全球站。",
  rounds: [
    { name: "Regional", nameZh: "区域站（中国）", date: "每年 12 月", format: "客观题笔试" },
    { name: "China Finals", nameZh: "中国站", date: "每年 3 月", format: "笔试 + 案例分析 + 超级碗抢答" },
    { name: "Global Finals", nameZh: "全球站（纽约）", date: "每年 5 月", format: "中国站优胜队晋级" },
  ],
  qualificationPath: `三级晋级制：
1. 区域站（线上/线下，每年 12 月）：客观题笔试。DR 和 AS 分别排名。各省前若干名晋级中国站。
2. 中国站（每年 3 月）：笔试 + 案例分析 + 超级碗抢答。各组别前 4 名团队晋级全球站。
3. 全球站（纽约，每年 5 月）：与各国优胜者同台竞技。

注意：DR 组和 AS 组的晋级是独立的 — DR 组优胜者晋级全球站 DR 组别，不跨组。`,
  syllabus: "AP/IB/A-Level 微观经济学 + 宏观经济学 + 国际经济学（贸易、汇率、发展）。",
  difficulty: 3,
  suitableFor: ["G9", "G10", "G11"],
  valueInApplication: "",
};

const IEO: CompetitionEntry = {
  key: "ieo",
  abbr: "IEO",
  name: "IEO",
  nameZh: "国际经济学奥林匹克 IEO",
  subject: "Economics",
  level: "高阶",
  organization: "IEO Committee（主席 Eric Maskin，2007 诺奖得主）",
  intro: "全球最高级别的中学生经济学竞赛，涵盖经济学知识、金融素养和商业案例分析三个模块。中国学生通过国内选拔后代表国家参加全球赛。",
  description: "IEO 分三个模块：Economics（客观题+解答题）、Financial Literacy（投资模拟游戏）、Business Case（24 小时案例分析+展示）。中国区选拔由 IEO China 组委会负责，优胜者组成 5 人国家队参加全球赛。",
  registrationUrl: "https://www.ieochina.org/",
  registrationPeriod: "中国区：每年 1 月 – 3 月",
  examDates: [
    { label: "IEO China 2027", labelZh: "中国区选拔", date: "2027-03-15" },
    { label: "IEO Global 2027", labelZh: "全球总决赛", date: "2027-07" },
  ],
  fee: "中国区选拔免费或低费用（以当年公告为准）",
  language: "英文",
  eligibility: "高中学生。中国区选拔面向全国高中生。",
  format: "三个模块：Economics（客观题+解答题）、Financial Literacy（模拟投资游戏）、Business Case（24 小时案例分析+团队展示）。",
  duration: "全球赛 4–5 天",
  scoring: "Economics 和 Financial Literacy 按正确率计分。Business Case 由评委打分（战略分析、创新性、表达）。综合得分决定排名。",
  awards: "个人金/银/铜牌；团队金/银/铜牌；各模块最佳表现奖。",
  medalCriteria: "金牌约前 10% 参赛者。",
  rounds: [
    { name: "National Selection", nameZh: "中国区选拔", date: "每年 3–5 月", format: "笔试 + 面试" },
    { name: "IEO Global Finals", nameZh: "全球总决赛", date: "每年 7–8 月", format: "3 模块，4–5 天" },
  ],
  qualificationPath: `两级制：
1. 中国区选拔（每年 3–5 月）：笔试（经济学知识）+ 面试。选拔 5 人组成中国队。
2. IEO 全球总决赛（每年 7–8 月）：中国队与 40+ 国家代表队同台竞技。

注意：IEO 是国家级代表队制，与 NEC 的团队自主报名不同。入选中国队的难度远高于 NEC 全球站晋级 — 全国仅 5 个名额。`,
  syllabus: "经济学：微观+宏观+国际经济学。金融素养：投资组合构建、风险评估、金融工具。商业案例：战略分析、营销、财务管理。",
  difficulty: 4,
  suitableFor: ["G10", "G11", "G12"],
  valueInApplication: "",
};

const JOHN_LOCKE: CompetitionEntry = {
  key: "john_locke",
  abbr: "JL",
  name: "John Locke Essay Competition",
  nameZh: "John Locke 论文写作竞赛",
  subject: "Economics",
  level: "高阶",
  organization: "John Locke Institute (Oxford)",
  intro: "牛津 John Locke Institute 主办，全球最负盛名的高中生学术论文竞赛。7 个学科任选一题，2000 字英文论文。Shortlist 入围率约 15–20%，入围者受邀至牛津参加颁奖典礼。",
  description: "7 个学科：哲学、政治、经济、历史、心理学、神学、法学。每年 2–3 月发布题目，6 月 30 日截止提交。由牛津学者评审。Grand Prize 获奖者获 $10,000 奖学金。经济方向的论文对 LSE/牛剑 PPE 申请含金量极高。",
  registrationUrl: "https://www.johnlockeinstitute.com/essay-competition",
  registrationPeriod: "每年 4 月 1 日 – 5 月 31 日注册；6 月 30 日截止提交",
  examDates: [
    { label: "Registration", labelZh: "注册开放", date: "2026-04-01" },
    { label: "Submission Deadline", labelZh: "提交截止", date: "2026-06-30" },
    { label: "Shortlist", labelZh: "入围公布", date: "2026-07" },
    { label: "Awards Ceremony", labelZh: "颁奖典礼（牛津）", date: "2026-09" },
  ],
  fee: "免费",
  language: "英文",
  eligibility: "15–18 岁（年满 15 岁且在 18 岁及以下）。全球学生均可参加。",
  format: "2000 字以内英语学术论文。从 7 个学科中任选一题。引用格式自选但须一致（推荐 Harvard）。禁止 AI 生成内容，提交时需附声明。",
  duration: "约 2 个月准备 + 写作时间（题目发布到截止日）",
  scoring: "评审标准：论点质量、论证深度、批判性思维、原创性、写作表达、引用规范。",
  awards: "Grand Prize ($10,000, 1 名)；Category Winner（每学科 1 名）；High Commendation；Commendation；Shortlist（入围，前 15–20%）。",
  medalCriteria: "Shortlist 约前 15–20%。Category Winner 每学科仅 1 名。Grand Prize 每年仅 1 名。",
  rounds: [
    { name: "Registration", nameZh: "注册", date: "4–5 月", format: "在线注册，选择学科" },
    { name: "Submission", nameZh: "提交论文", date: "6 月 30 日", format: "2000 字英文论文" },
    { name: "Shortlist", nameZh: "入围", date: "7–8 月", format: "邮件通知入围者" },
    { name: "Awards Ceremony", nameZh: "颁奖", date: "9 月", format: "牛津大学" },
  ],
  qualificationPath: `无晋级制。直接注册 → 提交论文 → 评审 → 公布结果。

Shortlist（入围）是最重要的门槛，约前 15–20%。入围者可受邀至牛津参加颁奖典礼。
Category Winner（每学科仅 1 名）和 Grand Prize（全球仅 1 名）是最高荣誉。

注意：一篇高质量的 John Locke 论文需要数周的研究和反复修改。建议在注册前就开始阅读相关文献。`,
  syllabus: "无固定大纲。7 个学科每年发布新题目。需具备相关学科的学术阅读和写作能力。经济方向建议有 AP/A-Level 经济学基础。",
  difficulty: 4,
  suitableFor: ["G10", "G11", "G12"],
  valueInApplication: "",
};

const MARSHALL: CompetitionEntry = {
  key: "marshall",
  abbr: "MAR",
  name: "Marshall Society Essay Competition",
  nameZh: "剑桥 Marshall 学会经济学论文竞赛",
  subject: "Economics",
  level: "高阶",
  organization: "Marshall Society, University of Cambridge",
  intro: "剑桥大学 Marshall 经济学会主办，全球最具声望的高中生经济学论文竞赛之一。1500 字英文论文。获奖者受邀至剑桥颁奖。对剑桥/LSE 经济申请含金量极高。",
  description: "每年 5–6 月发布 5–6 个经济学题目，涉及当前经济热点（如通胀、贸易政策、发展经济学等）。参赛者选择其一撰写 1500 字以内英文论文。由剑桥经济学教授和学生评审。",
  registrationUrl: "https://marshallsociety.com/essay-competition/",
  registrationPeriod: "每年 5–6 月题目发布；8 月截止提交",
  examDates: [
    { label: "Topics Released", labelZh: "题目发布", date: "2026-06" },
    { label: "Submission Deadline", labelZh: "提交截止", date: "2026-08-15" },
  ],
  fee: "免费",
  language: "英文",
  eligibility: "全球高中生。无年级限制。",
  format: "1500 字以内英文学术论文。需包含经济学理论分析和实证证据。引用格式自选但须一致。",
  duration: "约 2–3 个月准备 + 写作",
  scoring: "评审标准：经济学分析深度、论证逻辑严密性、数据运用能力、写作表达质量。",
  awards: "Winner（1 名）；Runner-Up（1–2 名）；Highly Commended（3–5 名）；Shortlist。",
  medalCriteria: "Winner 仅 1 名。Runner-Up 1–2 名。Highly Commended 3–5 名。Shortlist 约前 10–15%。",
  rounds: [
    { name: "Submission", nameZh: "提交论文", date: "每年 8 月", format: "1500 字英文论文" },
  ],
  qualificationPath: `无晋级制。直接提交论文 → 评审 → 公布结果。

与 John Locke 的区别：Marshall 专注于经济学单一学科，题目更偏向应用经济学和政策分析。John Locke 覆盖 7 个学科，经济学只是其中之一。
两篇论文的获奖成果可直接用作 UCAS Personal Statement 的素材。`,
  syllabus: "微观/宏观经济理论 + 经济政策分析。需具备 A-Level/AP 经济学基础。题目涉及实际数据和当前经济议题，建议阅读 The Economist 和 FT。",
  difficulty: 4,
  suitableFor: ["G11", "G12"],
  valueInApplication: "",
};

const LSE_ESSAY: CompetitionEntry = {
  key: "lse_essay",
  abbr: "LSE",
  name: "LSESU Economics Society Essay Competition",
  nameZh: "LSE 经济学会论文竞赛",
  subject: "Economics",
  level: "高阶",
  organization: "LSESU Economics Society（LSE 经济系独家支持）",
  intro: "LSE 学生经济学会主办，LSE 经济系独家支持。5 个经济学题目由 LSE 教授设定，1500 字英文论文。免费参加，全球 9–12 年级可报。前 5–10% 获 LSE 经济系主任联署证书。",
  description: "LSESU 经济学会是 LSE 最大的学术社团。竞赛题目覆盖劳动经济学、货币政策、科技、不平等、环境五大方向。评审由 LSE 教授和博士生完成。Top 5–10% 获 certificate 由 LSE 经济学会主席和 LSE 经济系主任联署。",
  registrationUrl: "https://lsesueconsoc.org/the-essay-competition/",
  registrationPeriod: "每年 6 月题目发布；9 月 1 日截止提交",
  examDates: [
    { label: "Topics Released", labelZh: "题目发布", date: "2026-06" },
    { label: "Submission Deadline", labelZh: "提交截止", date: "2026-09-01" },
    { label: "Results", labelZh: "结果公布", date: "2026-10" },
  ],
  fee: "免费",
  language: "英文",
  eligibility: "9–12 年级全球学生。以及即将入读大学的 gap year 学生。",
  format: "1500 字以内英文论文（不含参考文献）。Harvard 引用格式推荐。禁止 AI 生成内容，提交时需附声明。",
  duration: "约 2–3 个月准备 + 写作（题目发布到截止日）",
  scoring: "评审标准：经济学分析深度、论证逻辑、数据运用、写作表达、原创性。",
  awards: "Top 5–10% 获 LSE 经济学会主席 + LSE 经济系主任联署证书；现金奖 £50–£100；剑桥经济学精英夏校资格。",
  medalCriteria: "Top 5–10% 获得联署证书。具体获奖人数不公布，取决于当年参赛规模。",
  rounds: [
    { name: "Submission", nameZh: "提交论文", date: "9 月 1 日", format: "1500 字英文论文" },
  ],
  qualificationPath: `无晋级制。直接提交论文 → 评审 → 公布结果。

与 Marshall 和 John Locke 的区别：LSE Essay 由 LSE 经济系直接背书（联署证书），对 LSE 申请的直接信号价值更强。且题目更贴近 LSE 的研究方向（劳动经济学、不平等、货币政策等）。

三篇竞赛论文建议各有侧重：Marshall 偏政策分析，John Locke 偏哲学思辨，LSE Essay 偏实证经济。`,
  syllabus: "劳动经济学、货币政策、技术创新、不平等、环境经济学。需具备 A-Level/AP 经济学基础和数据分析意识。",
  difficulty: 4,
  suitableFor: ["G10", "G11", "G12"],
  valueInApplication: "",
};

// ═══════════════════════════════════════════════
// 商科
// ═══════════════════════════════════════════════

const KWHS: CompetitionEntry = {
  key: "kwhs",
  abbr: "KWHS",
  name: "KWHS",
  nameZh: "沃顿全球高中生投资竞赛 KWHS",
  subject: "Business",
  level: "高阶",
  organization: "Wharton School, University of Pennsylvania",
  intro: "宾大沃顿商学院主办。10 周管理 $100,000 虚拟资金的投资组合，撰写策略报告。评审看重投资逻辑而非绝对收益。金融/商科方向最具含金量的竞赛之一。",
  description: "团队使用 OTIS 模拟交易平台，在 10 周内管理虚拟投资组合。需撰写中期报告和最终投资策略报告，分析选股逻辑、行业配置策略和风险管理。全球前 12 队入围沃顿校园总决赛。",
  registrationUrl: "https://globalyouth.wharton.upenn.edu/academic-year-programs/",
  registrationPeriod: "每年 8 月 – 9 月",
  examDates: [
    { label: "Trading Start", labelZh: "交易开始", date: "2026-10-01" },
    { label: "Final Report", labelZh: "最终报告截止", date: "2026-12-15" },
    { label: "Global Finale", labelZh: "全球总决赛", date: "2027-05" },
  ],
  fee: "免费",
  language: "英文",
  eligibility: "14–18 岁高中生。4–7 人组队 + 1 名指导老师。不需要先验金融知识。",
  format: "OTIS 在线模拟交易 + 策略分析报告（中期 + 终期）+ 总决赛现场展示。",
  duration: "10 周交易 + 约 1 个月撰写报告",
  scoring: "评审标准（按重要性排序）：投资策略逻辑、行业分析深度、风险管理方法、团队协作、报告写作质量。绝对收益率不是主要评审依据。",
  awards: "Global Winner；Regional Winner；Finalist（全球前 12 队）。",
  medalCriteria: "全球前 12 队入围总决赛（每年 1000+ 队伍参赛）。",
  rounds: [
    { name: "Trading Period", nameZh: "交易期（线上）", date: "10–12 月", format: "10 周 OTIS 模拟交易" },
    { name: "Final Report", nameZh: "最终报告", date: "12 月中", format: "10–15 页投资策略报告" },
    { name: "Global Finale", nameZh: "全球总决赛（沃顿校园）", date: "5 月", format: "现场展示 + Q&A（前 12 队）" },
  ],
  qualificationPath: `两级制：
1. 交易期 + 报告评审（10–12 月）：所有参赛队伍在 OTIS 平台交易并提交终期报告。由沃顿教授和金融行业专家评审。
2. 全球总决赛（5 月，沃顿校园）：前 12 队受邀至沃顿商学院进行现场展示和答辩。

注意：KWHS 的评审核心是\"投资逻辑\"而非\"赚钱多少\"。一份优秀的策略报告比高收益率更重要。`,
  syllabus: "投资基础知识、资产配置、行业分析、风险管理、ESG 投资。无需先验金融知识 — 官方提供学习材料和 OTIS 平台培训。",
  difficulty: 3,
  suitableFor: ["G10", "G11", "G12"],
  valueInApplication: "",
};

const BPA: CompetitionEntry = {
  key: "bpa",
  abbr: "BPA",
  name: "BPA / CBPA",
  nameZh: "商业全能挑战赛 BPA",
  subject: "Business",
  level: "进阶",
  organization: "Business Professionals of America（中国区 SKT 代理）",
  intro: "全美三大商科竞赛之一（与 FBLA、DECA 并列）。中国区 CBPA 对国际学生开放，S-Classic 全英组可晋级全球站（美国纳什维尔）。2026 赛季新增香港全球站。",
  description: "BPA 获美国教育部和 CTSO 双重认证，全球每年超 45,000 学生参与。中国区 CBPA 由 SKT 承办。S-Classic 全英组（9-12 年级，3-4 人团队）是唯一可晋级全球站的组别。另有 ML 中文组和 S-Pre 双语组仅到中国站。",
  registrationUrl: "https://www.webloom.cn/",
  registrationPeriod: "每年 7 月 – 12 月初（早鸟优惠至 10–11 月）",
  examDates: [
    { label: "Primary 2026", labelZh: "初选站（线上）", date: "2026-12" },
    { label: "China Finals 2027", labelZh: "中国站", date: "2027-02" },
    { label: "Global 2027", labelZh: "全球站（纳什维尔）", date: "2027-05-06" },
    { label: "Global HK 2027", labelZh: "全球站（香港）", date: "2027-08" },
  ],
  fee: "约 ¥598 RMB/人",
  language: "S-Classic（全英）；S-Pre（中英双语）；ML（中文，6–9 年级）。全球站全英。",
  eligibility: `9–12 年级（学术组个人参赛；S-Classic 3-4 人团队，可跨校跨地区）。ML 中文组仅限 6–9 年级。
⚠️ 关键：只有 S-Classic 全英组可晋级全球站。S-Pre 和 ML 组仅到中国站。`,
  format: `初选站：线上客观题，60 分钟 80 题（市场营销或商业管理二选一），满分 400 分。个人赛个人完成，团队赛 3 人分别完成取平均分。
中国站：客观题（60 分钟 100 题）+ 商业文书（2–5 页计划书，占 35%）+ 路演答辩（10 分钟演讲 + 5 分钟 Q&A，占 40%）+ 商业模拟（占 25%）。
全球站：增设高阶商业模拟决策。`,
  duration: "初选站 60 分钟；中国站 2–3 天；全球站 4–5 天。",
  scoring: "初选站：答对 +5 分，答错不扣分，满分 400 分。团队取平均分。晋级线约前 8%。中国站：客观题 + 文书 + 路演 + 模拟加权。",
  awards: "中国站：金级/银级/铜级荣誉。全球站：个人/团队奖项。",
  medalCriteria: "初选站前 8% 晋级中国站。中国站金级荣誉团队一轮进阶全球站，银级二轮，铜级三轮（需提交 Motivation Letter）。",
  rounds: [
    { name: "Primary", nameZh: "初选站（线上）", date: "每年 12 月", format: "线上客观题，60 分钟 80 题" },
    { name: "China Finals", nameZh: "中国站", date: "每年 2–3 月", format: "客观题 + 商业文书 + 路演答辩 + 模拟" },
    { name: "Global", nameZh: "全球站", date: "每年 5 月/8 月", format: "线下竞技（纳什维尔/香港双主场）" },
  ],
  qualificationPath: `三级晋级制（仅 S-Classic 全英组）：
1. 初选站（线上，每年 12 月）：客观题。前 8% 晋级中国站。
2. 中国站（每年 2–3 月）：客观题 + 文书 + 路演 + 模拟。金级荣誉 → 一轮直接晋级全球站；银级 → 二轮晋级；铜级 → 三轮（需提交 Motivation Letter 申请）。
3. 全球站（每年 5 月/8 月）：2026 年起双主场 — 美国纳什维尔（5 月）+ 香港（8 月）。两站互不冲突，优秀选手可同时参加。

重要规则：
- 只有 S-Classic 全英组（9–12 年级，3–4 人团队）可晋级全球站
- ML 中文组（6–9 年级）和 S-Pre 双语组仅到中国站
- 可跨校、跨年级、跨地区组队`,
  syllabus: "市场营销（品牌战略、消费者行为、数字营销）或商业管理（战略规划、运营管理、财务管理）二选一。初选站选定方向后不可更改。",
  difficulty: 3,
  suitableFor: ["G9", "G10", "G11", "G12"],
  valueInApplication: "",
};

// ═══════════════════════════════════════════════
// 计算机
// ═══════════════════════════════════════════════

const USACO: CompetitionEntry = {
  key: "usaco",
  abbr: "USAC",
  name: "USACO",
  nameZh: "美国计算机奥林匹克 USACO",
  subject: "CS",
  level: "高阶",
  organization: "USACO",
  intro: "美国最具权威的高中编程竞赛。Bronze → Silver → Gold → Platinum 四级晋级。完全免费，全球学生均可参加。Gold 以上对 MIT/Stanford/CMU CS 申请含金量极高。",
  description: "每年 12 月到 3 月 4 场在线比赛，每场 3–5 小时 3–4 道算法题。自选 C++/Java/Python。从 Bronze 起步逐级晋级，每场成绩 ≥750/1000 分可晋升下一级。Platinum 是最高的荣誉。",
  registrationUrl: "https://usaco.org/",
  registrationPeriod: "随时注册（usaco.org 免费注册账号）。每年 4 场比赛（12 月/1 月/2 月/3 月各一场）。",
  examDates: [
    { label: "Dec 2026", labelZh: "12 月赛", date: "2026-12-15" },
    { label: "Jan 2027", labelZh: "1 月赛", date: "2027-01-19" },
    { label: "Feb 2027", labelZh: "2 月赛", date: "2027-02-16" },
    { label: "Mar 2027", labelZh: "3 月赛（US Open）", date: "2027-03-22" },
  ],
  fee: "免费",
  language: "英文（C++ / Java / Python 任选）",
  eligibility: "全球中学生，无限制。自选编程语言。注册即可参加 Bronze 级别。",
  format: "在线比赛，每场 3–5 小时 3–4 道算法题。每题有 10+ 个测试用例，需全部通过才能得满分。代码在本地编写后上传，系统自动评测。",
  duration: "每场 3–5 小时（在比赛窗口内任选连续时间段开始）",
  scoring: "每题按通过的测试用例数打分。一般 ≥750 分（满分 1000）即可从当前级别晋级到下一级。晋级后下场比赛自动参加新级别。",
  awards: "晋级下一级别即为奖励。Platinum 选手可入选 USACO Camp 竞争 IOI 名额（仅限美国公民/永久居民）。",
  medalCriteria: "Silver 晋级率约 20–30%（从 Bronze）；Gold 晋级率约 10–15%（从 Silver）；Platinum 晋级率约 5–10%（从 Gold）。",
  rounds: [
    { name: "Bronze", nameZh: "铜级", date: "起始级别", format: "基础数据结构、模拟、暴力枚举" },
    { name: "Silver", nameZh: "银级", date: "Bronze 晋级后", format: "排序、二分搜索、贪心、前缀和" },
    { name: "Gold", nameZh: "金级", date: "Silver 晋级后", format: "动态规划、图论、最短路径、并查集" },
    { name: "Platinum", nameZh: "白金级", date: "Gold 晋级后", format: "高级数据结构、网络流、计算几何" },
  ],
  qualificationPath: `四级递进制：
1. 注册 USACO 账号（免费），自动从 Bronze 级别开始
2. 每场比赛：在规定比赛窗口内登录，下载题目，3–5 小时内提交代码
3. 晋级条件：当场比赛 ≥750 分（满分 1000）→ 下场比赛自动进入下一级别
4. 降级规则：不存在降级。一旦晋级，永久保持在高级别

比赛节奏：
- 每年 4 场比赛：12 月、1 月、2 月、3 月（3 月场为 US Open，通常更难）
- 如果 12 月 Bronze → 1 月可参加 Silver → 2 月可参加 Gold → 3 月可参加 Platinum
- 天赋极高的选手可以在一个赛季内从 Bronze 升到 Platinum

后续说明：Platinum 级别选手中的美国公民/永久居民可入选 USACO Camp（约 25 人），竞争 4 个 IOI 名额。此阶段对中国国际学生不开放。`,
  syllabus: `Bronze：基础数据结构（数组、字符串）、模拟、暴力枚举、基础排序。
Silver：排序算法、二分搜索、贪心、前缀和、基本图遍历（DFS/BFS）。
Gold：动态规划、最短路径（Dijkstra/Floyd-Warshall）、最小生成树、并查集、拓扑排序。
Platinum：线段树、树状数组、网络流、计算几何、高级 DP、字符串算法。`,
  difficulty: 5,
  suitableFor: ["G9", "G10", "G11", "G12"],
  valueInApplication: "",
};

// ═══════════════════════════════════════════════
// 导出
// ═══════════════════════════════════════════════

export const competitions: CompetitionEntry[] = [
  // 数学
  AMC10, AMC12, AIME, SMC, BMOR1, EUCLID,
  // 物理
  IPC, SPC, BPhOR1, PHYSICS_BOWL,
  // 化学
  UKCHO, CCC_HEM,
  // 生物
  BBO, USABO, BRAIN_BEE, HOSA,
  // 经济
  NEC, IEO, JOHN_LOCKE, MARSHALL, LSE_ESSAY,
  // 商科
  KWHS, BPA,
  // 计算机
  USACO,
];

export const competitionsBySubject: Record<string, CompetitionEntry[]> = {
  Math: competitions.filter(c => c.subject === "Math"),
  Physics: competitions.filter(c => c.subject === "Physics"),
  Chemistry: competitions.filter(c => c.subject === "Chemistry"),
  Biology: competitions.filter(c => c.subject === "Biology"),
  Economics: competitions.filter(c => c.subject === "Economics"),
  Business: competitions.filter(c => c.subject === "Business"),
  CS: competitions.filter(c => c.subject === "CS"),
};

export const subjectLabels: Record<string, string> = {
  Math: "数学",
  Physics: "物理",
  Chemistry: "化学",
  Biology: "生物",
  Economics: "经济",
  Business: "商科",
  CS: "计算机",
};
