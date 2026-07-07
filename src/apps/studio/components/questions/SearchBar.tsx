import { Search, X } from "lucide-react";

interface SearchBarProps { value: string; onChange: (value: string) => void }

export function SearchBar({ value, onChange }: SearchBarProps) {
  return <div className="relative min-w-0 flex-1"><Search aria-hidden="true" className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" /><input type="search" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search questions, tags, topics, subjects, exams…" aria-label="Search question bank" className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-10 text-sm text-slate-900 outline-none transition-shadow placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10" />{value && <button type="button" onClick={() => onChange("")} aria-label="Clear search" className="absolute right-2.5 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"><X aria-hidden="true" className="size-3.5" /></button>}</div>;
}
