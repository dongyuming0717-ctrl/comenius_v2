"use client";

import { useState } from "react";

const LOCALE_KEY = "comenius-locale";
const translations: Record<string, Record<string, string>> = {
  en: { dashboard: "Dashboard", activities: "Activities", "common app": "Common App", deadline: "Deadline" },
  zh: { dashboard: "仪表盘", activities: "活动", "common app": "美国通用申请", deadline: "截止日期" },
};

export function useLocale() {
  const [locale, setLocale] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem(LOCALE_KEY) || "en";
    return "en";
  });
  const toggle = () => {
    const next = locale === "en" ? "zh" : "en";
    setLocale(next);
    localStorage.setItem(LOCALE_KEY, next);
  };
  return { locale, toggle, t: (key: string) => translations[locale]?.[key] || key };
}

export function LanguageSwitcher() {
  const { locale, toggle } = useLocale();
  return (
    <button onClick={toggle} className="text-[11px] px-2 py-1 rounded border border-zinc-200 hover:border-[#BD4843] text-zinc-500 transition-colors">
      {locale === "en" ? "中文" : "EN"}
    </button>
  );
}
