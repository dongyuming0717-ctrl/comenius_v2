"use client";

import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Legend } from "recharts";

type Dimension = { name: string; student: number; target: number; fullMark: number };

export function BenchmarkRadar({ data }: { data: Dimension[] }) {
  return (
    <div className="bg-white rounded-xl border p-4">
      <h3 className="text-[11px] font-medium text-zinc-500 mb-2">Your Profile vs Target Schools</h3>
      <ResponsiveContainer width="100%" height={220}>
        <RadarChart data={data}>
          <PolarGrid stroke="#e5e7eb" />
          <PolarAngleAxis dataKey="name" tick={{ fontSize: 10, fill: "#909898" }} />
          <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
          <Radar name="You" dataKey="student" stroke="#BD4843" fill="#BD4843" fillOpacity={0.2} />
          <Radar name="Target Average" dataKey="target" stroke="#909898" fill="#909898" fillOpacity={0.1} />
          <Legend wrapperStyle={{ fontSize: 10 }} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Calculate benchmark dimensions from student data */
export function calculateBenchmark(academicCount: number, activityCount: number, awardCount: number, testCount: number, talentCount: number): Dimension[] {
  // Normalize to 0-100 scale with rough estimates
  const academic = Math.min(100, academicCount * 10);
  const activities = Math.min(100, activityCount * 10);
  const awards = Math.min(100, awardCount * 20);
  const tests = Math.min(100, testCount * 50);
  const talents = Math.min(100, talentCount * 25);
  return [
    { name: "Academic", student: academic, target: 80, fullMark: 100 },
    { name: "Activities", student: activities, target: 100, fullMark: 100 },
    { name: "Awards", student: awards, target: 100, fullMark: 100 },
    { name: "Tests", student: tests, target: 80, fullMark: 100 },
    { name: "Talents", student: talents, target: 60, fullMark: 100 },
  ];
}
