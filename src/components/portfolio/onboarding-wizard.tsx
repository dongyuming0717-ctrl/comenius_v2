"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Target, BookOpen, Award } from "lucide-react";

const STEPS = [
  {
    key: "profile",
    title: "Set Up Your Profile",
    description: "Tell us who you are and what you're aiming for. This takes about 3 minutes.",
    icon: Target,
    href: "/portfolio/profile",
    action: "Complete Profile →",
  },
  {
    key: "academic",
    title: "Add Your First Grades",
    description: "Start with one semester of grades. We'll track your progress from here.",
    icon: BookOpen,
    href: "/portfolio/academic",
    action: "Add Grades →",
  },
  {
    key: "activity",
    title: "Log Your First Activity",
    description: "Add one extracurricular activity. Common App needs up to 10 — start here.",
    icon: Award,
    href: "/portfolio/activities",
    action: "Add Activity →",
  },
];

export function OnboardingWizard({ onDismiss }: { onDismiss?: () => void }) {
  const [step, setStep] = useState(0);

  return (
    <div className="bg-gradient-to-br from-[#FDF3F2] to-white rounded-2xl border-2 border-[#BD4843]/20 p-8 text-center">
      <div className="flex justify-center gap-2 mb-6">
        {STEPS.map((s, i) => (
          <div key={s.key} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${i < step ? "bg-green-500 text-white" : i === step ? "bg-[#BD4843] text-white ring-4 ring-[#BD4843]/20" : "bg-zinc-100 text-zinc-400"}`}>
            {i < step ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
          </div>
        ))}
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-bold text-zinc-900 mb-2">{STEPS[step].title}</h2>
        <p className="text-sm text-zinc-500">{STEPS[step].description}</p>
      </div>

      <div className="flex items-center justify-center gap-3">
        {step > 0 && (
          <button onClick={() => setStep(s => s - 1)} className="px-4 py-2 text-[13px] text-zinc-500 hover:text-zinc-700 transition-colors">
            Back
          </button>
        )}
        {step < STEPS.length - 1 ? (
          <button onClick={() => setStep(s => s + 1)} className="flex items-center gap-1.5 px-5 py-2.5 bg-[#BD4843] text-white rounded-xl text-[13px] font-medium hover:bg-[#A33D38] transition-colors">
            {STEPS[step].action}
          </button>
        ) : (
          <Link href={STEPS[step].href} className="flex items-center gap-1.5 px-5 py-2.5 bg-[#BD4843] text-white rounded-xl text-[13px] font-medium hover:bg-[#A33D38] transition-colors no-underline">
            {STEPS[step].action} <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      {onDismiss && (
        <button onClick={onDismiss} className="mt-4 text-[11px] text-zinc-400 hover:text-zinc-500">
          Skip for now
        </button>
      )}
    </div>
  );
}

/** Check if onboarding should show: no profile, no academics, < 2 activities */
export function shouldShowOnboarding(data: any, completeness: any[]): boolean {
  if (!data) return true;
  const totalItems = data.academicCount + data.activityCount + data.awardCount + data.talentCount + data.reflectionCount;
  return totalItems <= 3;
}
