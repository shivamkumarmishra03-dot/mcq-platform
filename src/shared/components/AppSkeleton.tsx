export function AppSkeleton() {
  return <div aria-label="Loading application" className="animate-pulse space-y-6"><div className="h-10 w-64 rounded-xl bg-slate-200" /><div className="grid gap-4 sm:grid-cols-3">{Array.from({ length: 3 }, (_, index) => <div key={index} className="h-32 rounded-3xl bg-slate-200" />)}</div><div className="h-80 rounded-3xl bg-slate-200" /></div>;
}
