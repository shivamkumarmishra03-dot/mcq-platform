import { Settings } from "lucide-react";

export default function SettingsPage() {
  return <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><section className="mx-auto max-w-2xl rounded-3xl border border-border bg-white p-8 text-center shadow-card sm:p-10"><div className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary-light text-primary"><Settings aria-hidden="true" className="size-7" /></div><h1 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-foreground">Settings</h1><p className="mt-3 text-base leading-7 text-muted-foreground">Personal preferences and account controls will live here in a future release.</p></section></main>;
}
