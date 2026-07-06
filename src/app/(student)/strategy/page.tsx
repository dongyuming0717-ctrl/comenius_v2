"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Star, Printer, ChevronRight, FileText } from "lucide-react";

const steps = [
  { num: 1, title: "Collect your experiences", desc: "Log your activities, awards, and academic records", active: true, href: "/portfolio/activities" },
  { num: 2, title: "Identify Strategy Factors", desc: "Review your strengths and growth areas", active: false, href: "/portfolio/reflections" },
  { num: 3, title: "Improve your Strategy", desc: "Get personalised recommendations", active: false, href: "#" },
];

const experiences = [
  { title: "Volunteered at a food bank", category: "Community service", tags: ["Community service", "Leadership"], color: "bg-blue-50 text-blue-700 border-blue-200" },
  { title: "Competitive swim team — 2 years", category: "Extra-curricular activities & work experience", tags: ["Teamwork", "Discipline"], color: "bg-green-50 text-green-700 border-green-200" },
  { title: "School marching band member", category: "Extra-curricular activities & work experience", tags: ["Teamwork", "Creativity"], color: "bg-green-50 text-green-700 border-green-200" },
  { title: "A-Level Economics tutoring", category: "Academic enrichment", tags: ["Academic", "Teaching"], color: "bg-purple-50 text-purple-700 border-purple-200" },
];

const countries = [
  { flag: "🇭🇰", name: "Hong Kong" },
  { flag: "🇬🇧", name: "United Kingdom" },
  { flag: "🇺🇸", name: "United States" },
  { flag: "🇳🇱", name: "Netherlands" },
  { flag: "🇨🇦", name: "Canada" },
  { flag: "🇦🇺", name: "Australia" },
];

export default function StrategyPage() {
  const searchParams = useSearchParams();
  const persona = searchParams.get("persona") || "cathy";
  const [activeCountries, setActiveCountries] = useState<Set<string>>(
    new Set(["Hong Kong", "United Kingdom", "United States"])
  );

  const toggleCountry = (name: string) => {
    setActiveCountries((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name); else next.add(name);
      return next;
    });
  };

  return (
    <div className="p-6 max-w-5xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Wix Madefor Display', sans-serif", letterSpacing: "-0.02em" }}>
            Strategy Report
          </h1>
          <p className="text-sm text-[#909898] mt-1">Your personalised university application strategy</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#e5e7eb] rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors">
          <Printer className="h-4 w-4" />
          Print Report
        </button>
      </div>

      {/* Target Countries */}
      <div className="bg-white rounded-xl border border-[#e5e7eb] p-5">
        <h2 className="text-sm font-semibold text-gray-900 mb-3">Target Countries</h2>
        <div className="flex flex-wrap gap-2">
          {countries.map((c) => {
            const active = activeCountries.has(c.name);
            return (
              <button
                key={c.name}
                onClick={() => toggleCountry(c.name)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm transition-all ${
                  active
                    ? "bg-[#FDF3F2] border border-[#BD4843] text-[#BD4843] font-medium"
                    : "bg-white border border-[#e5e7eb] text-gray-600 hover:border-gray-300"
                }`}
              >
                <span>{c.flag}</span>
                {c.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Strategy Steps */}
      <div className="bg-white rounded-xl border border-[#e5e7eb] p-5">
        <h2 className="text-sm font-semibold text-gray-900 mb-4">Build your strategy</h2>
        <div className="grid grid-cols-3 gap-4">
          {steps.map((step, i) => (
            <div key={step.num} className="relative">
              <Link
                href={`${step.href}?persona=${persona}`}
                className={`block rounded-xl border-2 p-4 no-underline transition-all ${
                  step.active
                    ? "border-[#BD4843] bg-[#FDF3F2] hover:shadow-md"
                    : "border-gray-200 bg-gray-50"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mb-3 ${
                    step.active ? "bg-[#BD4843] text-white" : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {step.num}
                </div>
                <p className={`text-sm font-semibold ${step.active ? "text-[#BD4843]" : "text-gray-600"}`}>
                  Step {step.num}: {step.title}
                </p>
                <p className="text-[12px] text-[#909898] mt-1">{step.desc}</p>
              </Link>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                  <ChevronRight className="h-5 w-5 text-gray-300" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Essays & Extracurricular */}
      <div className="bg-white rounded-xl border border-[#e5e7eb] p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Essays & Extracurricular Activities</h2>
            <p className="text-[12px] text-[#909898] mt-0.5">
              Use these experiences to write your essays & personal statements
            </p>
          </div>
          <Link
            href={`/portfolio/activities?persona=${persona}`}
            className="text-[12px] text-[#BD4843] hover:underline"
          >
            Add more
          </Link>
        </div>
        <p className="text-[12px] text-[#909898] mb-4">
          Try to bring out different aspects of each experience to show the different sides of who you are.
        </p>
        <div className="space-y-2.5">
          {experiences.map((exp) => (
            <div
              key={exp.title}
              className="flex items-start gap-4 p-3.5 border border-[#e5e7eb] rounded-xl hover:border-[#BD4843] hover:bg-[#FDF3F2] transition-colors cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center shrink-0 group-hover:bg-[#F3E1E0]">
                <FileText className="h-4 w-4 text-gray-500 group-hover:text-[#BD4843]" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[13px] font-semibold text-gray-900">{exp.title}</h3>
                <p className="text-[12px] text-[#909898] mt-0.5">{exp.category}</p>
              </div>
              <div className="flex gap-1.5 shrink-0 flex-wrap justify-end">
                {exp.tags.map((tag) => (
                  <span key={tag} className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-medium border ${exp.color}`}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-2 mt-4 text-[13px] text-[#909898]">
          <span>1–4</span>
          <span>|</span>
          <Link href={`/portfolio/activities?persona=${persona}`} className="text-[#BD4843] hover:underline">
            See all experiences
          </Link>
        </div>
      </div>

      {/* Strategy Score Card */}
      <div className="bg-white rounded-xl border border-[#e5e7eb] p-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#FDF3F2] flex items-center justify-center">
            <Star className="h-7 w-7 text-[#BD4843]" />
          </div>
          <div className="flex-1">
            <h2 className="text-sm font-semibold text-gray-900">Your Strategy Score</h2>
            <p className="text-[12px] text-[#909898] mt-1">
              Based on your activities, academics, and target countries. Complete more steps to improve.
            </p>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div className="bg-[#BD4843] h-2 rounded-full" style={{ width: "65%" }} />
              </div>
              <span className="text-sm font-bold text-[#BD4843]">65%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
