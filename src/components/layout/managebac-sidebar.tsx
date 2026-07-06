"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, User, TrendingUp, Activity, Trophy, Sparkles,
  BookHeart, MessageSquare, FileText, FileDown, Target, Building2, Timer,
} from "lucide-react";

interface NavChild { href: string; label: string; icon: React.ElementType; }
interface NavGroup { label: string; children: NavChild[]; }

const groups: NavGroup[] = [
  {
    label: "Profile & Story",
    children: [
      { href: "/portfolio", label: "Dashboard", icon: LayoutDashboard },
      { href: "/portfolio/profile", label: "Profile", icon: User },
      { href: "/portfolio/story", label: "My Story", icon: BookHeart },
    ],
  },
  {
    label: "My Record",
    children: [
      { href: "/portfolio/academic", label: "Academic Records", icon: TrendingUp },
      { href: "/portfolio/activities", label: "Activities", icon: Activity },
      { href: "/portfolio/awards", label: "Awards", icon: Trophy },
      { href: "/portfolio/talents", label: "Talents", icon: Sparkles },
      { href: "/portfolio/reflections", label: "Reflections", icon: BookHeart },
      { href: "/portfolio/tests", label: "Standardized Tests", icon: FileText },
    ],
  },
  {
    label: "My Journey",
    children: [
      { href: "/portfolio/apply", label: "Apply Plan", icon: Target },
      { href: "/portfolio/apply/schools", label: "Schools", icon: Building2 },
      { href: "/portfolio/apply/timeline", label: "Timeline", icon: Timer },
      { href: "/portfolio/counseling", label: "Counseling", icon: MessageSquare },
    ],
  },
  {
    label: "Tools",
    children: [
      { href: "/portfolio/export", label: "Export", icon: FileDown },
    ],
  },
];

export default function FariaSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/portfolio" && pathname === "/portfolio") return true;
    return pathname === href || (href !== "/portfolio" && pathname.startsWith(href));
  };

  return (
    <aside className="w-[250px] bg-white border-r border-[#d8dee7] flex flex-col h-screen flex-shrink-0">
      {/* Logo area */}
      <div className="h-[63px] border-b border-[#d8dee7] flex items-center px-5 gap-3">
        <div className="w-[36px] h-[36px] rounded-[5px] bg-[#064674] flex items-center justify-center relative overflow-hidden flex-shrink-0">
          <span className="font-black text-[28px] text-[#ffcb05] italic" style={{ textShadow: "2px 0 0 #e59e00" }}>F</span>
        </div>
        <span className="font-bold text-[15px] text-[#111827] whitespace-nowrap">Comenius Academy</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto pt-2 pb-4">
        {groups.map((group) => (
          <div key={group.label} className="mb-3">
            <div className="px-5 py-1 text-[11px] font-semibold text-[#8a98aa] uppercase tracking-wider">
              {group.label}
            </div>
            {group.children.map((child) => {
              const active = isActive(child.href);
              return (
                <Link
                  key={child.href}
                  href={child.href}
                  className={`flex items-center gap-3 h-[44px] mx-2 px-4 rounded-[5px] text-[14px] font-semibold no-underline transition-colors ${
                    active
                      ? "bg-[#eaf4ff] text-[#176de7] border-[4px] border-[#ff554e] shadow-[0_0_7px_rgba(255,85,78,.75)]"
                      : "text-[#334155] hover:bg-[#f1f5f9]"
                  }`}
                >
                  <child.icon className="h-[18px] w-[18px] flex-shrink-0" />
                  <span className="truncate">{child.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom brand */}
      <div className="border-t border-[#d8dee7] px-4 py-3 flex items-center gap-2">
        <div className="w-5 h-5 rounded bg-gradient-to-br from-[#476aff] via-[#8f5cff] to-[#2ed083] flex items-center justify-center">
          <span className="text-white font-black text-[11px]">C</span>
        </div>
        <span className="text-[13px] font-semibold text-[#334155]">Comenius One</span>
      </div>
    </aside>
  );
}
