import { Archive, CheckCircle2, Download, SlidersHorizontal, Trash2 } from "lucide-react";
import { SearchBar } from "@/apps/studio/components/questions/SearchBar";

export type QuestionSort = "newest" | "oldest" | "alphabetical" | "difficulty" | "year";

interface QuestionToolbarProps {
  search: string;
  sort: QuestionSort;
  selectedCount: number;
  filtersOpen: boolean;
  onSearchChange: (value: string) => void;
  onSortChange: (sort: QuestionSort) => void;
  onToggleFilters: () => void;
  onPublish: () => void;
  onArchive: () => void;
  onExport: () => void;
}

export function QuestionToolbar(props: QuestionToolbarProps) {
  return <div className="space-y-3"><div className="flex flex-col gap-3 xl:flex-row"><SearchBar value={props.search} onChange={props.onSearchChange} /><div className="flex gap-2"><button type="button" onClick={props.onToggleFilters} aria-pressed={props.filtersOpen} className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 lg:hidden"><SlidersHorizontal aria-hidden="true" className="size-4" />Filters</button><select value={props.sort} onChange={(event) => props.onSortChange(event.target.value as QuestionSort)} aria-label="Sort questions" className="h-11 min-w-40 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"><option value="newest">Newest</option><option value="oldest">Oldest</option><option value="alphabetical">Alphabetical</option><option value="difficulty">Difficulty</option><option value="year">Year</option></select></div></div>{props.selectedCount > 0 && <div className="flex flex-wrap items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 p-2.5"><span className="mr-2 px-2 text-sm font-bold text-blue-900">{props.selectedCount} selected</span><button type="button" onClick={props.onPublish} className="inline-flex h-9 items-center gap-2 rounded-lg bg-white px-3 text-sm font-semibold text-emerald-700 shadow-sm hover:bg-emerald-50"><CheckCircle2 aria-hidden="true" className="size-4" />Publish</button><button type="button" onClick={props.onArchive} className="inline-flex h-9 items-center gap-2 rounded-lg bg-white px-3 text-sm font-semibold text-violet-700 shadow-sm hover:bg-violet-50"><Archive aria-hidden="true" className="size-4" />Archive</button><button type="button" disabled title="Delete will be available after database integration" className="inline-flex h-9 cursor-not-allowed items-center gap-2 rounded-lg bg-white px-3 text-sm font-semibold text-slate-400 opacity-70"><Trash2 aria-hidden="true" className="size-4" />Delete</button><button type="button" onClick={props.onExport} className="inline-flex h-9 items-center gap-2 rounded-lg bg-white px-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"><Download aria-hidden="true" className="size-4" />Export JSON</button></div>}</div>;
}
