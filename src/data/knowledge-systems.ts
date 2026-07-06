// 申请系统知识库 — UCAS / Common App / JUPAS / Non-JUPAS 等
// 每个系统的完整时间线和详解

export interface SystemMilestone {
  label: string;
  labelZh: string;
  date: string;           // ISO or relative
  endDate?: string;
  type: "registration" | "application" | "test" | "interview" | "offer" | "reply" | "other";
  required: boolean;
  notes?: string;
}

export interface ApplicationSystem {
  key: string;
  name: string;
  nameZh: string;
  country: string;
  flag: string;
  url: string;
  description: string;
  howItWorks: string;
  courseLimit: string;
  psRequirements: string;
  referenceRequirements: string;
  timeline: SystemMilestone[];
  fees: string;
  specialNotes: string;
}

export const applicationSystems: ApplicationSystem[] = [
  {
    key: "ucas",
    name: "UCAS",
    nameZh: "英国大学申请系统",
    country: "UK",
    flag: "🇬🇧",
    url: "https://www.ucas.com/",
    description: `UCAS (Universities and Colleges Admissions Service) 是英国所有本科全日制课程的中央申请系统。无论申请牛津、剑桥、帝国理工还是其他英国大学，都必须通过 UCAS 递交申请。每个申请季每人限填 5 个志愿 (choices)。`,
    howItWorks: `学生在 UCAS Hub 注册账号，填写个人信息、教育背景、工作经历，选择最多 5 个志愿 (课程)，撰写 Personal Statement，并填写推荐人信息。一次提交即可同时申请所有选择的学校/课程。

大学收到申请后会各自独立审核。Offer 类型有无条件 (Unconditional)、有条件 (Conditional, 通常要求特定的 A-Level/IB 分数)、或不成功 (Unsuccessful)。

学生收到所有大学的回复后，需选择 Firm Choice (第一志愿) 和 Insurance Choice (保底志愿)，拒绝其他 offer。如两个志愿都未满足条件，进入 Clearing (补录) 或 Extra 阶段。`,
    courseLimit: "5 个志愿。牛津和剑桥不能同时申请 (除非是特定情况如 Organ Scholarship)。医学/牙医/兽医最多 4 个志愿 (第 5 个可以是其他学科)。",
    psRequirements: `一篇 Personal Statement，最多 4,000 字符 (含空格) 或 47 行 (以先到为准)。内容需覆盖:
- 为什么选择这个专业 (占 75%+)
- 相关的学术经历和课外阅读
- 技能和经历 (学术相关)
- 职业目标

⚠️ 重要: PS 对所有 5 个志愿通用 (不能针对不同大学定制)。如果选择了不同学科 (不推荐!)，PS 需要同时说服每个学科。`,
    referenceRequirements: "一封学术推荐信 (通常由学科老师或学校 Counselor 写)。需包含预测成绩、学生的学术能力和潜力的评价。",
    timeline: [
      { label: "UCAS Registration Opens", labelZh: "UCAS 开放注册", date: "2026-05-20", type: "registration", required: true, notes: "可提前创建账号和填写基本信息" },
      { label: "UCAS Applications Open", labelZh: "开放递交申请", date: "2026-09-03", type: "application", required: true, notes: "大学开始接收和处理申请" },
      { label: "Oxbridge / Medicine / Vet / Dentistry Deadline", labelZh: "牛剑/医学/兽医/牙医截止", date: "2026-10-15", type: "application", required: true, notes: "⚠️ 18:00 UK time。错过此截止的申请自动作废 (极少例外)" },
      { label: "Most Undergraduate Deadline", labelZh: "大部分本科申请截止", date: "2027-01-29", type: "application", required: true, notes: "18:00 UK time。Equal Consideration Deadline — 此前提交的申请获得同等考虑" },
      { label: "UCAS Extra Opens", labelZh: "UCAS Extra 开放", date: "2027-02-25", type: "application", required: false, notes: "使用了全部 5 个志愿且无一成功的学生，可逐个添加新的志愿" },
      { label: "UCAS Decision Deadline (Jan Deadline)", labelZh: "大学回复截止 (1月截止申请者)", date: "2027-05-07", type: "offer", required: true, notes: "大学需在此日期前回复所有在 1月截止前提交的申请" },
      { label: "Reply Deadline (Jan Deadline)", labelZh: "学生回复截止 (1月截止申请者)", date: "2027-06-05", type: "reply", required: true, notes: "学生需在此日期前选择 Firm + Insurance" },
      { label: "Clearing Opens", labelZh: "Clearing 补录开放", date: "2027-07-05", type: "other", required: false, notes: "成绩未满足 offer 条件的学生可通过 Clearing 寻找剩余名额" },
      { label: "A-Level Results Day", labelZh: "A-Level 放榜", date: "2027-08-13", type: "other", required: false, notes: "满足 Firm offer 条件的学生确认录取" },
    ],
    fees: "2026 entry: £28.50 (单个志愿) 或 £60 (2-5 个志愿)。国际生同价。",
    specialNotes: `- 牛津和剑桥不能同时申请 (这条规则几乎无例外)
- 志愿按递交顺序排序，但大学看不到你申请了哪些其他学校
- 建议的组合: 2 个冲刺 + 2 个匹配 + 1 个保底
- 医学/牙医/兽医申请者需在申请前完成 UCAT 测试
- 国际生 (中国学生) 与 UK 学生走相同流程和截止日期`
  },
  {
    key: "common_app",
    name: "Common App",
    nameZh: "美国大学通用申请系统",
    country: "US",
    flag: "🇺🇸",
    url: "https://www.commonapp.org/",
    description: `Common App 是美国最大的本科申请平台，被 1000+ 所大学接受。学生填写一次主表格 (个人信息、家庭背景、教育背景、标准化考试、课外活动、Personal Essay)，然后可以选择申请多所成员大学，每所大学可能有自己的补充文书 (Supplemental Essays)。`,
    howItWorks: `学生创建 Common App 账号后，填写主申请 (Common App tab)，包括:
1. Profile: 个人信息、家庭、教育
2. Testing: SAT/ACT/AP/TOEFL 等标准化考试
3. Activities: 最多 10 项课外活动 (每项 150 字符描述)
4. Writing: 主文书 Personal Essay (7 选 1, 650 词)

然后学生添加目标大学 (My Colleges)，完成每所大学的:
- Questions (大学特定问题)
- Recommenders & FERPA
- Writing Supplement (补充文书，各校不同)

最后提交并支付申请费 (或申请费减免)。`,
    courseLimit: "不限 (但 Common App 最多添加 20 所大学)。超过 20 所需使用 Coalition App 或其他系统。部分大学在自己的系统申请 (MIT, Georgetown, UC System)。",
    psRequirements: `主文书 Personal Essay: 650 词以内，从 7 个 Prompt 中选 1 个:
1. 一次展现你个性的背景/故事
2. 从失败中学到的经验
3. 一次挑战权威/信念的经历
4. 一个你感激的人/事
5. 一个成长/改变的契机
6. 一个让你废寝忘食的兴趣
7. 自选题目

每所大学可能有额外的补充文书 (Why School, Why Major, Community, etc.)。这些是各校区分申请者的关键。`,
    referenceRequirements: "通常需要: 1 封 Counselor 推荐信 + 1-2 封学科教师推荐信。部分大学有额外要求 (peer rec, 额外的 teacher rec 等)。国际生需提交成绩单翻译件。",
    timeline: [
      { label: "Common App Opens", labelZh: "Common App 开放", date: "2026-08-01", type: "registration", required: true, notes: "可创建账号和填写信息。Rollover 功能允许高年级学生沿用旧账号" },
      { label: "Early Decision / Early Action Deadline", labelZh: "ED/EA 截止", date: "2026-11-01", type: "application", required: false, notes: "大部分学校的 ED/EA 截止日为 11月1日。部分学校为 10月15日或 11月15日" },
      { label: "UC Application Deadline", labelZh: "UC 系统截止", date: "2026-11-30", type: "application", required: false, notes: "⚠️ UC 系统不用 Common App! 有独立的 UC Application" },
      { label: "Regular Decision Deadline", labelZh: "RD 截止 (主流)", date: "2027-01-01", type: "application", required: false, notes: "多数学校 RD 在 1月1-5日截止。部分学校 (USC, UNC) 为 1月15日" },
      { label: "ED2 Deadline", labelZh: "ED2 截止", date: "2027-01-01", type: "application", required: false, notes: "大部分设有 ED2 的学校与 RD 截止日相同 (1月1-15日)" },
      { label: "RD Decision Notification", labelZh: "RD 放榜", date: "2027-03-15", type: "offer", required: false, notes: "多数学校在 3月中旬至 4月1日放榜" },
      { label: "National Decision Day", labelZh: "全国决定日", date: "2027-05-01", type: "reply", required: true, notes: "学生需在此日前确认入学并缴纳入学押金 (except 被 waitlist 后录取的)" },
      { label: "Waitlist Results Start", labelZh: "Waitlist 结果开始", date: "2027-05-02", type: "offer", required: false, notes: "5月1日后大学开始从 waitlist 录取 (如有空缺)" },
    ],
    fees: "每所大学 $50-$90 申请费 (国际生与 US 学生同价)。Fee Waiver 可通过 Counselor 申请。",
    specialNotes: `- ED (Early Decision) 是绑定的 — 只能申 1 所，录取后必须去
- EA (Early Action) 是非绑定的 — 可申多所，录取后可不去
- REA/SCEA (Restrictive Early Action) — 非绑定但限制不能同时申其他私立 ED/EA (Harvard, Yale, Stanford, Princeton, Notre Dame)
- 活动列表 (Activities List) 是 Common App 中最需要仔细打磨的部分之一 — 150 字符描述每个活动
- 多数大学要求国际生提交 TOEFL/IELTS/Duolingo 英语成绩
- Common App Essay 对所有学校通用 — 不要在 Essay 中提及特定学校`
  },
  {
    key: "uc",
    name: "UC Application",
    nameZh: "加州大学申请系统",
    country: "US",
    flag: "🇺🇸",
    url: "https://admission.universityofcalifornia.edu/",
    description: `UC Application 是加州大学 (University of California) 9 所本科校区的统一申请系统。与 Common App 完全独立，有自己的申请表格、文书要求和截止日期。`,
    howItWorks: `学生创建一个 UC Application 账号，填写个人信息、学术历史、活动和奖项，完成 4 篇 Personal Insight Questions (PIQ)。一份申请即同时提交到所有选择的 UC 校区 (可多选)。

UC 系统没有 ED/EA，只有一轮申请 (10月1日-11月30日)。成绩单在录取后才提交。`,
    courseLimit: "不限 (UC 共 9 个本科校区: Berkeley, UCLA, UCSD, UCSB, UCI, UCD, UCSC, UCR, UCM)。申请费按校区数量递增。",
    psRequirements: `4 篇 Personal Insight Questions (PIQ)，从 8 个题目中选 4 个，每篇 350 词以内:
1. Leadership experience
2. Creative side
3. Greatest talent or skill
4. Educational opportunity or barrier
5. Significant challenge
6. Academic subject that inspires you
7. Community service
8. What sets you apart

不同于 Common App Essay (一篇长文)，PIQ 是 4 篇短文，从不同维度展示自己。`,
    referenceRequirements: "UC 不需要推荐信 (2026-27 申请季)。但部分专业/奖学金可能要求。成绩单在录取后提交。",
    timeline: [
      { label: "UC Application Opens", labelZh: "UC 申请开放", date: "2026-08-01", type: "registration", required: true },
      { label: "Filing Period", labelZh: "申请提交期", date: "2026-10-01", endDate: "2026-11-30", type: "application", required: true, notes: "⚠️ 11月30日截止! 无 ED/EA" },
      { label: "FAFSA / Cal Grant Deadline", labelZh: "助学金申请截止", date: "2027-03-02", type: "other", required: false },
      { label: "Admission Decisions (most campuses)", labelZh: "录取通知 (多数校区)", date: "2027-03-01", type: "offer", required: false, notes: "部分校区 2月开始分批出结果" },
      { label: "SIR Deadline (Freshmen)", labelZh: "入学确认截止", date: "2027-05-01", type: "reply", required: true },
    ],
    fees: "每所校区 $80 (国际生)。Fee Waiver 最多 4 所。",
    specialNotes: `- ⚠️ UC 不使用 Common App! 必须用独立的 UC Application
- UC 是 Test-Blind — 不参考 SAT/ACT (即使提交也不看)
- 国际生需满足 UC 的 A-G 课程要求 (通常 A-Level/IB 可满足)
- UC 不要求推荐信 (但部分专业可能后续要求)
- Berkeley 和 UCLA 的录取率最低 (国际生约 5-10%)
- TAG (Transfer Admission Guarantee) 仅适用于社区学院转学生`
  },
  {
    key: "non_jupas",
    name: "Non-JUPAS",
    nameZh: "香港非联招申请 (国际生通道)",
    country: "HK",
    flag: "🇭🇰",
    url: "https://www.edb.gov.hk/ (教育局) — 各校独立申请",
    description: `Non-JUPAS 是香港各大学面向国际资格学生 (非 DSE 考生) 的招生通道。内地学生无论就读何种课程 (A-Level, IB, AP, 高考)，均通过 Non-JUPAS 申请香港大学。

与 JUPAS (统一联招) 不同，Non-JUPAS 是非统一的——学生需要到每所心仪大学的官网独立提交申请，每所大学有独立的申请系统、截止日期和录取流程。`,
    howItWorks: `学生需到各大学的招生网站创建账号、填写在线申请表、上传支持文件。通常需要的材料包括:
1. 成绩单 (A-Level/IB/AP/高考预测分)
2. 英语能力证明 (IELTS/TOEFL — 通常 6.0-6.5+)
3. 个人陈述 (Personal Statement)
4. 1-2 封推荐信
5. 奖项和活动证明
6. 护照复印件

每所大学独立评估申请。面试是常见环节 (多数为线上 Zoom)。录取从 12 月开始滚动发放。`,
    courseLimit: "无统一限制 — 每所大学可申请 2-5 个志愿 (视各校政策)。HKU: 5 个志愿。CUHK: 3 个志愿。HKUST: 2 个志愿。",
    psRequirements: "各校要求不同。一般 500-1000 词英文 PS。部分学校 (如 HKU) 有自己的特定题目或格式要求。PS 内容通常需涵盖: 学术兴趣、为何选择该专业和该校、相关的课外经历、未来规划。",
    referenceRequirements: "通常需 1-2 封学术推荐信 (教师/Counselor)。与 UCAS 的推荐信模式类似。",
    timeline: [
      { label: "Applications Open (most schools)", labelZh: "各校开放申请", date: "2026-09-01", type: "registration", required: false, notes: "多数学校 9-10 月开放" },
      { label: "Early Round Deadline (most schools)", labelZh: "早轮截止", date: "2026-11-15", type: "application", required: false, notes: "HKU Nov 15, CUHK Nov 17, HKUST Nov 21, CityU Nov 15, PolyU Nov 16" },
      { label: "Main Round Deadline (HKU, CUHK)", labelZh: "HKU/CUHK 主轮截止", date: "2027-01-05", type: "application", required: false, notes: "CUHK 主轮 1月5日, HKUST 主轮 1月8日" },
      { label: "Main Round Deadline (HKU, CityU, HKBU)", labelZh: "HKU/CityU/HKBU 主轮截止", date: "2027-01-31", type: "application", required: false, notes: "HKU 主轮 1月31日, CityU 1月31日, HKBU 1月31日" },
      { label: "PolyU Main Round Deadline", labelZh: "PolyU 主轮截止", date: "2027-02-04", type: "application", required: false },
      { label: "Offer Period (Early Round)", labelZh: "早轮录取发放", date: "2026-12-01", endDate: "2027-02-28", type: "offer", required: false, notes: "早轮申请者的 offer 从 12月起陆续发放" },
      { label: "Offer Period (Main Round)", labelZh: "主轮录取发放", date: "2027-02-01", endDate: "2027-05-31", type: "offer", required: false, notes: "主轮录取高峰" },
      { label: "Late Application Period", labelZh: "补录阶段", date: "2027-05-01", endDate: "2027-08-31", type: "application", required: false, notes: "各校视剩余名额情况继续接受申请" },
    ],
    fees: "每所大学 HKD 150-450 申请费 (不可退还)。",
    specialNotes: `- ⚠️ 每所大学独立申请! 没有统一系统 — 这是 Non-JUPAS 与 UCAS/Common App 最大的区别
- 早轮申请非常重要 — 录取名额在最前面 (早轮占 30-50% 的录取)
- 留位费 (Deposit) 通常在收到 offer 后 2-4 周内缴纳，约 HKD 10,000-20,000，不可退
- 香港的 offer 发放跨度很长 — 从 12月一直到 8月
- 如果同时申请 UK 和 HK，需注意 offer 回复/留位费的时间冲突
- 2026-27 A-Level 放榜在 8月13日，香港补录仍有可能 (部分学校名额会保留到 After A-Level)`
  },
  {
    key: "cambridge_myapp",
    name: "My Cambridge Application",
    nameZh: "剑桥大学补充申请 (原 SAQ)",
    country: "UK",
    flag: "🇬🇧",
    url: "https://www.undergraduate.study.cam.ac.uk/my-cambridge-application",
    description: `My Cambridge Application 是剑桥大学在 UCAS 申请之外的额外必填表格。所有申请剑桥本科的学生在提交 UCAS 后，会收到电子邮件邀请填写此表格。该表提供 UCAS 表格之外的重要补充信息，帮助剑桥各学院更全面评估申请者。`,
    howItWorks: `提交 UCAS 申请后 48 小时内，你会在 UCAS 邮箱收到剑桥发来的登录链接和密码。登录 My Cambridge Application 后需填写:
1. 教育背景 — 你所在学校的详细信息、已考过的科目和 UMS 分数 (如适用)
2. 课程信息 — 所选 A-Level/IB 课程中各模块的详情
3. 补充个人陈述 (Optional) — 可在此上传一份额外的 PS (剑桥不强制要求，但可补充说明为什么选剑桥)
4. 照片 — 护照风格照片 (用于面试确认)`,
    courseLimit: "N/A (仅用于剑桥大学)",
    psRequirements: "可选提交一份补充 PS (区别于 UCAS PS)。如果你有特定理由选择剑桥(而UCAS PS中未提及)，可在此说明。大多数申请者不提交此补充 PS。",
    referenceRequirements: "无额外推荐信。但如果你有残疾/特殊情况需要额外安排，可在此说明。",
    timeline: [
      { label: "UCAS Deadline (Cambridge)", labelZh: "UCAS 剑桥截止", date: "2026-10-15", type: "application", required: true, notes: "必须在此之前提交 UCAS" },
      { label: "My Cambridge App Deadline", labelZh: "My Cambridge App 截止", date: "2026-10-22", type: "application", required: true, notes: "UCAS 提交后 48h 内收到邀请链接，截止 10月22日" },
      { label: "Interview Invitations", labelZh: "面试邀请发送", date: "2026-11-15", endDate: "2026-11-30", type: "interview", required: false, notes: "多数专业在此期发送面试邀请" },
      { label: "Interviews", labelZh: "面试", date: "2026-12-01", endDate: "2026-12-15", type: "interview", required: true, notes: "面试集中在 12月前两周 (线上，Whereby/Zoom)" },
      { label: "Decisions", labelZh: "录取决定", date: "2027-01-31", type: "offer", required: false, notes: "剑桥在 1月底前统一发 offer/winter pool/rejection" },
    ],
    fees: "免费 (含在 UCAS 申请费中)",
    specialNotes: `- ⚠️ 不提交 My Cambridge Application = 申请不完整 (会被取消)
- UMS 成绩需诚实填写 — 剑桥会很认真地看
- 照片必须是清晰的大头照 (用于面试时识别身份)
- 你在此表中填写的模块详情可能成为面试时的讨论点
- 如果你的学校无法提供 UMS 分数，需说明原因
- 补充 PS 是可选的，绝大多数申请者不写`
  },
];

// ======================== ED/EA/RD 策略指南 ========================

export const applicationStrategy = {
  ed: {
    title: "ED (Early Decision) — 绑定早决定",
    description: `ED 是绑定的 (Binding)。学生只能申请 1 所 ED 学校，如果被录取则必须撤回所有其他申请并入学 (除非助学金不足以负担学费)。

优点:
- 录取率显著高于 RD (通常 2-4 倍)
- 12 月中旬出结果，成功的话申请季结束

缺点:
- 绑定 — 无法比较助学金 (只能比对 one financial aid offer)
- 不能申其他 ED 或 REA/SCEA 学校
- 一旦录取必须去

策略建议: ED 应该选择你最想去的学校 (Dream School)。如果不确定，可以用 EA + RD 组合。`,
  },
  ea: {
    title: "EA (Early Action) — 非绑定早申",
    description: `EA 是非绑定的 (Non-Binding)。学生可以申请多所 EA 学校，12 月至 1 月收到结果，但可以等到 5 月 1 日再决定。

Sub-types:
- EA (普通): 如 MIT, UChicago, UMich, USC — 非绑定
- REA/SCEA (限制性早申): 如 Harvard, Yale, Princeton, Stanford, Notre Dame — 非绑定但不能同时申其他私立学校的早申轮

策略建议: EA 是最灵活的选择。可以同时申请多所且在 5 月前比较助学金。`,
  },
  ed2: {
    title: "ED2 (Early Decision 2) — 第二轮绑定早决定",
    description: `ED2 也是绑定的，但截止日期较晚 (通常 1月1-15日)，出结果也较晚 (2月中旬)。

适用场景:
- ED1 被拒/Defer 后，用 ED2 增加第二选择的录取机会
- 在 ED1 截止时还没确定第一选择

设有 ED2 的学校: UChicago, JHU, Vanderbilt, Rice, WashU, Emory, CMU, NYU, Tufts, BC, BU, Swarthmore 等。

策略建议: ED2 是 ED1 失败后的补救机会。但须谨慎 — ED2 也是绑定的。`,
  },
  rd: {
    title: "RD (Regular Decision) — 常规申请",
    description: `RD 是最常见的申请轮次。截止日通常 1月1-15日，结果 3月中旬至 4月1日。学生可申请任意数量的 RD 学校，录取后在 5月1日前决定。

缺点: 录取率较低 (相对 ED/EA)。

策略建议: RD 是保底和冲刺的主力轮次。建议组合: 2-3 冲刺 + 2-3 匹配 + 1-2 保底。`,
  },
  rolling: {
    title: "RA (Rolling Admission) — 滚动录取",
    description: `申请后 4-8 周内出结果，没有固定截止日。名额是先到先得。

部分 Rolling 学校: Penn State, University of Pittsburgh, Indiana University, Michigan State。

⚠️ 即使 Rolling 也没有截止日，但申请太晚可能没有名额。建议在 Priority Deadline (如有) 前提交。`,
  },
};
