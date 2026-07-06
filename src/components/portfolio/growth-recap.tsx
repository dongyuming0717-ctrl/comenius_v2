"use client";

import { TrendingUp, Target, Award, ArrowUp } from "lucide-react";

type RecapProps = {
  initialCounts: { activities: number; awards: number; reflections: number; academics: number };
  currentCounts: { activities: number; awards: number; reflections: number; academics: number };
  monthsAgo?: number;
};

export function GrowthRecap({ initialCounts, currentCounts, monthsAgo = 6 }: RecapProps) {
  const diff = {
    activities: currentCounts.activities - initialCounts.activities,
    awards: currentCounts.awards - initialCounts.awards,
    reflections: currentCounts.reflections - initialCounts.reflections,
    academics: currentCounts.academics - initialCounts.academics,
  };

  const items = [
    { icon: Award, label: "Activities", diff: diff.activities, color: "text-blue-500" },
    { icon: Target, label: "Awards", diff: diff.awards, color: "text-amber-500" },
    { icon: TrendingUp, label: "Reflections", diff: diff.reflections, color: "text-purple-500" },
  ].filter(i => i.diff !== 0);

  if (items.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-[#FDF3F2] to-white rounded-xl border border-[#BD4843]/10 p-4">
      <h3 className="text-[12px] font-semibold text-zinc-700 mb-2 flex items-center gap-1"><ArrowUp className="h-3.5 w-3.5 text-green-500" /> Growth Recap — Last {monthsAgo} Months</h3>
      <div className="flex gap-4">
        {items.map(item => (
          <div key={item.label} className="flex items-center gap-1.5">
            <item.icon className={`h-3.5 w-3.5 ${item.color}`} />
            <span className="text-[11px] text-zinc-500">{item.label}:</span>
            <span className={`text-[11px] font-bold ${item.diff > 0 ? "text-green-600" : "text-zinc-300"}`}>{item.diff > 0 ? `+${item.diff}` : item.diff}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
