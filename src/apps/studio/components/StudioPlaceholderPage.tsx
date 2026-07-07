import type { LucideIcon } from "lucide-react";

interface StudioPlaceholderPageProps { title: string; description: string; icon: LucideIcon }

export function StudioPlaceholderPage({ title, description, icon: Icon }: StudioPlaceholderPageProps) {
  return <main className="p-4 sm:p-6 lg:p-8"><section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"><div className="grid size-12 place-items-center rounded-xl bg-blue-50 text-blue-600"><Icon aria-hidden="true" className="size-6" /></div><p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-blue-600">BPSC Studio</p><h1 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-slate-950">{title}</h1><p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">{description}</p><div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm font-medium text-slate-500">This workspace is architecturally ready for a future release.</div></section></main>;
}
