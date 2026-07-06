"use client";

import Link from "next/link";
import {
  LayoutDashboard, TrendingUp, Users, Globe, BookOpen, Trophy,
  FileText, Sparkles, Shield, ArrowRight, GraduationCap, Calendar, Star, Target
} from "lucide-react";

// ─── Brand tokens ───
const B = {
  primary: "#BD4843",
  primaryHover: "#A33D38",
  bg: "#F4F3F3",
  warm: "#F8F4F0",
  dark: "#1a1a1a",
  muted: "#909898",
  white: "#FFFFFF",
  accent: "#166534",
};

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ fontFamily: "'Work Sans', system-ui, sans-serif" }}>
      <SiteHeader />
      <main>
        <HeroSection />
        <WhySection />
        <FeatureCardsSection />
        <StatsSection />
        <ProductPreviewSection />
        <TestimonialsSection />
        <DemoSection />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Header
   ═══════════════════════════════════════════════ */
function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-zinc-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <GraduationCap className="h-6 w-6" style={{ color: B.primary }} />
          <span className="text-lg font-bold tracking-tight" style={{ color: B.primary }}>Comenius</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/dashboard?persona=cathy" className="text-sm font-medium text-zinc-600 hover:text-[#BD4843] transition-colors no-underline">Students</Link>
          <Link href="/teacher/dashboard" className="text-sm font-medium text-zinc-600 hover:text-[#BD4843] transition-colors no-underline">Counselors</Link>
          <Link href="/parent" className="text-sm font-medium text-zinc-600 hover:text-[#BD4843] transition-colors no-underline">Parents</Link>
          <Link href="/portfolio/apply/competitions" className="text-sm font-medium text-zinc-600 hover:text-[#BD4843] transition-colors no-underline">Knowledge Hub</Link>
          <Link href="/login" className="text-sm font-medium text-zinc-400 hover:text-zinc-600 transition-colors no-underline">Log in</Link>
          <a href="/login" className="inline-flex items-center gap-2 h-10 px-5 rounded-full text-sm font-semibold text-white no-underline hover:opacity-90 transition-opacity" style={{ backgroundColor: B.primary }}>
            Book a Demo
          </a>
        </nav>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════════
   Hero
   ═══════════════════════════════════════════════ */
function HeroSection() {
  return (
    <section className="relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${B.warm} 0%, ${B.white} 50%, #FDF3F2 100%)` }}>
      <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <div className="max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-6" style={{ backgroundColor: "#FDF3F2", color: B.primary }}>
            AI-Powered College Counseling Platform
          </span>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-4" style={{ fontFamily: "'Wix Madefor Display', sans-serif", color: B.dark }}>
            一生一册<br />
            <span style={{ color: B.primary }}>One Life, One Book</span>
          </h1>
          <p className="text-lg text-zinc-500 mb-2 leading-relaxed">
            每个学生的成长，都有迹可循
          </p>
          <p className="text-base text-zinc-400 mb-8 leading-relaxed max-w-lg">
            从 G9 到 G12，从第一次模考到大学录取——连接学生、教师与升学顾问的成长档案系统。
          </p>
          <div className="flex items-center gap-4 flex-wrap">
            <Link href="#demo" className="inline-flex items-center gap-2 h-12 px-6 rounded-full text-sm font-semibold text-white no-underline hover:opacity-90 transition-opacity" style={{ backgroundColor: B.primary }}>
              预约演示 <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/portfolio?persona=cathy" className="inline-flex items-center gap-2 h-12 px-6 rounded-full text-sm font-semibold no-underline border-2 transition-colors" style={{ borderColor: B.primary, color: B.primary }}>
              体验学生端 →
            </Link>
          </div>
        </div>
      </div>
      {/* Decorative gradient blob */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10" style={{ background: `radial-gradient(circle, ${B.primary}, transparent)` }} />
      <div className="absolute -bottom-20 right-20 w-64 h-64 rounded-full opacity-5" style={{ background: `radial-gradient(circle, ${B.primary}, transparent)` }} />
    </section>
  );
}

/* ═══════════════════════════════════════════════
   Why Section
   ═══════════════════════════════════════════════ */
function WhySection() {
  const points = [
    { icon: LayoutDashboard, title: "告别碎片化信息", desc: "成绩单、活动记录、获奖证书——全部汇聚在一个系统，升学辅导不再翻箱倒柜。" },
    { icon: TrendingUp, title: "从数据到洞察", desc: "不只是记录。学术趋势、活动画像、申请进度——自动生成可视化报告，约谈时有数据可依。" },
    { icon: Globe, title: "覆盖全升学周期", desc: "G9 规划到 G12 冲刺，IGCSE/A-Level/AP/IB 全体系，英美港新多国申请一站式管理。" },
  ];

  return (
    <section className="py-20" style={{ backgroundColor: B.white }}>
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12" style={{ fontFamily: "'Wix Madefor Display', sans-serif", color: B.dark }}>
          Why 一生一册
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {points.map((p) => (
            <div key={p.title} className="text-center p-6 rounded-2xl hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: "#FDF3F2" }}>
                <p.icon className="h-6 w-6" style={{ color: B.primary }} />
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: B.dark }}>{p.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   Feature Cards
   ═══════════════════════════════════════════════ */
function FeatureCardsSection() {
  const features = [
    { icon: BookOpen, title: "学术档案", desc: "IGCSE → AS → A2 全阶段成绩追踪，Predicted vs Actual 对照，GPA 自动计算" },
    { icon: Trophy, title: "竞赛 & 活动", desc: "200+ 国际竞赛数据库，Common App Activities 一键格式优化，拖拽排序" },
    { icon: FileText, title: "PS 素材收集", desc: "所有经历按专业方向聚类，UCAS 4000 字符实时对比，结构化大纲导出" },
    { icon: Calendar, title: "申请时间线", desc: "自动聚合学校 Deadline、竞赛日期、约谈时间，30 天倒计时预警" },
    { icon: Users, title: "约谈记录", desc: "6 步结构化约谈流程，Action Items 追踪，家长端可选查看" },
    { icon: Sparkles, title: "AI 智能辅助", desc: "Activity 描述质量评分、成绩趋势洞察、学校匹配度分析、Reflection 追问" },
  ];

  return (
    <section className="py-20" style={{ backgroundColor: B.bg }}>
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4" style={{ fontFamily: "'Wix Madefor Display', sans-serif", color: B.dark }}>
          不只记录，更是升学引擎
        </h2>
        <p className="text-center text-zinc-400 mb-12 text-sm">
          六大核心模块，覆盖升学全流程
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          {features.map((f) => (
            <div key={f.title} className="bg-white rounded-xl p-5 border border-zinc-100 hover:border-[#BD4843]/30 hover:shadow-sm transition-all">
              <div className="flex items-center gap-3 mb-3">
                <f.icon className="h-5 w-5 shrink-0" style={{ color: B.primary }} />
                <h3 className="text-sm font-semibold" style={{ color: B.dark }}>{f.title}</h3>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   Stats
   ═══════════════════════════════════════════════ */
function StatsSection() {
  const stats = [
    { value: "17", label: "CIE 科目覆盖", icon: BookOpen },
    { value: "500+", label: "IGCSE 真题题库", icon: FileText },
    { value: "200+", label: "国际竞赛收录", icon: Trophy },
    { value: "10+", label: "支持申请国家", icon: Globe },
  ];

  return (
    <section className="py-16" style={{ backgroundColor: B.primary }}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <s.icon className="h-5 w-5 mx-auto mb-2 text-white/60" />
              <p className="text-3xl font-bold text-white mb-1">{s.value}</p>
              <p className="text-sm text-white/60">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   Product Preview
   ═══════════════════════════════════════════════ */
function ProductPreviewSection() {
  return (
    <section className="py-20" style={{ backgroundColor: B.white }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: "'Wix Madefor Display', sans-serif", color: B.dark }}>
              给学生的，不只是工具
            </h2>
            <ul className="space-y-4">
              {[
                { icon: Star, text: "My Story — 把你的成长编织成叙事，从 G9 到 G12" },
                { icon: Target, text: "Checklist 动态目标 — G9 和 G12 的目标不同，系统自动调整" },
                { icon: Shield, text: "数据安全 — 你的档案只有你和授权的人能看到" },
                { icon: GraduationCap, text: "对标分析 — 你的画像 vs 梦校录取画像，差距一目了然" },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <item.icon className="h-5 w-5 mt-0.5 shrink-0" style={{ color: B.primary }} />
                  <span className="text-sm text-zinc-600">{item.text}</span>
                </li>
              ))}
            </ul>
            <Link href="/portfolio?persona=cathy" className="inline-flex items-center gap-2 mt-8 h-11 px-5 rounded-full text-sm font-semibold text-white no-underline" style={{ backgroundColor: B.primary }}>
              进入学生端 →
            </Link>
          </div>
          <div className="rounded-2xl p-8 text-center" style={{ backgroundColor: B.warm }}>
            <div className="space-y-3">
              <div className="h-2 w-3/4 mx-auto rounded-full" style={{ backgroundColor: "#ddd" }} />
              <div className="h-2 w-1/2 mx-auto rounded-full" style={{ backgroundColor: "#ddd" }} />
              <div className="h-2 w-2/3 mx-auto rounded-full" style={{ backgroundColor: "#ddd" }} />
            </div>
            <p className="text-xs text-zinc-300 mt-6">📱 Product screenshot placeholder</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   Testimonials
   ═══════════════════════════════════════════════ */
function TestimonialsSection() {
  const testimonials = [
    { quote: "以前约谈学生，我要提前翻好几个文件夹找成绩单和活动记录。现在打开一生一册，三分钟就能回顾一个学生的全貌。", name: "Ms. Chen", role: "College Counselor", school: "International School", highlight: "约谈效率提升 3 倍" },
    { quote: "用了 Apply Plan 后，我才发现原来还有这么多竞赛可以参加、这么多轮 deadline 可以利用。最后 ED 录取的时候，我的 counselor 和我一起发朋友圈庆祝。", name: "Cathy", role: "2025 届毕业生", school: "ED 录取 Cornell University", highlight: "从迷茫到梦校录取" },
  ];

  return (
    <section className="py-20" style={{ backgroundColor: B.bg }}>
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12" style={{ fontFamily: "'Wix Madefor Display', sans-serif", color: B.dark }}>
          他们说
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-6 border border-zinc-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}
              </div>
              <blockquote className="text-sm text-zinc-600 leading-relaxed mb-4 italic">
                "{t.quote}"
              </blockquote>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold" style={{ color: B.dark }}>{t.name}</p>
                  <p className="text-xs text-zinc-400">{t.role} · {t.school}</p>
                </div>
                <span className="text-xs px-2 py-1 rounded-full font-medium" style={{ backgroundColor: "#FDF3F2", color: B.primary }}>{t.highlight}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   Demo CTA
   ═══════════════════════════════════════════════ */
function DemoSection() {
  return (
    <section id="demo" className="py-20" style={{ background: `linear-gradient(135deg, ${B.dark} 0%, #2d2d2d 100%)` }}>
      <div className="max-w-2xl mx-auto px-6 text-center">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-6" style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}>
          Book a 30-min Demo
        </span>
        <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "'Wix Madefor Display', sans-serif" }}>
          See 一生一册 in action
        </h2>
        <p className="text-white/50 mb-8 text-sm leading-relaxed">
          我们将根据你学校的课程体系和升学方向，展示最相关的功能模块。
          了解如何用 AI 辅助升学指导、如何让家长实时看到孩子进展。
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link href="/login" className="inline-flex items-center gap-2 h-12 px-8 rounded-full text-sm font-semibold no-underline" style={{ backgroundColor: B.primary, color: "white" }}>
            预约演示 <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/portfolio?persona=cathy" className="inline-flex items-center gap-2 h-12 px-8 rounded-full text-sm font-semibold no-underline border transition-colors" style={{ borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.7)" }}>
            先自己体验 →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   Footer
   ═══════════════════════════════════════════════ */
function SiteFooter() {
  const columns = [
    { heading: "Platform", links: [{ label: "Student Dashboard", href: "/dashboard?persona=cathy" }, { label: "Teacher Dashboard", href: "/teacher/dashboard" }, { label: "Portfolio", href: "/portfolio" }, { label: "Apply Plan", href: "/portfolio/apply" }] },
    { heading: "Resources", links: [{ label: "Competition Database", href: "/portfolio/apply/competitions" }, { label: "School Deadlines", href: "/portfolio/apply/schools" }, { label: "Application Systems", href: "/portfolio/apply/systems" }, { label: "PS Samples", href: "/portfolio/ps-samples" }] },
    { heading: "About", links: [{ label: "About Comenius", href: "#" }, { label: "Contact", href: "#" }, { label: "Privacy Policy", href: "#" }, { label: "Terms of Service", href: "#" }] },
  ];

  return (
    <footer className="py-12 border-t border-zinc-100" style={{ backgroundColor: B.white }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap justify-between gap-8 mb-8">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5" style={{ color: B.primary }} />
            <span className="text-sm font-semibold" style={{ color: B.primary }}>Comenius Academy</span>
          </div>
          <div className="flex gap-16 flex-wrap">
            {columns.map((col) => (
              <div key={col.heading}>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">{col.heading}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-sm text-zinc-500 hover:text-[#BD4843] transition-colors no-underline">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-zinc-100 pt-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-zinc-400">© 2026 Comenius Academy. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="text-xs text-zinc-400 hover:text-zinc-600 no-underline">Privacy Policy</Link>
            <Link href="#" className="text-xs text-zinc-400 hover:text-zinc-600 no-underline">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
