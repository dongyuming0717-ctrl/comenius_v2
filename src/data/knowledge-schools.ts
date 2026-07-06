// 各校申请详情 — US 40+ / UK 10 / HK 8
// 每校各轮次具体截止日期 (针对 2026-2027 申请季)

export interface DeadlineEntry {
  label: string;        // "ED", "EA", "ED2", "RD", "RA"
  labelZh: string;
  date: string;         // ISO "2026-11-01"
  decisionDate?: string;
  binding: boolean;
  notes?: string;
}

export interface USSchool {
  key: string;
  name: string;
  nameZh: string;
  color: string;
  imageUrl?: string;
  ranking: string;
  website: string;
  country: string;
  deadlines: DeadlineEntry[];
  applicationSystem: string;
  supplementEssays: string;
  hasInterview: boolean;
  testingPolicy: string;
  notes?: string;
}

export interface UKSchool {
  key: string;
  name: string;
  nameZh: string;
  color: string;
  imageUrl?: string;
  website: string;
  country: string;
  oxbridge: boolean;
  ucasDeadline: string;
  admissionsTests: { course: string; test: string; deadline: string }[];
  hasInterview: boolean;
  interviewInfo: string;
  collegeSystem: string;
  notes: string;
}

export interface HKSchool {
  key: string;
  name: string;
  nameZh: string;
  color: string;
  imageUrl?: string;
  website: string;
  country: string;
  applicationSystem: string;
  deadlines: {
    round: string;
    roundZh: string;
    date: string;
    decisionDate?: string;
    notes?: string;
  }[];
  requirements: string;
  interviewInfo: string;
  offerTimeline: string;
  scholarship?: string;
  depositDeadline?: string;
}

// ======================== US Schools ========================

export const usSchools: USSchool[] = [
  // -- Ivy League --
  {
    key: "harvard",
    color: "#A51C30",
    name: "Harvard University", nameZh: "哈佛大学", ranking: "US News #3", website: "https://college.harvard.edu/", country: "US",
    deadlines: [
      { label: "REA", labelZh: "限制性早申", date: "2026-11-01", decisionDate: "2026-12-15", binding: false, notes: "REA 不可同时申其他私立大学 ED/EA，但可申公立大学 EA 及海外大学" },
      { label: "RD", labelZh: "常规申请", date: "2027-01-01", decisionDate: "2027-03-30", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "5 short essays (~150 words each):\n1. Diversity & Contribution: \"How will the life experiences that shape who you are today enable you to contribute to Harvard?\"\n2. Disagreement: \"Describe a time when you strongly disagreed with someone about an idea or issue. How did you communicate or engage with this person? What did you learn?\"\n3. Extracurriculars: \"Briefly describe any of your extracurricular activities, employment experience, travel, or family responsibilities that have shaped who you are.\"\n4. Future Goals: \"How do you hope to use your Harvard education in the future?\"\n5. Roommate: \"Top 3 things your roommates might like to know about you.\" ", hasInterview: true, testingPolicy: "Test-Required (2026-27 申请季恢复要求 SAT/ACT)",
    notes: "REA 被 Defer 的学生进入 RD 池。面试为校友面试，非必需。"
  },
  {
    key: "yale",
    color: "#00356B",
    name: "Yale University", nameZh: "耶鲁大学", ranking: "US News #5", website: "https://admissions.yale.edu/", country: "US",
    deadlines: [
      { label: "REA", labelZh: "限制性早申", date: "2026-11-01", decisionDate: "2026-12-15", binding: false },
      { label: "RD", labelZh: "常规申请", date: "2027-01-02", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "Short Answers:\n1. Academic Interest (200 words): \"Tell us about a topic or idea that excites you and is related to one or more academic areas you selected. Why are you drawn to it?\"\n2. Why Yale (125 words): \"What is it about Yale that has led you to apply?\"\nShort Takes (35 words each):\n3. \"If you could teach any college course, write a book, or create an original piece of art of any kind, what would it be?\"\n4. \"What is one aspect of yourself that you hope to grow or develop during college?\"\n5. \"What is something about you that is not included anywhere else in your application?\"\nEssay (400 words, choose one):\nA. Reflect on a time you discussed an issue important to you with someone holding an opposing view.\nB. Reflect on your membership in a community to which you feel connected.\nC. Reflect on an element of your personal experience that you feel will enrich your college. ", hasInterview: true, testingPolicy: "Test-Flexible (SAT/ACT/AP/IB 均可)", notes: "REA 同 Harvard — 不可同时申其他私立 EA/ED。"
  },
  {
    key: "princeton",
    color: "#EE7F2D",
    name: "Princeton University", nameZh: "普林斯顿大学", ranking: "US News #1", website: "https://admission.princeton.edu/", country: "US",
    deadlines: [
      { label: "REA", labelZh: "限制性早申", date: "2026-11-01", decisionDate: "2026-12-15", binding: false },
      { label: "RD", labelZh: "常规申请", date: "2027-01-01", decisionDate: "2027-03-31", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "6 supplements + Graded Paper:\n1. Activity (150 words): \"Briefly elaborate on an activity, organization, work experience, or hobby that has been particularly meaningful to you.\"\n2. Difficult Conversations (250 words): \"Share a time when you had a conversation about a difficult topic. What insight did you gain?\"\n3. Service & Civic Engagement (250 words): \"Tell us how your story intersects (or will intersect) with Princeton's commitment to service.\"\n4. New Skill (50 words): \"What is a new skill you would like to learn in college?\"\n5. Joy (50 words): \"What brings you joy?\"\n6. Soundtrack (50 words): \"What song represents the soundtrack of your life at this moment?\"\nREQUIRED: Graded written paper (high school humanities/social sciences paper)", hasInterview: true, testingPolicy: "Test-Optional (延续至 2026-27)", notes: "Graded Paper 是 Princeton 独特要求 — 需要提交一篇高中已批改的英文/历史论文。"
  },
  {
    key: "columbia",
    color: "#092A5E",
    name: "Columbia University", nameZh: "哥伦比亚大学", ranking: "US News #13", website: "https://undergrad.admissions.columbia.edu/", country: "US",
    deadlines: [
      { label: "ED", labelZh: "早决定", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-01", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "7 questions total:\nList Question (100 words): \"List a selection of texts, resources and outlets that have contributed to your intellectual development outside of academic courses.\"\nShort Answers (150 words each):\n1. \"Tell us about an aspect of your life so far that is important to you, and describe how it has shaped the way you would learn from and contribute to Columbia.\"\n2. \"Please describe a time when you did not agree with someone and discuss how you engaged with them.\"\n3. \"Please describe a situation in which you have navigated through adversity and discuss how you changed as a result.\"\n4. \"Why are you interested in attending Columbia University?\"\n5. \"What attracts you to your preferred areas of study at Columbia College or Columbia Engineering?\" ", hasInterview: true, testingPolicy: "Test-Optional (永久)", notes: "ED 录取率显著高于 RD (约 11% vs 3%)。CC 和 SEAS 分开招生。"
  },
  {
    key: "brown",
    color: "#4E3629",
    name: "Brown University", nameZh: "布朗大学", ranking: "US News #13", website: "https://admission.brown.edu/", country: "US",
    deadlines: [
      { label: "ED", labelZh: "早决定", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-03", decisionDate: "2027-03-31", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "3 essays (Brown's Open Curriculum focus):\n1. Open Curriculum (250 words): \"Brown's Open Curriculum allows students to explore broadly while also diving deeply into their academic pursuits. Tell us about any academic interests that excite you, and how you would use the Open Curriculum.\"\n2. Community (150 words): \"Share an experience that shaped your perspective on community.\"\n3. Challenge (150 words): \"Brown students care deeply about their work and the world around them. Describe a time you were challenged by a perspective different from your own. How did you respond?\" ", hasInterview: true, testingPolicy: "Test-Required (恢复)", notes: "Open Curriculum (无必修通识) 是 Brown 的核心特色。Video Introduction 可选提交 (推荐)。"
  },
  {
    key: "cornell",
    color: "#B31B1B",
    name: "Cornell University", nameZh: "康奈尔大学", ranking: "US News #11", website: "https://admissions.cornell.edu/", country: "US",
    deadlines: [
      { label: "ED", labelZh: "早决定", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-02", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "College-specific essays (each college has its own prompt, ~250-650 words):\n- Arts & Sciences: \"Describe how your interest in the College of Arts and Sciences developed and why you want to study here.\"\n- Engineering: \"What excites you about engineering at Cornell, and what specific goals would you pursue?\"\n- Hotel Administration: \"What attracts you to hospitality and the Nolan School?\"\n- AAP (Architecture): \"Describe your creative process and how you would contribute to the AAP community.\"\nNote: Each of Cornell's 8 undergraduate colleges has a unique supplemental essay prompt. Check the specific college for exact wording. ", hasInterview: false, testingPolicy: "Test-Recommended (各学院政策不同)", notes: "各学院 (CAS/Engineering/Hotel/Dyson/AAP 等) 的录取难度差异很大。"
  },
  {
    key: "dartmouth",
    color: "#00693E",
    name: "Dartmouth College", nameZh: "达特茅斯学院", ranking: "US News #15", website: "https://admissions.dartmouth.edu/", country: "US",
    deadlines: [
      { label: "ED", labelZh: "早决定", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-02", decisionDate: "2027-03-31", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "3 essays:\n1. Why Dartmouth (100 words): \"As you seek a life of impact, what excites you about the Dartmouth community?\"\n2. Community (100 words): \"What from your own life will you bring to the Dartmouth community?\"\n3. Creative (100 words): \"Choose one of the creative prompts — from 'What excites you?' to 'Celebrate your nerdy side.'\" ", hasInterview: true, testingPolicy: "Test-Required (恢复)", notes: "D-Plan (季度制学术日历) 是 Dartmouth 特色。Peer Recommendation (同辈推荐信) 鼓励但不强制。"
  },
  {
    key: "upenn",
    color: "#011F5B",
    name: "University of Pennsylvania", nameZh: "宾夕法尼亚大学", ranking: "US News #10", website: "https://admissions.upenn.edu/", country: "US",
    deadlines: [
      { label: "ED", labelZh: "早决定", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-05", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "3 essays:\n1. Thank You Note (150-200 words): \"Write a short thank-you note to someone you have not yet thanked and would like to acknowledge.\"\n2. Why Penn + Why School (150-200 words): \"How will you explore community at Penn? How will you explore your intellectual and academic interests at the University of Pennsylvania? Please answer this question given the specific undergraduate school to which you are applying.\"\n3. (Engineering applicants only) \"How will you use your Penn Engineering degree to make a difference in the world?\" ", hasInterview: true, testingPolicy: "Test-Optional", notes: "Wharton 商学院、Engineering、Nursing 各学院分开招生，难度差异大。"
  },

  // -- Other Top 20 --
  {
    key: "stanford",
    color: "#8C1515",
    name: "Stanford University", nameZh: "斯坦福大学", ranking: "US News #4", website: "https://admission.stanford.edu/", country: "US",
    deadlines: [
      { label: "REA", labelZh: "限制性早申", date: "2026-11-01", decisionDate: "2026-12-15", binding: false },
      { label: "RD", labelZh: "常规申请", date: "2027-01-05", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "3 Essays (100-250 words each) + 5 Short Answers (50 words each):\nEssays:\n1. \"Reflect on an idea or experience that makes you genuinely excited about learning.\"\n2. \"Write a note to your future roommate.\" \n3. \"What distinctive contribution would you bring to Stanford?\"\nShort Answers (50 words each): various rapid-fire prompts testing intellectual curiosity, personal warmth, and authenticity. ", hasInterview: true, testingPolicy: "Test-Optional (延续至 2026-27)", notes: "Stanford 的补充文书以 'quirky' 闻名 (e.g., 'Write a letter to your future roommate')。REA defer 率很高。"
  },
  {
    key: "mit",
    color: "#A31F34",
    name: "Massachusetts Institute of Technology", nameZh: "麻省理工学院", ranking: "US News #2", website: "https://mitadmissions.org/", country: "US",
    deadlines: [
      { label: "EA", labelZh: "早申", date: "2026-11-01", decisionDate: "2026-12-15", binding: false },
      { label: "RD", labelZh: "常规申请", date: "2027-01-05", decisionDate: "2027-03-15", binding: false },
    ],
    applicationSystem: "MIT 独立系统 (myMIT)", supplementEssays: "5 essays (MIT uses own application, not Common App):\n1. World You Come From (≤250 words): \"Describe the world you come from. How has that world shaped your dreams and aspirations?\"\n2. Field of Study (≤100 words): \"Pick what field of study at MIT appeals to you the most right now, and tell us more about why.\"\n3. For Pleasure (200-250 words): \"Tell us about something you do simply for the pleasure of it.\"\n4. Community Contribution (200-250 words): \"Describe one way in which you have contributed to your community.\"\n5. Challenge (200-250 words): \"Tell us about the most significant challenge you've faced or something important that didn't go according to plan.\" ", hasInterview: true, testingPolicy: "Test-Required (SAT/ACT 必须，且要求 SAT Math 或 ACT Math+Science)", notes: "MIT 不使用 Common App！有自己的申请系统 myMIT。典型的 'maker' 文化。"
  },
  {
    key: "uchicago",
    color: "#800000",
    name: "University of Chicago", nameZh: "芝加哥大学", ranking: "US News #11", website: "https://collegeadmissions.uchicago.edu/", country: "US",
    deadlines: [
      { label: "EA", labelZh: "早申", date: "2026-11-01", decisionDate: "2026-12-15", binding: false },
      { label: "ED1", labelZh: "早决定 1", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "ED2", labelZh: "早决定 2", date: "2027-01-06", decisionDate: "2027-02-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-06", decisionDate: "2027-03-31", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "2 essays:\n1. Why UChicago (250 words): \"How does the University of Chicago, as you know it now, satisfy your desire for a particular kind of learning, community, and future?\"\n2. Extended Essay (choose one, ~500 words): UChicago's famous quirky prompts — e.g., \"What can actually be divided by zero?\", \"Where's Waldo, really?\", or \"Create your own prompt.\" ", hasInterview: false, testingPolicy: "Test-Optional (永久)", notes: "以学术严谨著称 ('where fun goes to die')。Uncommon Essay 是申请的标志性特色。ED1/ED2 录取率远高于 RD。"
  },
  {
    key: "duke",
    color: "#012169",
    name: "Duke University", nameZh: "杜克大学", ranking: "US News #6", website: "https://admissions.duke.edu/", country: "US",
    deadlines: [
      { label: "ED", labelZh: "早决定", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-02", decisionDate: "2027-03-31", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "2 essays:\n1. Why Duke (250 words): \"What is your sense of Duke as a university and a community, and why do you consider it a good match for you?\"\n2. Intellectual Experience (150 words): \"Tell us about an intellectual experience you have had that you found particularly meaningful.\" ", hasInterview: true, testingPolicy: "Test-Optional", notes: "Duke 的篮球文化很强。ED 录取率约 16% vs RD 约 4%。"
  },
  {
    key: "northwestern",
    color: "#4E2A84",
    name: "Northwestern University", nameZh: "西北大学", ranking: "US News #6", website: "https://admissions.northwestern.edu/", country: "US",
    deadlines: [
      { label: "ED", labelZh: "早决定", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-02", decisionDate: "2027-03-31", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "2 essays:\n1. Why Northwestern (300 words): \"We want to be sure we're setting you up for success. In 300 words, tell us how your interests and Northwestern's offerings align.\"\n2. Community (300 words): \"How have your specific life experiences and/or identities shaped your perspective and how would you contribute to the Northwestern community?\" ", hasInterview: true, testingPolicy: "Test-Optional", notes: "Quarter system (三学期制)。Medill 新闻学院和 Bienen 音乐学院单独申请。"
  },
  {
    key: "jhu",
    color: "#002D72",
    name: "Johns Hopkins University", nameZh: "约翰霍普金斯大学", ranking: "US News #6", website: "https://apply.jhu.edu/", country: "US",
    deadlines: [
      { label: "ED1", labelZh: "早决定 1", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "ED2", labelZh: "早决定 2", date: "2027-01-02", decisionDate: "2027-02-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-02", decisionDate: "2027-03-31", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "1 篇 Collaboration 短文 (300 words)。", hasInterview: false, testingPolicy: "Test-Optional (永久)", notes: "Pre-Med/生物医学工程全球顶尖。ED1 录取率远高于 RD。"
  },

  // -- Top 20-30 --
  {
    key: "vanderbilt",
    color: "#1A1A1A",
    name: "Vanderbilt University", nameZh: "范德堡大学", ranking: "US News #18", website: "https://admissions.vanderbilt.edu/", country: "US",
    deadlines: [
      { label: "ED1", labelZh: "早决定 1", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "ED2", labelZh: "早决定 2", date: "2027-01-01", decisionDate: "2027-02-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-01", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "1 篇课外活动短文 (250 words)。Peabody 教育学院有额外要求。", hasInterview: false, testingPolicy: "Test-Optional (延续至 2027)", notes: "ED1 录取率约 15-20%。Nashville 音乐之城。Peabody 教育学院全美顶尖。"
  },
  {
    key: "rice",
    color: "#0A509E",
    name: "Rice University", nameZh: "莱斯大学", ranking: "US News #18", website: "https://admission.rice.edu/", country: "US",
    deadlines: [
      { label: "ED1", labelZh: "早决定 1", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "ED2", labelZh: "早决定 2", date: "2027-01-04", decisionDate: "2027-02-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-04", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "3 篇短文 (Why Rice + Community + 一张代表你的图片说明)。", hasInterview: true, testingPolicy: "Test-Optional (延续至 2027)", notes: "Residential College System (住宿学院制)。Houston 地理位置好。"
  },
  {
    key: "washu",
    color: "#215732",
    name: "Washington University in St. Louis", nameZh: "圣路易斯华盛顿大学", ranking: "US News #21", website: "https://admissions.wustl.edu/", country: "US",
    deadlines: [
      { label: "ED1", labelZh: "早决定 1", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "ED2", labelZh: "早决定 2", date: "2027-01-02", decisionDate: "2027-02-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-02", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "1 篇短文 (200 words) — 介绍一件对你重要的事/人/地方。", hasInterview: false, testingPolicy: "Test-Optional", notes: "Pre-Med 极强。不强制面试但有视频介绍 (Optional Video)。ED 录取率远高于 RD。"
  },
  {
    key: "emory",
    color: "#012A77",
    name: "Emory University", nameZh: "埃默里大学", ranking: "US News #24", website: "https://apply.emory.edu/", country: "US",
    deadlines: [
      { label: "ED1", labelZh: "早决定 1", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "ED2", labelZh: "早决定 2", date: "2027-01-01", decisionDate: "2027-02-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-01", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "2 篇短文 (Academic Interests + Community/Reflection)。", hasInterview: false, testingPolicy: "Test-Optional", notes: "Oxford College 和 Emory College 双校区可选。Pre-Med/Business 强。"
  },
  {
    key: "cmu",
    color: "#B11924",
    name: "Carnegie Mellon University", nameZh: "卡内基梅隆大学", ranking: "US News #21", website: "https://admission.cmu.edu/", country: "US",
    deadlines: [
      { label: "ED1", labelZh: "早决定 1", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "ED2", labelZh: "早决定 2", date: "2027-01-02", decisionDate: "2027-02-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-02", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "1 篇 Why Major (300 words) + Writing Supplement (各学院不同)。", hasInterview: false, testingPolicy: "Test-Optional (但 SCS/Engineering 强烈推荐)", notes: "CS #1, Drama #1, Engineering 顶尖。各学院录取难度差异极大 (SCS 录取率约 5%)。"
  },
  {
    key: "nyu",
    color: "#57068C",
    name: "New York University", nameZh: "纽约大学", ranking: "US News #30", website: "https://www.nyu.edu/admissions.html", country: "US",
    deadlines: [
      { label: "ED1", labelZh: "早决定 1", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "ED2", labelZh: "早决定 2", date: "2027-01-01", decisionDate: "2027-02-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-05", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "1 篇 Why NYU 短文 (250 words)。Stern/Tisch 有额外要求。", hasInterview: false, testingPolicy: "Test-Flexible (SAT/ACT/AP/IB 均可)", notes: "Stern 商学院和 Tisch 艺术学院申请竞争极为激烈。NYU 无校园 (城市大学)。"
  },
  {
    key: "usc",
    color: "#990000",
    name: "University of Southern California", nameZh: "南加州大学", ranking: "US News #27", website: "https://admission.usc.edu/", country: "US",
    deadlines: [
      { label: "EA", labelZh: "早申", date: "2026-11-01", decisionDate: "2027-01-20", binding: false, notes: "EA 非绑定" },
      { label: "RD", labelZh: "常规申请", date: "2027-01-15", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "2 篇短文 (Why USC + 更多关于你)。部分学院 (Cinema/Marshall 等) 有额外要求。", hasInterview: false, testingPolicy: "Test-Optional", notes: "Cinema/Game Design #1。Merit Scholarship 申请需在 12 月 1 日前提交。"
  },
  {
    key: "georgetown",
    color: "#041E42",
    name: "Georgetown University", nameZh: "乔治城大学", ranking: "US News #24", website: "https://uadmissions.georgetown.edu/", country: "US",
    deadlines: [
      { label: "EA", labelZh: "早申", date: "2026-11-01", decisionDate: "2026-12-15", binding: false, notes: "EA 不可同时申其他 ED" },
      { label: "RD", labelZh: "常规申请", date: "2027-01-10", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Georgetown 独立系统", supplementEssays: "3 篇短文 (School-specific + Activity + Personal)。", hasInterview: true, testingPolicy: "Test-Required (必须提交所有 SAT/ACT 成绩!)", notes: "⚠️ 必须提交所有 SAT/ACT 成绩 (不能 Score Choice)。国际关系/外交 #1。不使用 Common App。"
  },
  {
    key: "notre_dame",
    color: "#0C2340",
    name: "University of Notre Dame", nameZh: "圣母大学", ranking: "US News #18", website: "https://admissions.nd.edu/", country: "US",
    deadlines: [
      { label: "REA", labelZh: "限制性早申", date: "2026-11-01", decisionDate: "2026-12-15", binding: false },
      { label: "RD", labelZh: "常规申请", date: "2027-01-02", decisionDate: "2027-03-31", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "3 篇短文 (Why ND + Faith/Values + Most Influential)。", hasInterview: false, testingPolicy: "Test-Optional", notes: "天主教大学。REA 不可同时 ED 其他学校。"
  },
  {
    key: "umich",
    color: "#00274C",
    name: "University of Michigan - Ann Arbor", nameZh: "密歇根大学安娜堡分校", ranking: "US News #21", website: "https://admissions.umich.edu/", country: "US",
    deadlines: [
      { label: "EA", labelZh: "早申", date: "2026-11-01", decisionDate: "2027-01-31", binding: false },
      { label: "RD", labelZh: "常规申请", date: "2027-02-01", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "2 篇短文 (Why UMich + Community)。Ross 商学院有额外申请。", hasInterview: false, testingPolicy: "Test-Optional", notes: "EA 放榜较晚 (1月底)。Ross 商学院直申竞争激烈，也可以进校后再申请。"
  },
  {
    key: "uva",
    color: "#232D4B",
    name: "University of Virginia", nameZh: "弗吉尼亚大学", ranking: "US News #24", website: "https://admission.virginia.edu/", country: "US",
    deadlines: [
      { label: "ED", labelZh: "早决定", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "EA", labelZh: "早申", date: "2026-11-01", decisionDate: "2027-02-15", binding: false },
      { label: "RD", labelZh: "常规申请", date: "2027-01-05", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "2 篇短文 (School-specific + Personal)。", hasInterview: false, testingPolicy: "Test-Optional", notes: "ED 为州内学生保留大量名额。作为公立常春藤，州外/国际生竞争激烈。"
  },
  {
    key: "unc",
    color: "#7BAFD4",
    name: "UNC Chapel Hill", nameZh: "北卡教堂山分校", ranking: "US News #27", website: "https://admissions.unc.edu/", country: "US",
    deadlines: [
      { label: "EA", labelZh: "早申", date: "2026-10-15", decisionDate: "2027-01-31", binding: false },
      { label: "RD", labelZh: "常规申请", date: "2027-01-15", decisionDate: "2027-03-31", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "2 篇短文 (250 words each)。", hasInterview: false, testingPolicy: "Test-Optional", notes: "EA 截止较早 (10 月 15 日!)。公立大学中排名靠前，对州外学生名额有限。"
  },
  {
    key: "tufts",
    color: "#3E8EDE",
    name: "Tufts University", nameZh: "塔夫茨大学", ranking: "US News #37", website: "https://admissions.tufts.edu/", country: "US",
    deadlines: [
      { label: "ED1", labelZh: "早决定 1", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "ED2", labelZh: "早决定 2", date: "2027-01-04", decisionDate: "2027-02-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-04", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "2 篇短文 (Why Tufts + 经典 'Let your life speak' 创意短文)。", hasInterview: true, testingPolicy: "Test-Optional", notes: "国际关系 (Fletcher) 和 IR 非常强。SMFA 艺术学院单独面试。"
  },
  {
    key: "bc",
    color: "#8C2232",
    name: "Boston College", nameZh: "波士顿学院", ranking: "US News #37", website: "https://www.bc.edu/admission", country: "US",
    deadlines: [
      { label: "ED1", labelZh: "早决定 1", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "ED2", labelZh: "早决定 2", date: "2027-01-02", decisionDate: "2027-02-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-02", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "1 篇短文 (250 words) + HCE (人文核心) 相关可选短文。", hasInterview: false, testingPolicy: "Test-Optional", notes: "Carroll 商学院强。Jesuit 传统。"
  },
  {
    key: "bu",
    color: "#CC0000",
    name: "Boston University", nameZh: "波士顿大学", ranking: "US News #41", website: "https://www.bu.edu/admissions/", country: "US",
    deadlines: [
      { label: "ED1", labelZh: "早决定 1", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "ED2", labelZh: "早决定 2", date: "2027-01-04", decisionDate: "2027-02-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-04", decisionDate: "2027-03-31", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "1 篇 Why BU (250 words)。", hasInterview: false, testingPolicy: "Test-Optional", notes: "Com 新闻学院强。Trustee Scholarship (全额奖学金) 需 12 月 1 日前提交额外 Essay。"
  },
  {
    key: "northeastern",
    color: "#D41B2C",
    name: "Northeastern University", nameZh: "东北大学", ranking: "US News #54", website: "https://admissions.northeastern.edu/", country: "US",
    deadlines: [
      { label: "ED1", labelZh: "早决定 1", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "EA", labelZh: "早申", date: "2026-11-01", decisionDate: "2027-02-01", binding: false },
      { label: "ED2", labelZh: "早决定 2", date: "2027-01-01", decisionDate: "2027-02-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-01", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "无额外短文 (仅 Common App Personal Statement)。", hasInterview: false, testingPolicy: "Test-Optional", notes: "Co-op (带薪实习) 项目是全美最好之一。N.U.in 和 Global Scholars 项目给 EA/RD 学生提供海外第一学期的选项。"
  },

  // -- Strong Publics --
  {
    key: "uiuc",
    color: "#E84A27",
    name: "University of Illinois Urbana-Champaign", nameZh: "伊利诺伊大学香槟分校", ranking: "US News #33", website: "https://admissions.illinois.edu/", country: "US",
    deadlines: [
      { label: "EA", labelZh: "早申", date: "2026-11-01", decisionDate: "2027-01-31", binding: false },
      { label: "RD", labelZh: "常规申请", date: "2027-01-05", decisionDate: "2027-03-01", binding: false },
    ],
    applicationSystem: "Common App / myIllini", supplementEssays: "2-3 篇短文 (Why Major / Why UIUC / 部分学院额外)。CS 和 Engineering 竞争激烈。", hasInterview: false, testingPolicy: "Test-Optional (但 Engineering 推荐提交)", notes: "CS 全美前 5 (Grazinger College of Computing)。工程也顶尖。"
  },
  {
    key: "purdue",
    color: "#CEB888",
    name: "Purdue University", nameZh: "普渡大学", ranking: "US News #46", website: "https://admissions.purdue.edu/", country: "US",
    deadlines: [
      { label: "EA", labelZh: "早申", date: "2026-11-01", decisionDate: "2027-01-15", binding: false },
      { label: "RD", labelZh: "常规申请", date: "2027-01-15", decisionDate: "2027-03-31", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "无额外短文 (大多数专业) — 工程学院可选 Honor College 短文。", hasInterview: false, testingPolicy: "Test-Expected (鼓励提交)", notes: "Engineering/CS 强。国际生尤其是工科申请竞争激烈 (中国学生比例较高)。"
  },
  {
    key: "ut_austin",
    color: "#BF5700",
    name: "UT Austin", nameZh: "德州大学奥斯汀分校", ranking: "US News #30", website: "https://admissions.utexas.edu/", country: "US",
    deadlines: [
      { label: "EA", labelZh: "优先截止", date: "2026-10-15", decisionDate: "2027-02-01", binding: false },
      { label: "RD", labelZh: "常规申请", date: "2026-12-01", decisionDate: "2027-03-01", binding: false },
    ],
    applicationSystem: "Common App / ApplyTexas", supplementEssays: "2-3 篇短文 (Topic A + Topic E + 可选)。", hasInterview: false, testingPolicy: "Test-Optional", notes: "⚠️ RD 截止 12 月 1 日 (比大多数学校早!)。国际生被 auto-admit 规则排除。McCombs 商学院竞争激烈。"
  },
  {
    key: "georgia_tech", name: "Georgia Tech", nameZh: "佐治亚理工学院", ranking: "US News #33", website: "https://admission.gatech.edu/", country: "US",
    deadlines: [
      { label: "EA1", labelZh: "Georgia 早申", date: "2026-10-15", decisionDate: "2026-12-15", binding: false, notes: "仅 Georgia 居民" },
      { label: "EA2", labelZh: "国际生/州外早申", date: "2026-11-01", decisionDate: "2027-01-31", binding: false },
      { label: "RD", labelZh: "常规申请", date: "2027-01-04", decisionDate: "2027-03-31", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "1 篇短文 (Why Georgia Tech + 你的贡献)。", hasInterview: false, testingPolicy: "Test-Required (恢复)", notes: "Engineering/CS 全美顶尖。州外/国际生竞争极为激烈。"
  },
  {
    key: "uw_seattle", name: "University of Washington - Seattle", nameZh: "华盛顿大学西雅图", ranking: "US News #46", website: "https://admit.washington.edu/", country: "US",
    deadlines: [
      { label: "RD", labelZh: "常规申请", date: "2026-11-15", decisionDate: "2027-03-01", binding: false, notes: "⚠️ 截止非常早!" },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "1 篇短文 (Diversity/Community)。CS 专业有额外申请 (Direct to Major)。", hasInterview: false, testingPolicy: "Test-Optional (永久)", notes: "⚠️ 申请截止 11 月 15 日，比绝大多数学校早! CS 全美前 10 (Paul Allen School)。Direct Admit CS 录取率极低 (~2-3%)。"
  },

  // -- LACs --
  {
    key: "williams", name: "Williams College", nameZh: "威廉姆斯学院", ranking: "LAC #1", website: "https://admission.williams.edu/", country: "US",
    deadlines: [
      { label: "ED", labelZh: "早决定", date: "2026-11-15", decisionDate: "2026-12-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-06", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "无额外短文 (仅 Common App)! 可选提交 Academic Paper。", hasInterview: false, testingPolicy: "Test-Optional", notes: "LAC 排名第一。Tutorial System (牛津式导师制)。Winter Study 一月学期。"
  },
  {
    key: "amherst", name: "Amherst College", nameZh: "阿默斯特学院", ranking: "LAC #2", website: "https://www.amherst.edu/admission", country: "US",
    deadlines: [
      { label: "ED", labelZh: "早决定", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-03", decisionDate: "2027-03-20", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "2 篇短文 (Optional — 推荐提交)。", hasInterview: false, testingPolicy: "Test-Optional", notes: "Open Curriculum (无必修)。Five College Consortium (可跨校选课)。"
  },
  {
    key: "swarthmore", name: "Swarthmore College", nameZh: "斯沃斯莫尔学院", ranking: "LAC #3", website: "https://www.swarthmore.edu/admissions", country: "US",
    deadlines: [
      { label: "ED1", labelZh: "早决定 1", date: "2026-11-15", decisionDate: "2026-12-15", binding: true },
      { label: "ED2", labelZh: "早决定 2", date: "2027-01-04", decisionDate: "2027-02-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-04", decisionDate: "2027-03-31", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "2 篇短文 (Why Swarthmore + Intellectual Interest)。", hasInterview: true, testingPolicy: "Test-Optional", notes: "Engineering LAC (少数有工程专业的文理学院)。Honors Program。严格的学术氛围。"
  },
  {
    key: "wellesley", name: "Wellesley College", nameZh: "韦尔斯利学院", ranking: "LAC #7", website: "https://www.wellesley.edu/admission", country: "US",
    deadlines: [
      { label: "ED1", labelZh: "早决定 1", date: "2026-11-01", decisionDate: "2026-12-15", binding: true },
      { label: "ED2", labelZh: "早决定 2", date: "2027-01-01", decisionDate: "2027-02-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-08", decisionDate: "2027-03-31", binding: false },
    ],
    applicationSystem: "Common App", supplementEssays: "1 篇短文 (Why Wellesley + 对你重要的社区)。", hasInterview: false, testingPolicy: "Test-Optional", notes: "女子学院。MIT 交换项目。Albright Institute 等特色项目。"
  },
  {
    key: "pomona", name: "Pomona College", nameZh: "波莫纳学院", ranking: "LAC #5", website: "https://www.pomona.edu/admission", country: "US",
    deadlines: [
      { label: "ED1", labelZh: "早决定 1", date: "2026-11-15", decisionDate: "2026-12-15", binding: true },
      { label: "ED2", labelZh: "早决定 2", date: "2027-01-08", decisionDate: "2027-02-15", binding: true },
      { label: "RD", labelZh: "常规申请", date: "2027-01-08", decisionDate: "2027-04-01", binding: false },
    ],
    applicationSystem: "Common App / Coalition", supplementEssays: "3 篇短文 (Why Pomona + Identity + Fun)。", hasInterview: false, testingPolicy: "Test-Optional", notes: "Claremont Colleges 之一 (可跨校选课)。加州气候。Sunshine and oranges。"
  },
];

// ======================== UK Schools ========================

export const ukSchools: UKSchool[] = [
  {
    key: "cambridge",
    color: "#163A62",
    name: "University of Cambridge", nameZh: "剑桥大学", website: "https://www.undergraduate.study.cam.ac.uk/", country: "UK", oxbridge: true,
    ucasDeadline: "2026-10-15",
    admissionsTests: [
      { course: "Mathematics", test: "STEP 2 & 3", deadline: "每年 6 月考试 (前一年 3 月注册)" },
      { course: "Computer Science", test: "TMUA", deadline: "2026-10-15 前注册" },
      { course: "Economics", test: "TMUA", deadline: "2026-10-15 前注册" },
      { course: "Engineering", test: "ESAT (Engineering & Science Admissions Test)", deadline: "2026-10-15 前注册" },
      { course: "Natural Sciences", test: "ESAT", deadline: "2026-10-15 前注册" },
      { course: "Chemical Engineering & Biotechnology", test: "ESAT", deadline: "2026-10-15 前注册" },
      { course: "Veterinary Medicine", test: "ESAT", deadline: "2026-10-15 前注册" },
      { course: "Medicine", test: "UCAT", deadline: "2026-09-28 前注册" },
      { course: "Law", test: "LNAT", deadline: "2026-10-15 前注册 (除特殊说明)" },
    ],
    hasInterview: true,
    interviewInfo: "剑桥面试是申请的核心环节。多数学院对绝大多数申请者进行面试(录取率前的筛选)。面试通常在 12 月前两周进行，国际生可通过 Zoom/Whereby 线上面试。面试由 1-3 位 academics 进行，时长约 20-45 分钟，包含学术讨论和解题环节。",
    collegeSystem: "剑桥有 29 个本科 college。UCAS 申请时需选择一个 college (或做 Open Application)。录取由各 college 独立做出，但设有 Winter Pool 机制(未收到首选 college offer 的强申请者可能被其他 college 录取)。",
    notes: `⚠️ 除 UCAS 申请外，剑桥还要求所有申请者提交 My Cambridge Application (原 SAQ)。该表格在提交 UCAS 后通过邮件邀请填写，截止日期通常为 10 月 22 日。

My Cambridge Application 包含:
- 额外的个人信息和照片上传
- AS/A-Level (或同等) 的 UMS 成绩
- 主题课程模块详情
- 可选提交补充个人陈述

剑桥会对所有申请者进行学术评估，通常结合 admissions test 分数和面试表现来做最终决定。没有统一的 GPA 门槛，但需要优异的学术记录。`
  },
  {
    key: "oxford",
    color: "#002147",
    name: "University of Oxford", nameZh: "牛津大学", website: "https://www.ox.ac.uk/admissions/undergraduate", country: "UK", oxbridge: true,
    ucasDeadline: "2026-10-15",
    admissionsTests: [
      { course: "Mathematics / Mathematics & CS", test: "MAT (Mathematics Admissions Test)", deadline: "2026-10-15 前注册" },
      { course: "Computer Science / CS & Philosophy", test: "MAT", deadline: "2026-10-15 前注册" },
      { course: "Physics / Physics & Philosophy", test: "PAT (Physics Aptitude Test)", deadline: "2026-10-15 前注册" },
      { course: "Engineering", test: "PAT", deadline: "2026-10-15 前注册" },
      { course: "Materials Science", test: "PAT", deadline: "2026-10-15 前注册" },
      { course: "History", test: "HAT (History Aptitude Test)", deadline: "2026-10-15 前注册" },
      { course: "PPE (Philosophy, Politics & Economics)", test: "TSA (Thinking Skills Assessment)", deadline: "2026-10-15 前注册" },
      { course: "Experimental Psychology", test: "TSA", deadline: "2026-10-15 前注册" },
      { course: "Medicine", test: "UCAT", deadline: "2026-09-28 前注册" },
      { course: "Law", test: "LNAT", deadline: "2026-10-15 前注册" },
      { course: "Classics / Classics & English", test: "CAT (Classics Admissions Test)", deadline: "2026-10-15 前注册" },
    ],
    hasInterview: true,
    interviewInfo: "牛津面试通常在 12 月上旬至中旬进行。大多数申请者会被 2 个 college 面试 (第一学院 + 第二学院)。面试内容为学术讨论——导师们会模拟 tutorial 场景，测试你的思维方式和学术潜力。国际生可参加线上面试。面试邀请通常 11 月下旬至 12 月初发出。",
    collegeSystem: "牛津有 30+ 个本科 college 和 6 个 Permanent Private Halls。各 college 独立招生但学术标准统一。UCAS 申请时可选 college 或 Open Application (随机分配)。部分课程 (如 Computer Science, Mathematics) 所有 college 联合面试。",
    notes: `牛津不要求额外申请表格 (区别于 Cambridge 的 My Cambridge Application)。

录取主要看三点:
1. Admissions Test 成绩
2. 面试表现
3. 学术成绩 (A-Level/IB 预测分 + GCSE)

面试邀请率约 40-60% (视专业而异)，最终录取率约 15-17%。没有面试几乎不可能被录取。`
  },
  {
    key: "imperial",
    color: "#003E74",
    name: "Imperial College London", nameZh: "帝国理工学院", website: "https://www.imperial.ac.uk/study/apply/undergraduate/", country: "UK", oxbridge: false,
    ucasDeadline: "2027-01-29 (医学: 2026-10-15)",
    admissionsTests: [
      { course: "Mathematics", test: "TMUA (推荐) 或 STEP (部分 offer)", deadline: "2026-10-15 前注册 TMUA" },
      { course: "Computing", test: "TMUA", deadline: "2026-10-15 前注册" },
      { course: "Economics, Finance & Data Science", test: "TMUA", deadline: "2026-10-15 前注册" },
      { course: "Physics / Mechanical Engineering / EEE / Aeronautics 等", test: "ESAT", deadline: "2026-10-15 前注册" },
      { course: "Medicine", test: "UCAT", deadline: "2026-09-28 前注册" },
    ],
    hasInterview: true,
    interviewInfo: "帝国理工多数 STEM 专业有面试 (线上为主)。面试通常 11 月至 3 月进行。形式因专业而已，可能包含技术讨论、解题环节或小组任务。部分专业 (如 Computing) 面试率较高。",
    collegeSystem: "无 college 系统 (统一招生)。",
    notes: `ICL 近年越来越重视 admissions tests。TMUA 和 ESAT 成绩对 STEM 专业录取至关重要。帝国理工的 offer 条件通常较高 (A*AA 到 A*A*A)，且普遍不接受重考。`

  },
  {
    key: "lse",
    color: "#E70039",
    name: "London School of Economics", nameZh: "伦敦政治经济学院", website: "https://www.lse.ac.uk/study-at-lse/Undergraduate", country: "UK", oxbridge: false,
    ucasDeadline: "2027-01-29",
    admissionsTests: [
      { course: "BSc Economics / BSc Econometrics & Mathematical Economics", test: "TMUA (强烈推荐)", deadline: "2026-10-15 前注册" },
      { course: "BSc Mathematics & Economics / BSc Mathematics with Economics", test: "TMUA (强烈推荐)", deadline: "2026-10-15 前注册" },
      { course: "BSc Finance / BSc Accounting & Finance", test: "TMUA (推荐)", deadline: "2026-10-15 前注册" },
      { course: "LLB Law", test: "LNAT", deadline: "2027-01-29 前注册" },
    ],
    hasInterview: false,
    interviewInfo: "LSE 极少面试本科生 (只有少数特殊专业如 LLB Law 可能面试)。录取主要基于 UCAS 申请 (PS + 预测分 + 推荐信 + TMUA)。",
    collegeSystem: "无 college 系统。",
    notes: `LSE 的录取竞争极为激烈 (录取率约 8-10%)。PS (Personal Statement) 是决定性的——LSE 非常看重 PS 中展示的学术兴趣、阅读量和批判性思维。

TMUA 成绩优异 (6.5+) 对经济学相关专业录取有很大帮助。经济系明确表示 TMUA 是区分候选人的重要指标。

没有面试意味着 PS 和 TMUA 是你仅有的两个"展示机会"。`

  },
  {
    key: "ucl",
    color: "#555555",
    name: "UCL (University College London)", nameZh: "伦敦大学学院", website: "https://www.ucl.ac.uk/prospective-students/undergraduate/", country: "UK", oxbridge: false,
    ucasDeadline: "2027-01-29 (医学: 2026-10-15)",
    admissionsTests: [
      { course: "Law", test: "LNAT", deadline: "2027-01-29 前注册" },
      { course: "Medicine", test: "UCAT", deadline: "2026-09-28 前注册" },
      { course: "Mathematics / Mathematics with Economics", test: "STEP (部分 offer 可能附加)", deadline: "视 offer 条件" },
    ],
    hasInterview: true,
    interviewInfo: "UCL 部分专业有面试 (建筑、美术、医学等)。大多数学术专业不面试。面试为线上或线下。",
    collegeSystem: "无 college 系统。",
    notes: `UCL 是英国规模最大的大学之一，专业覆盖非常广。录取相对灵活，offer 条件从 ABB 到 A*A*A 不等。

UCL 的 PS 重要性适中——不如 LSE 那么重要，但比牛剑 (有面试和入学考试兜底) 更依赖 PS。

建筑 (Architecture) 和美术 (Fine Art) 有额外作品集要求。`
  },
  {
    key: "warwick",
    color: "#3C1053",
    name: "University of Warwick", nameZh: "华威大学", website: "https://warwick.ac.uk/study/undergraduate/", country: "UK", oxbridge: false,
    ucasDeadline: "2027-01-29",
    admissionsTests: [
      { course: "Mathematics / MORSE", test: "TMUA / MAT / STEP (至少一个推荐)", deadline: "2026-10-15 前注册 TMUA" },
      { course: "Economics", test: "TMUA (推荐)", deadline: "2026-10-15 前注册" },
      { course: "Computer Science", test: "TMUA (推荐)", deadline: "2026-10-15 前注册" },
    ],
    hasInterview: false,
    interviewInfo: "极少面试。部分专业 (如 MORSE) 可能会邀请部分申请者参加 Offer Holder Day。",
    collegeSystem: "无 college 系统。",
    notes: `Warwick 数学系和华威商学院 (WBS) 是其王牌。MORSE (Mathematics, Operational Research, Statistics, Economics) 是华威独有的明星专业。

数学系对 MAT/TMUA/STEP 成绩非常看重。TMUA 高分可以收到更低的 A-Level offer 条件。`
  },
  {
    key: "kings",
    color: "#0A2342",
    name: "King's College London", nameZh: "伦敦国王学院", website: "https://www.kcl.ac.uk/study/undergraduate", country: "UK", oxbridge: false,
    ucasDeadline: "2027-01-29 (医学/牙医: 2026-10-15)",
    admissionsTests: [
      { course: "Law", test: "LNAT", deadline: "2027-01-29 前注册" },
      { course: "Medicine / Dentistry", test: "UCAT", deadline: "2026-09-28 前注册" },
    ],
    hasInterview: false,
    interviewInfo: "大多数专业不面试。医学和牙医有面试 (MMI 形式)。",
    collegeSystem: "无 college 系统。",
    notes: `King's 的 War Studies (战争研究)、International Relations 和 Law 是其王牌。伦敦中心地理位置优越。`
  },
  {
    key: "edinburgh",
    color: "#041E42",
    name: "University of Edinburgh", nameZh: "爱丁堡大学", website: "https://www.ed.ac.uk/studying/undergraduate", country: "UK", oxbridge: false,
    ucasDeadline: "2027-01-29 (医学/兽医: 2026-10-15)",
    admissionsTests: [
      { course: "Medicine", test: "UCAT", deadline: "2026-09-28 前注册" },
    ],
    hasInterview: false,
    interviewInfo: "大多数专业不面试。医学有面试。",
    collegeSystem: "无 college 系统 (苏格兰四年制学位有自己的结构)。",
    notes: `爱丁堡大学是英语世界最古老的大学之一。苏格兰本科学制为 4 年 (MA Hons)。AI 和 Informatics 院系欧洲顶尖。`
  },
  {
    key: "manchester",
    color: "#660099",
    name: "University of Manchester", nameZh: "曼彻斯特大学", website: "https://www.manchester.ac.uk/study/undergraduate/", country: "UK", oxbridge: false,
    ucasDeadline: "2027-01-29 (医学/牙医: 2026-10-15)",
    admissionsTests: [
      { course: "Medicine / Dentistry", test: "UCAT", deadline: "2026-09-28 前注册" },
    ],
    hasInterview: true,
    interviewInfo: "部分专业 (医学、牙医、社工等) 有面试。大多数学术专业 Offer Holder Day 而非面试。",
    collegeSystem: "无 college 系统 (但有 Halls of Residence)。",
    notes: `曼大是英国最大的单一校区大学。材料科学 (Graphene) 和物理是其王牌。Manchester 城市生活成本较低。`
  },
  {
    key: "bristol", name: "University of Bristol", nameZh: "布里斯托大学", website: "https://www.bristol.ac.uk/study/undergraduate/", country: "UK", oxbridge: false,
    ucasDeadline: "2027-01-29 (医学/牙医/兽医: 2026-10-15)",
    admissionsTests: [
      { course: "Law", test: "LNAT", deadline: "2027-01-29 前注册" },
      { course: "Medicine / Dentistry / Veterinary", test: "UCAT", deadline: "2026-09-28 前注册" },
    ],
    hasInterview: false,
    interviewInfo: "大多数专业不面试。医学和牙医有面试。",
    collegeSystem: "无 college 系统。",
    notes: `Bristol 的 Engineering 和 Aerospace 非常强。城市生活质量高，被评为英国最宜居城市之一。`
  },
];

// ======================== HK Schools ========================

export const hkSchools: HKSchool[] = [
  {
    key: "hku",
    color: "#00683A",
    name: "The University of Hong Kong", nameZh: "香港大学", website: "https://admissions.hku.hk/", country: "HK",
    applicationSystem: "HKU 独立申请系统 (Non-JUPAS)",
    deadlines: [
      { round: "Early Round", roundZh: "首轮评估", date: "2026-11-15", decisionDate: "2026-12 - 2027-01", notes: "首轮申请者优先评估，优秀者可获 Early Offer" },
      { round: "Main Round", roundZh: "主轮申请", date: "2027-01-31", decisionDate: "2027-02 - 2027-05", notes: "主轮截止后的申请视名额情况处理" },
      { round: "Late Round", roundZh: "补录阶段", date: "2027-08-22", decisionDate: "2027-06 - 2027-08", notes: "Rolling 录取至录满为止" },
    ],
    requirements: "A-Level: 通常要求 3 AL + 1 AS (如 A*AA-A*A*A*)。IB: 37-42。IELTS: 6.5 (部分专业 7.0)。需推荐信 + Personal Statement。部分专业有额外面试/测试。",
    interviewInfo: "HKU 多数专业在首轮截止后陆续发放面试邀请 (12月-2月)。面试通常线上进行 (Zoom)，形式为个人面试或小组讨论。医学/MBBS 面试较早 (12月-1月)。法律/LLB 群面。建筑/Architecture 需 Aptitude Test。",
    offerTimeline: "Early Round: 12月-1月出 Offer。Main Round: 2月-5月出 Offer。部分专业 May-June 发出。",
    scholarship: "HKU Foundation Scholarship (全额/半额) — 自动考虑无需额外申请。Belt & Road Scholarship。各 Faculty-specific 奖学金。通常在发放 offer 时一并通知。",
    depositDeadline: "收到 offer 后通常 2-4 周内需缴纳 HK$20,000 留位费 (不可退)。"
  },
  {
    key: "cuhk",
    color: "#8A5A9E",
    name: "The Chinese University of Hong Kong", nameZh: "香港中文大学", website: "https://admission.cuhk.edu.hk/", country: "HK",
    applicationSystem: "CUHK 独立申请系统 (Non-JUPAS)",
    deadlines: [
      { round: "Early Round", roundZh: "提前录取", date: "2026-11-17", decisionDate: "2027-01 起", notes: "首轮申请者优先录取，滚动发 Offer" },
      { round: "Main Round", roundZh: "常规申请", date: "2027-01-05", decisionDate: "2027-02 - 2027-05" },
      { round: "Late Round", roundZh: "补录", date: "2027-05-30", decisionDate: "2027-06 - 2027-08", notes: "视剩余名额" },
    ],
    requirements: "A-Level: 3 AL (AAA-A*AA)。IB: 35-40。IELTS: 6.0-6.5。推荐信 + PS。部分专业需面试。",
    interviewInfo: "CUHK 部分专业有面试 (医学、法律、商科等)，提前批 12月-1月面试，主轮 2月-4月。形式以个人面试为主。",
    offerTimeline: "早轮 1月起滚动发放。主轮 2月-5月。",
    scholarship: "Admission Scholarship (自动考虑)。CUHK Vice-Chancellor's Scholarship。各书院 (College) 也有独立奖学金。",
    depositDeadline: "约 HK$10,000-15,000 (各专业不同)。"
  },
  {
    key: "hkust",
    color: "#003366",
    name: "The Hong Kong University of Science and Technology", nameZh: "香港科技大学", website: "https://join.hkust.edu.hk/", country: "HK",
    applicationSystem: "HKUST 独立申请系统",
    deadlines: [
      { round: "Early Round", roundZh: "早轮申请", date: "2026-11-21", decisionDate: "2026-12 - 2027-01", notes: "早轮申请者优先面试和录取" },
      { round: "Main Round", roundZh: "主轮申请", date: "2027-01-08", decisionDate: "2027-02 - 2027-05" },
      { round: "Late Round", roundZh: "补录", date: "2027-06-30", notes: "Rolling 录取" },
    ],
    requirements: "A-Level: 3 AL (AAB-A*A*A*)。IB: 35-42。IELTS: 6.0-6.5。推荐信 + PS。工程和商学院部分专业需面试。",
    interviewInfo: "HKUST 商学院 (Business) 和跨学科专业几乎都有面试 (12月-3月)。工程学院部分有面试。形式为 Zoom 个人面试或线上录制视频面试。面试注重英语表达和逻辑思维。",
    offerTimeline: "早轮 12月起出 Offer。主轮 2月-5月。",
    scholarship: "HKUST Academic Achievement Scholarship。Engineering/CS 方向也有专项奖学金。自动考虑。",
    depositDeadline: "约 HK$20,000 (留位费不可退)。"
  },
  {
    key: "cityu",
    color: "#8B0000",
    name: "City University of Hong Kong", nameZh: "香港城市大学", website: "https://www.cityu.edu.hk/admo/", country: "HK",
    applicationSystem: "CityU 独立申请系统",
    deadlines: [
      { round: "Early Round", roundZh: "早轮", date: "2026-11-15", decisionDate: "2027-01 - 2027-03" },
      { round: "Main Round", roundZh: "主轮", date: "2027-01-31", decisionDate: "2027-02 - 2027-06" },
      { round: "Late Round", roundZh: "补录", date: "2027-05-31", notes: "Rolling" },
    ],
    requirements: "A-Level: 3 AL (ABB-AAA)。IB: 32-38。IELTS: 6.0-6.5。推荐信 + PS。部分专业有面试。",
    interviewInfo: "商学院和创意媒体学院部分专业有面试。面试通常线上。",
    offerTimeline: "12月起滚动发放。",
    scholarship: "Top Scholarship (国际生)。Entrance Scholarship 按成绩自动考虑。",
    depositDeadline: "约 HK$10,000-20,000。"
  },
  {
    key: "polyu",
    color: "#8B0000",
    name: "The Hong Kong Polytechnic University", nameZh: "香港理工大学", website: "https://www.polyu.edu.hk/study/", country: "HK",
    applicationSystem: "PolyU 独立申请系统 (eAdmission)",
    deadlines: [
      { round: "Early Round", roundZh: "早轮", date: "2026-11-16", decisionDate: "2027-01 - 2027-02" },
      { round: "Main Round", roundZh: "主轮", date: "2027-02-04", decisionDate: "2027-02 - 2027-06" },
      { round: "Late Round", roundZh: "补录", date: "2027-05-31", notes: "Rolling 补录" },
    ],
    requirements: "A-Level: 3 AL (ABB-AAB)。IB: 32-37。IELTS: 6.0。推荐信 + PS。设计/酒店管理有额外作品集/面试。",
    interviewInfo: "酒店管理 (SHTM)、设计 (SD)、时装等专业有面试。形式多样。大多数学术专业无面试。",
    offerTimeline: "早轮 1月起。主轮 2月-6月。",
    scholarship: "Entry Scholarship (学术成绩优异)。Non-local Student Scholarship。",
    depositDeadline: "约 HK$16,000。"
  },
  {
    key: "hkbu",
    color: "#006633",
    name: "Hong Kong Baptist University", nameZh: "香港浸会大学", website: "https://admissions.hkbu.edu.hk/", country: "HK",
    applicationSystem: "HKBU 独立申请系统",
    deadlines: [
      { round: "Early Round", roundZh: "早轮", date: "2026-11-30", decisionDate: "2027-01 起" },
      { round: "Main Round", roundZh: "主轮", date: "2027-01-31", decisionDate: "2027-02 - 2027-05" },
      { round: "Late Round", roundZh: "补录", date: "2027-05-31", notes: "视名额而定" },
    ],
    requirements: "A-Level: 3 AL (BBB-AAB)。IB: 30-35。IELTS: 6.0。推荐信 + PS。传理/电影学院需作品集。",
    interviewInfo: "传理学院和视觉艺术学院有面试/作品集审查。面试线上为主。",
    offerTimeline: "早轮 1月起。主轮 2月-5月。",
    scholarship: "International Postgraduate Scholarship 等。Entry scholarship 按成绩。",
    depositDeadline: "约 HK$10,000-15,000。"
  },
  {
    key: "lingnan",
    color: "#CC0000",
    name: "Lingnan University", nameZh: "岭南大学", website: "https://www.ln.edu.hk/admissions/", country: "HK",
    applicationSystem: "Lingnan 独立申请系统",
    deadlines: [
      { round: "Early Round", roundZh: "早轮", date: "2026-12-07", decisionDate: "2027-01 - 2027-03" },
      { round: "Main Round", roundZh: "主轮", date: "2027-05-15", decisionDate: "2027-03 - 2027-07" },
      { round: "Late Round", roundZh: "补录", date: "2027-07-31", notes: "Rolling" },
    ],
    requirements: "A-Level: 3 AL (BBB-ABB)。IB: 30-33。IELTS: 6.0。推荐信 + PS。",
    interviewInfo: "少数专业有面试。形式简单，线上为主。",
    offerTimeline: "12月起滚动发放。",
    scholarship: "Full-tuition Scholarship / Half-tuition Scholarship。Top Student Scholarship。",
    depositDeadline: "约 HK$10,000。"
  },
  {
    key: "eduhk", name: "The Education University of Hong Kong", nameZh: "香港教育大学", website: "https://www.eduhk.hk/acadprog/", country: "HK",
    applicationSystem: "EdUHK 独立申请系统",
    deadlines: [
      { round: "Main Round", roundZh: "首轮", date: "2027-01-15", decisionDate: "2027-02 - 2027-06" },
      { round: "Late Round", roundZh: "补录", date: "2027-05-31", notes: "Rolling 直至录满" },
    ],
    requirements: "A-Level: 3 AL (BBC-ABB)。IB: 28-33。IELTS: 6.0。推荐信 + PS。教育类专业部分需要面试。部分专业需要普通话能力证明。",
    interviewInfo: "教育类专业通常有面试 (线上)，评估教学潜力和沟通能力。",
    offerTimeline: "2月-6月。",
    scholarship: "EdUHK Non-local Student Scholarship。教育相关专项奖学金。",
    depositDeadline: "约 HK$10,000-15,000。"
  },
];

// ======================== Helpers ========================

export const allUSSschools = usSchools;
export const allUKSchools = ukSchools;
export const allHKSchools = hkSchools;

export const schoolsByCountry: Record<string, (USSchool | UKSchool | HKSchool)[]> = {
  "US": usSchools,
  "UK": ukSchools,
  "HK": hkSchools,
};

export const countryInfo: Record<string, { name: string; nameZh: string; flag: string }> = {
  "US": { name: "United States", nameZh: "美国", flag: "🇺🇸" },
  "UK": { name: "United Kingdom", nameZh: "英国", flag: "🇬🇧" },
  "HK": { name: "Hong Kong", nameZh: "香港", flag: "🇭🇰" },
};
