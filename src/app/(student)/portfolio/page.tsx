import { Calendar, Clock, AlertCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";

/* ══════ Faria Dashboard ══════ */

const deadlines = [
  { day: "7", gray: true, title: "eAssessment - Points Quiz", meta: "HL · SL · Summative · Exam · Thursday at 10:35 AM" },
  { day: "8", title: "Use of punctuations", meta: "HL · SL · Summative · Homework · Friday at 11:05 AM" },
  { day: "10", title: "Poetry Test", meta: "HL · SL · Formative · Test · Sunday at 8:15 AM" },
  { day: "15", title: "Read a Selected Short Story by Anton Chekhov", meta: "HL · Summative · Homework · Friday at 9:00 AM" },
  { day: "18", title: "Write an Essay on Katharine Mansfield", meta: "SL · Summative · Essay · Monday at 10:00 PM" },
];

const calendarEvents = [
  { day: 10, title: "Poetry Test", time: "8:15 AM", color: "orange" },
  { day: 11, title: "End of Week 1 meeting", time: "10:30 AM", color: "blue" },
  { day: 15, title: "Read a Selected Short Story", time: "9:00 AM", color: "blue" },
];

export default function DashboardPage() {
  return (
    <div className="p-5 space-y-5">
      {/* Welcome */}
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[14px] text-[#344258] mb-1">
            {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </div>
          <h1 className="text-[30px] leading-[36px] font-extrabold tracking-[-0.7px] text-[#111827]">
            Welcome, Student!
          </h1>
        </div>
        <button className="mt-2 h-[36px] px-4 rounded-[5px] border border-[#cbd5e1] bg-white text-[14px] font-bold text-[#44546a] flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
          Customise Dashboard
        </button>
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-4 gap-4">
        <QuickCard emoji="🖥️" label="Submit Coursework" />
        <QuickCard emoji="🗂️" label="Portfolio" />
        <QuickCard emoji="🔺" label="CAS" />
        <QuickCard emoji="📚" label="Projects" />
      </div>

      {/* Quick Links */}
      <section className="bg-white rounded-[5px] border border-[#e1e6ed]">
        <h2 className="text-[21px] font-extrabold text-[#4b5b70] px-4 pt-4 pb-5">Quick Links for Students</h2>
        <div className="border-t border-[#eef2f6] px-4 pt-[18px] pb-4">
          <div className="grid grid-cols-5 gap-4">
            {[
              ["Think IB", "I"],
              ["Quizlet", "Q"],
              ["Google Meet", "M"],
              ["TED Ed", "T"],
              ["Book Creator", "B"],
            ].map(([name, letter]) => (
              <div key={name} className="h-[94px] rounded-[5px] border border-[#e4e8ef] bg-white flex flex-col items-center justify-center gap-[11px]">
                <QuickIcon name={name} letter={letter} />
                <div className="font-extrabold text-[19px]">{name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Column Grid */}
      <div className="grid grid-cols-3 gap-4">
        {/* Daily Calendar */}
        <SectionCard title="Daily Calendar" icon={<Calendar className="h-5 w-5" />}>
          <DateNav />
          <div className="px-4 space-y-2">
            <CalendarEvent time="2:10 PM" title="Research Paper Outline" color="red" />
            <CalendarEvent time="3:55 PM" title="Rehearsal" color="green" />
            <CalendarEvent time="3:00 PM" title="DNA Quiz" color="green" />
          </div>
        </SectionCard>

        {/* Project Deadlines */}
        <SectionCard title="Project Deadlines" icon={<Clock className="h-5 w-5" />}>
          <div className="px-4">
            <div className="h-[37px] rounded-[5px] border border-[#cbd5e1] flex overflow-hidden mb-3">
              {["Extended Es...", "TOK Exhibit...", "TOK Es..."].map((t, i) => (
                <div key={t} className={`flex-1 flex items-center justify-center text-[14px] font-extrabold whitespace-nowrap overflow-hidden ${
                  i === 0 ? "text-[#176de7] bg-white border-2 border-[#176de7]" : "text-[#44546a] border-l border-[#d8dee8]"
                }`}>{t}</div>
              ))}
            </div>
            <DeadlineItem day="15" date="Nov 15, 1:00 PM" title="Fourth EE Deadline" done={2} total={3} />
            <DeadlineItem day="31" date="Jan 31, 2:00 PM" title="Final EE Deadline" done={1} total={3} />
            <button className="w-full h-[36px] rounded-[6px] border border-[#cbd5e1] bg-white text-[14px] font-extrabold text-[#44546a] mt-2">View All</button>
          </div>
        </SectionCard>

        {/* Daily Timetable */}
        <SectionCard title="Daily Timetable" icon={<Clock className="h-5 w-5" />}>
          <DateNav />
          <div className="px-4 space-y-2">
            <TimetableItem emoji="🏫" sub="Homeroom" title="Homeroom" bg="#f3e5fb" num={1} />
            <TimetableItem emoji="🎭" sub="8:50 AM - 9:35 AM" title="IB DP Visual Arts (DP 2)" desc="Rm 601" bg="#f8f9fb" num={2} />
            <TimetableItem emoji="🏟️" sub="School Assembly" title="School Assembly" bg="#ece5f4" num={3} />
          </div>
        </SectionCard>
      </div>

      {/* Tasks & Deadlines */}
      <section className="bg-white rounded-[5px] border border-[#e1e6ed]">
        <div className="flex items-center justify-between px-4 pt-4 pb-3">
          <h2 className="text-[21px] font-extrabold text-[#4b5b70] flex items-center gap-2">
            <Calendar className="h-5 w-5 text-[#176de7]" />
            Upcoming Tasks
          </h2>
          <Link href="/portfolio/apply/timeline" className="text-[14px] font-bold text-[#176de7] hover:underline">
            View All →
          </Link>
        </div>
        <div className="border-t border-[#eef2f6] divide-y divide-[#edf0f5]">
          {deadlines.map((d, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3">
              {/* Date Box */}
              <div className="w-[48px] h-[53px] rounded-[4px] border border-[#9bb5dc] text-center overflow-hidden flex-shrink-0">
                <div className={`h-[21px] text-white text-[12px] leading-[21px] ${d.gray ? "bg-[#94a3b8]" : "bg-[#ff4d55]"}`}>NOV</div>
                <div className="text-[20px] leading-[31px] font-bold">{d.day}</div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[18px] font-extrabold">{d.title}</div>
                <div className="text-[14px] text-[#42526b]">{d.meta}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom spacer */}
      <div className="h-20 bg-white rounded-[5px] border border-[#e1e6ed]" />
    </div>
  );
}

/* ═══════ Sub-components ═══════ */

function QuickCard({ emoji, label }: { emoji: string; label: string }) {
  return (
    <div className="h-[73px] bg-white rounded-[5px] border border-[#e1e6ed] flex items-center justify-center gap-3 cursor-pointer hover:shadow-sm transition-shadow">
      <span className="text-[31px] leading-none">{emoji}</span>
      <span className="text-[15.5px] font-bold">{label}</span>
      <span className="w-5 h-5 rounded-[10px] border border-[#111827] flex items-center justify-center text-[17px] leading-none font-normal">+</span>
    </div>
  );
}

function QuickIcon({ name, letter }: { name: string; letter: string }) {
  if (name === "Think IB") return <div className="w-6 h-6 rounded-[10px] bg-[#ca3b83] text-white italic font-bold flex items-center justify-center text-[16px]">i</div>;
  if (name === "Quizlet") return <div className="w-6 h-6 bg-[#4c3bea] text-white flex items-center justify-center font-black rounded-[1px] text-[14px]">Q</div>;
  if (name === "Google Meet") return (
    <div className="w-6 h-[18px] relative">
      <span className="absolute left-0 top-[5px] w-[10px] h-[9px] bg-[#34a853]" />
      <span className="absolute left-[9px] top-0 w-[9px] h-[18px] bg-[#fbbc04]" />
      <span className="absolute left-[9px] top-0 w-[15px] h-[7px] bg-[#4285f4]" />
      <span className="absolute left-[5px] top-[4px] w-[9px] h-[9px] bg-white" />
    </div>
  );
  if (name === "TED Ed") return <div className="text-[11px] font-black"><span className="text-[#f51c18]">TED</span><span className="text-[#262626]">Ed</span></div>;
  return <div className="w-[23px] h-[23px] rounded-[4px] shadow-sm" style={{ background: "linear-gradient(to bottom right, #29c763 25%, #218bff 25%, #218bff 50%, #ffcf00 50%, #ffcf00 75%, #ff4d6d 75%)" }} />;
}

function SectionCard({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-[5px] border border-[#e1e6ed] overflow-hidden">
      <div className="flex items-center justify-between px-4 pt-3 pb-[14px]">
        <h3 className="text-[20px] font-extrabold text-[#4b5b70] flex items-center gap-2">
          {icon}
          {title}
        </h3>
        <button className="h-[36px] px-4 rounded-[6px] border border-[#cbd5e1] bg-white text-[14px] font-bold text-[#44546a]">View All</button>
      </div>
      {children}
    </div>
  );
}

function DateNav() {
  return (
    <div className="px-4 flex gap-2 mb-3">
      <button className="w-[36px] h-[36px] rounded-[6px] border border-[#cbd5e1] text-[#44546a] flex items-center justify-center">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <div className="flex-1 h-[36px] rounded-[6px] border border-[#cbd5e1] flex items-center justify-between px-4 text-[14px] font-semibold text-[#44546a]">
        <span>November 8, 2024</span>
        <Calendar className="h-4 w-4 text-[#243248]" />
      </div>
      <button className="w-[36px] h-[36px] rounded-[6px] border border-[#cbd5e1] text-[#44546a] flex items-center justify-center">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    </div>
  );
}

function CalendarEvent({ time, title, color }: { time: string; title: string; color: string }) {
  const colors: Record<string, { bg: string; border: string; icon: string }> = {
    red: { bg: "#fde1e3", border: "#ff2530", icon: "bg-red-500" },
    green: { bg: "#e9f1e0", border: "#58a716", icon: "bg-[#eefff5]0" },
    orange: { bg: "#fff0da", border: "#ff9d2e", icon: "bg-orange-500" },
  };
  const c = colors[color] || colors.blue;
  return (
    <div className="relative h-[62px] rounded-[5px] mb-2 pl-[10px] pt-[10px] overflow-hidden" style={{ background: c.bg, borderLeft: `3px solid ${c.border}` }}>
      <div className="text-[12px] text-[#344258] mb-2">{time}</div>
      <div className="text-[14px] font-extrabold">{title}</div>
      <div className="absolute right-[9px] top-[9px] w-[18px] h-[18px] rounded-[10px] bg-white flex items-center justify-center">
        <AlertCircle className="h-[11px] w-[11px]" style={{ color: c.border }} />
      </div>
    </div>
  );
}

function DeadlineItem({ day, date, title, done, total }: { day: string; date: string; title: string; done: number; total: number }) {
  return (
    <div className="flex gap-[11px] py-[11px] border-b border-[#edf0f5]">
      <div className="w-[49px] h-[49px] rounded-[6px] bg-[#ffe0df] flex items-center justify-center flex-shrink-0">
        <div className="w-[27px] h-[27px] rounded-[10px] bg-[#ef3f2e] text-white flex items-center justify-center">
          <Clock className="h-[16px] w-[16px]" />
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div className="font-extrabold text-[15px] mb-[7px]">{title}</div>
        <div className="flex items-center gap-3 text-[14px] text-[#44546a]">
          <span>{date}</span>
          <span className="text-[#8a98aa]">✓</span>
          <span><b className="text-[#00915a]">{done}</b> / {total} To-Dos</span>
        </div>
      </div>
    </div>
  );
}

function TimetableItem({ emoji, sub, title, desc, bg, num }: { emoji: string; sub: string; title: string; desc?: string; bg: string; num: number }) {
  return (
    <div className="relative h-[63px] rounded-[5px] mb-2 flex items-center gap-[9px] pl-[9px] pr-[28px]" style={{ background: bg, border: "1px solid rgba(189,198,211,.45)" }}>
      <div className="w-[49px] h-[49px] rounded-[5px] bg-white flex items-center justify-center text-[24px]" style={{ boxShadow: "inset 0 0 0 1px rgba(0,0,0,.03)" }}>
        {emoji}
      </div>
      <div className="min-w-0">
        <div className="text-[12px] text-[#44546a] mb-[5px]">{sub}</div>
        <div className="text-[14px] font-extrabold whitespace-nowrap overflow-hidden text-ellipsis">{title}</div>
        {desc && <div className="text-[13px] text-[#344258] mt-1">{desc}</div>}
      </div>
      <div className="absolute right-[9px] top-[10px] w-[19px] h-[19px] rounded-[10px] bg-white border border-[#c8d8ea] text-[#55708f] flex items-center justify-center text-[12px]">
        {num}
      </div>
    </div>
  );
}
