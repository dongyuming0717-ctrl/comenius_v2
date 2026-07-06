"use client";

import { useEffect, useState } from "react";
import { TrendingUp, Users, FileText, Target } from "lucide-react";

export default function AdminAnalyticsPage() {
  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-[#BD4843]">School Analytics Dashboard</h1>

      <div className="grid grid-cols-4 gap-4">
        <StatCard icon={Users} label="Active Students" value="—" trend="Connect DB" />
        <StatCard icon={FileText} label="Applications Submitted" value="—" trend="" />
        <StatCard icon={Target} label="Avg Checklist Completion" value="—" trend="" />
        <StatCard icon={TrendingUp} label="Offers Received" value="—" trend="" />
      </div>

      <div className="bg-white rounded-xl border p-6 text-center py-16">
        <p className="text-zinc-400 text-sm">Analytics powered by your school's real data.</p>
        <p className="text-zinc-300 text-[12px] mt-1">Connect your database to see live dashboards: admissions trends, counselor workload, parent engagement, year-over-year comparisons.</p>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, trend }: any) {
  return (
    <div className="bg-white rounded-xl border p-4">
      <Icon className="h-4 w-4 text-[#BD4843] mb-2" />
      <p className="text-2xl font-bold text-zinc-900">{value}</p>
      <p className="text-[11px] text-zinc-400">{label}</p>
      {trend && <p className="text-[10px] text-zinc-300 mt-1">{trend}</p>}
    </div>
  );
}
