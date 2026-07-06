"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Users, TrendingUp, FileText, Calendar, GraduationCap, Target, MessageSquare, BarChart3, Download, AlertTriangle, CheckCircle2, Clock } from "lucide-react";

export default function SchoolManagerDashboard() {
  return (
    <div className="min-h-screen bg-[#F4F3F3] flex">
      {/* Sidebar */}
      <aside className="w-56 bg-[#1a1a1a] text-white shrink-0 hidden md:flex flex-col">
        <div className="px-5 py-4 border-b border-white/10">
          <h1 className="text-sm font-bold">Comenius Admin</h1>
          <p className="text-[10px] text-white/40">School Manager</p>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          <NavItem icon={BarChart3} label="Dashboard" active />
          <NavItem icon={Users} label="Students" />
          <NavItem icon={GraduationCap} label="Teachers" />
          <NavItem icon={FileText} label="Reports" />
          <NavItem icon={Calendar} label="Academic Calendar" />
          <NavItem icon={MessageSquare} label="Communications" />
        </nav>
        <div className="px-5 py-3 border-t border-white/10">
          <Link href="/" className="text-[11px] text-white/40 hover:text-white">← Back to Site</Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 space-y-6 overflow-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-zinc-900">School Manager Dashboard</h1>
            <p className="text-sm text-zinc-400">Overview of your school's college counseling program</p>
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2 bg-white border rounded-lg text-[12px] text-zinc-600 hover:border-[#BD4843]">
            <Download className="h-3.5 w-3.5" /> Export Report
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <KPICard icon={Users} label="Total Students" value="—" sub="Connect DB" color="text-blue-500" />
          <KPICard icon={GraduationCap} label="Active Counselors" value="—" sub="Connect DB" color="text-[#BD4843]" />
          <KPICard icon={Target} label="Avg Completion" value="—" sub="Connect DB" color="text-green-500" />
          <KPICard icon={TrendingUp} label="Offers Received" value="—" sub="Connect DB" color="text-amber-500" />
        </div>

        {/* Risk Summary & Recent Activity */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border p-5">
            <h2 className="text-[12px] font-semibold text-zinc-700 mb-3 flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-red-500" /> Students At Risk</h2>
            <div className="space-y-3">
              <RiskRow level="red" label="Critical" desc="PS not started + deadline &lt; 30 days" count="—" />
              <RiskRow level="yellow" label="Needs Attention" desc="Activities &lt; grade target" count="—" />
              <RiskRow level="green" label="On Track" desc="All milestones met" count="—" />
            </div>
          </div>

          <div className="bg-white rounded-xl border p-5">
            <h2 className="text-[12px] font-semibold text-zinc-700 mb-3 flex items-center gap-2"><Clock className="h-4 w-4 text-[#BD4843]" /> Counselor Workload</h2>
            <p className="text-[12px] text-zinc-400 mb-3">Students per counselor ratio</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px]"><span className="text-zinc-500">Students assigned</span><span className="font-medium">Connect DB</span></div>
              <div className="h-2 bg-zinc-100 rounded-full"><div className="h-full bg-[#BD4843] rounded-full" style={{ width: "0%" }} /></div>
            </div>
          </div>
        </div>

        {/* Year-over-Year Comparison */}
        <div className="bg-white rounded-xl border p-5">
          <h2 className="text-[12px] font-semibold text-zinc-700 mb-3 flex items-center gap-2"><BarChart3 className="h-4 w-4 text-[#BD4843]" /> Admissions Year-over-Year</h2>
          <div className="grid grid-cols-4 gap-4 text-center">
            {["2024", "2025", "2026", "2027"].map(year => (
              <div key={year} className="p-3 rounded-lg bg-zinc-50">
                <p className="text-[11px] text-zinc-400">{year}</p>
                <p className="text-lg font-bold text-zinc-300">—</p>
                <p className="text-[10px] text-zinc-300">applications</p>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-zinc-300 mt-3 text-center">Connect your database to see real admissions data</p>
        </div>

        {/* Quick Links */}
        <div className="grid md:grid-cols-3 gap-3">
          <QuickLinkCard icon={Users} label="Student Directory" desc="View and manage all students" href="#" />
          <QuickLinkCard icon={FileText} label="Usage Report" desc="System usage this semester" href="#" />
          <QuickLinkCard icon={MessageSquare} label="Parent Communications" desc="Send notifications to parents" href="#" />
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon: Icon, label, active }: any) {
  return (
    <button className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg text-[12px] transition-colors ${active ? "bg-white/10 text-white" : "text-white/50 hover:text-white hover:bg-white/5"}`}>
      <Icon className="h-4 w-4" /> {label}
    </button>
  );
}

function KPICard({ icon: Icon, label, value, sub, color }: any) {
  return (
    <div className="bg-white rounded-xl border p-4">
      <Icon className={`h-4 w-4 mb-2 ${color}`} />
      <p className="text-2xl font-bold text-zinc-900">{value}</p>
      <p className="text-[11px] text-zinc-400">{label}</p>
      <p className="text-[10px] text-zinc-300">{sub}</p>
    </div>
  );
}

function RiskRow({ level, label, desc, count }: any) {
  const colors: Record<string, string> = { red: "bg-red-500", yellow: "bg-amber-400", green: "bg-green-500" };
  return (
    <div className="flex items-center gap-3">
      <span className={`w-2.5 h-2.5 rounded-full ${colors[level]}`} />
      <div className="flex-1">
        <p className="text-[12px] font-medium text-zinc-700">{label}</p>
        <p className="text-[10px] text-zinc-400">{desc}</p>
      </div>
      <span className="text-[12px] font-bold text-zinc-400">{count}</span>
    </div>
  );
}

function QuickLinkCard({ icon: Icon, label, desc, href }: any) {
  return (
    <Link href={href} className="bg-white rounded-xl border p-4 hover:border-[#BD4843]/30 hover:shadow-sm transition-all no-underline flex items-start gap-3">
      <Icon className="h-5 w-5 text-[#BD4843] shrink-0 mt-0.5" />
      <div>
        <p className="text-[13px] font-semibold text-zinc-700">{label}</p>
        <p className="text-[11px] text-zinc-400">{desc}</p>
      </div>
    </Link>
  );
}
