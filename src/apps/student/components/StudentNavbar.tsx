"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, BookOpenCheck, Gauge, GraduationCap, Sparkles } from "lucide-react";
import { cn } from "@/shared/utils/cn";

const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: Gauge },
  { href: "/dashboard#generate-test", label: "Practice", icon: Sparkles },
  { href: "/revision", label: "Revision", icon: BookOpenCheck },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
];

export function StudentNavbar() {
  const pathname = usePathname();
  if (pathname === "/test" || pathname.startsWith("/studio")) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-white/95 backdrop-blur">
      <nav aria-label="Primary navigation" className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-white shadow-sm"><GraduationCap aria-hidden="true" className="size-5" /></span>
          <span className="hidden sm:block"><span className="block text-sm font-bold text-foreground">BPSC Test Platform</span><span className="block text-xs text-muted-foreground">Practice with purpose</span></span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">{navigation.map((item) => { const active = pathname === item.href.split("#")[0]; return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={cn("inline-flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-slate-100 hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15", active && "bg-primary-light text-primary")}><item.icon aria-hidden="true" className="size-4" /><span className="hidden md:inline">{item.label}</span></Link>; })}</div>
      </nav>
    </header>
  );
}

