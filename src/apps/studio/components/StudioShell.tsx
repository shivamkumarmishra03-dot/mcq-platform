"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, BookOpen, Boxes, FilePlus2, FlaskConical, Image, LayoutDashboard, Settings, Upload } from "lucide-react";
import { cn } from "@/shared/utils/cn";

const navigation = [
  { href: "/studio", label: "Dashboard", icon: LayoutDashboard },
  { href: "/studio/questions", label: "Question Bank", icon: BookOpen },
  { href: "/studio/questions/new", label: "Question Editor", icon: FilePlus2 },
  { href: "/studio/upload", label: "Bulk Upload", icon: Upload },
  { href: "/studio/media", label: "Media Library", icon: Image },
  { href: "/studio/tests", label: "Test Builder", icon: FlaskConical },
  { href: "/studio/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/studio/settings", label: "Settings", icon: Settings },
];

export function StudioShell({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  return <div className="min-h-screen bg-slate-100 lg:grid lg:grid-cols-[260px_1fr]"><aside className="border-b border-slate-800 bg-slate-950 text-white lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r"><div className="flex h-18 items-center gap-3 border-b border-white/10 px-5"><span className="grid size-10 place-items-center rounded-xl bg-blue-500 text-white"><Boxes aria-hidden="true" className="size-5" /></span><div><p className="text-sm font-bold">BPSC Studio</p><p className="text-xs text-slate-400">Content operations</p></div></div><nav aria-label="Studio navigation" className="flex gap-1 overflow-x-auto p-3 lg:block lg:space-y-1 lg:overflow-visible">{navigation.map((item) => { const active = item.href === "/studio" || item.href === "/studio/questions" ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`); return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={cn("flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-400 transition-colors hover:bg-white/10 hover:text-white", active && "bg-blue-500 text-white")}><item.icon aria-hidden="true" className="size-4" />{item.label}</Link>; })}</nav></aside><div className="min-w-0"><header className="flex h-18 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600">Studio</p><p className="text-sm font-semibold text-slate-700">Content Management System</p></div><Link href="/" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100">Student Platform</Link></header>{children}</div></div>;
}
