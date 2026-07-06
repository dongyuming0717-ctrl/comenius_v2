"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  LayoutDashboard,
  TrendingUp,
  Activity,
  Trophy,
  Sparkles,
  BookHeart,
  FileText,
  User,
  CalendarClock,
  MessageSquare,
  FileDown,
  GraduationCap,
  Building2,
  Timer,
  Target,
  ChevronDown,
} from "lucide-react";

type Persona = "cindy" | "cathy" | undefined;

interface NavGroup {
  label: string;
  icon: React.ElementType;
  children: {
    href: string;
    label: string;
    icon: React.ElementType;
  }[];
}

const profileGroup: NavGroup = {
  label: "Profile & Story",
  icon: User,
  children: [
    { href: "/portfolio", label: "Dashboard", icon: LayoutDashboard },
    { href: "/portfolio/profile", label: "Profile", icon: User },
    { href: "/portfolio/story", label: "My Story", icon: BookHeart },
  ],
};

const recordGroup: NavGroup = {
  label: "My Record",
  icon: TrendingUp,
  children: [
    { href: "/portfolio/academic", label: "Academic Records", icon: FileText },
    { href: "/portfolio/activities", label: "Activities", icon: Activity },
    { href: "/portfolio/awards", label: "Awards", icon: Trophy },
    { href: "/portfolio/talents", label: "Talents", icon: Sparkles },
    { href: "/portfolio/reflections", label: "Reflections", icon: BookHeart },
    { href: "/portfolio/tests", label: "Standardized Tests", icon: TrendingUp },
  ],
};

const journeyGroup: NavGroup = {
  label: "My Journey",
  icon: CalendarClock,
  children: [
    { href: "/portfolio/apply", label: "Apply Plan", icon: Target },
    { href: "/portfolio/apply/schools", label: "Schools", icon: Building2 },
    { href: "/portfolio/apply/competitions", label: "Competitions", icon: Trophy },
    { href: "/portfolio/apply/timeline", label: "Timeline", icon: Timer },
    { href: "/portfolio/ps-materials", label: "PS Materials", icon: BookHeart },
    { href: "/portfolio/counseling", label: "Counseling", icon: MessageSquare },
  ],
};

const toolsGroup: NavGroup = {
  label: "Tools",
  icon: FileText,
  children: [
    { href: "/portfolio/apply/systems", label: "Systems", icon: FileText },
    { href: "/portfolio/export", label: "Export", icon: FileDown },
  ],
};

function appendPersona(href: string, persona: Persona): string {
  if (!persona) return href;
  const sep = href.includes("?") ? "&" : "?";
  return `${href}${sep}persona=${persona}`;
}

export default function BridgeUSidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const persona = (searchParams.get("persona") || undefined) as Persona;
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(
    new Set(["Profile & Story", "My Record"])
  );

  const toggleGroup = (label: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  };

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    if (href === "/portfolio" && pathname === "/portfolio") return true;
    return pathname.startsWith(href) && href !== "/portfolio";
  };

  const isGroupActive = (group: NavGroup) =>
    group.children.some((c) => isActive(c.href));

  const personaLabel =
    persona === "cathy"
      ? "Cathy · Admissions"
      : persona === "cindy"
        ? "Cindy · Economics"
        : "Cathy · Admissions";

  const initials =
    persona === "cathy" ? "CY" : persona === "cindy" ? "CN" : "CY";

  const groups = [profileGroup, recordGroup, journeyGroup, toolsGroup];

  return (
    <aside className="w-60 bg-[#BD4843] flex flex-col h-screen sticky top-0 shrink-0">
      {/* Logo */}
      <div className="px-5 py-4">
        <Link
          href={appendPersona("/portfolio/apply", persona)}
          className="text-white no-underline"
        >
          <span className="text-lg font-semibold tracking-tight">Comenius</span>
        </Link>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto px-2 space-y-0.5">
        {groups.map((group) => {
          const expanded = expandedGroups.has(group.label);
          const active = isGroupActive(group);

          return (
            <div key={group.label}>
              {/* Group header */}
              <button
                onClick={() => toggleGroup(group.label)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                  active
                    ? "text-white font-medium"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
              >
                <span className="shrink-0">
                  <group.icon className="h-4 w-4" />
                </span>
                <span className="flex-1 text-left text-[13px]">{group.label}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    expanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Children */}
              {expanded && (
                <div className="ml-5 mt-0.5 mb-1 space-y-0.5">
                  {group.children.map((child) => {
                    const childActive = isActive(child.href);
                    return (
                      <Link
                        key={child.href}
                        href={appendPersona(child.href, persona)}
                        className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-[13px] transition-colors no-underline ${
                          childActive
                            ? "bg-white/15 text-white font-medium"
                            : "text-white/65 hover:text-white hover:bg-white/8"
                        }`}
                      >
                        <child.icon className="h-3.5 w-3.5 shrink-0" />
                        <span>{child.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Help Center */}
      <div className="px-3 py-2 border-t border-white/10">
        <Link
          href="/help"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-white/10 hover:text-white transition-colors no-underline"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span>Help Center</span>
        </Link>
      </div>

      {/* User */}
      <div className="px-4 py-3 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-medium shrink-0">
            {initials}
          </div>
          <span className="text-sm text-white/80">{personaLabel}</span>
        </div>
      </div>
    </aside>
  );
}
