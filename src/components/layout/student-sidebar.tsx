"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { LayoutDashboard, Users, ClipboardCheck, PenLine, Search, BookOpen, GraduationCap } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Toaster, toast } from "sonner";

type Persona = "cindy" | "cathy" | undefined;

const allNavItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/portfolio", label: "Portfolio", icon: BookOpen },
  { href: "/dashboard?tab=classes", label: "Class", icon: Users },
  { href: "/dashboard?tab=assignments", label: "Assignments", icon: ClipboardCheck },
  { href: "/search", label: "Search", icon: Search },
  { href: "/dashboard?tab=practice", label: "Practice", icon: PenLine },
];

function getNavItems(persona: Persona) {
  if (persona === "cindy") return allNavItems.filter((item) => item.label !== "Portfolio");
  if (persona === "cathy") return allNavItems.filter((item) => item.label === "Overview" || item.label === "Portfolio");
  return allNavItems;
}

function appendPersona(href: string, persona: Persona): string {
  if (!persona) return href;
  const sep = href.includes("?") ? "&" : "?";
  return `${href}${sep}persona=${persona}`;
}

export function StudentSidebar({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();
  const persona = (searchParams.get("persona") || undefined) as Persona;
  const navItems = getNavItems(persona);

  useEffect(() => {
    function handleStorage(e: StorageEvent) {
      if (e.key !== "comenius-shared") return;
      try {
        const oldData = e.oldValue ? JSON.parse(e.oldValue) : { assignments: [] };
        const newData = e.newValue ? JSON.parse(e.newValue) : { assignments: [] };
        const oldIds = new Set(oldData.assignments?.map((a: { id: string }) => a.id) || []);
        const newAssignments = (newData.assignments || []).filter(
          (a: { id: string }) => !oldIds.has(a.id)
        );
        if (newAssignments.length > 0) {
          const a = newAssignments[0] as { paperTitle: string; dueDate: string; id: string };
          const answerUrl = appendPersona(`/answer/${a.id}`, persona);
          toast("New Assignment", {
            description: `${a.paperTitle} — Due ${a.dueDate || "TBD"}`,
            action: {
              label: "View",
              onClick: () => window.location.href = answerUrl,
            },
            duration: 8000,
          });
        }
      } catch {
        // Ignore parse errors
      }
    }
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [persona]);

  const personaLabel = persona === "cindy" ? "Cindy · Economics" : persona === "cathy" ? "Cathy · Admissions" : "Student";
  const initials = persona === "cindy" ? "CN" : persona === "cathy" ? "CY" : "ST";

  return (
    <div className="flex flex-col h-screen">
      {/* Top bar */}
      <header className="h-12 border-b border-[#e5e7eb] bg-white flex items-center justify-between px-5 shrink-0">
        <div className="flex items-center gap-4">
          <span className="font-semibold text-sm tracking-tight text-[#BD4843]">Comenius</span>
          <span className="text-[#909898] text-xs">/</span>
          <span className="text-xs text-[#909898] font-medium">{personaLabel}</span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href={appendPersona("/teacher/dashboard", persona)}
            className="text-xs text-[#909898] hover:text-[#BD4843] no-underline transition-colors flex items-center gap-1.5"
          >
            <GraduationCap className="h-3.5 w-3.5" />
            Teacher
          </Link>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-56 border-r border-[#e5e7eb] bg-secondary flex flex-col">
          <nav className="flex-1 px-3 py-4 space-y-0.5">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Button key={href} asChild variant="ghost" className="w-full justify-start gap-2.5 text-[13px] font-normal text-[#909898] h-8 px-2.5 rounded-none hover:bg-[#e5e7eb] hover:text-[#BD4843]">
                <Link href={appendPersona(href, persona)}><Icon className="h-3.5 w-3.5" />{label}</Link>
              </Button>
            ))}
          </nav>
          <Separator className="bg-[#e5e7eb]" />
          <div className="p-3 flex items-center gap-2.5">
            <Avatar className="h-7 w-7 rounded-none">
              <AvatarFallback className="rounded-none bg-[#e5e7eb] text-[#909898] text-[11px] font-medium">{initials}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-[13px] font-medium text-[#BD4843] leading-tight">{personaLabel}</p>
              <p className="text-[11px] text-[#909898] leading-tight">{persona}@demo</p>
            </div>
          </div>
        </aside>
        <main className="flex-1 overflow-auto bg-secondary">
          {children}
        </main>
      </div>
      <Toaster position="top-right" richColors />
    </div>
  );
}
