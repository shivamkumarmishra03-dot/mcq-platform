import { RotateCcw, X } from "lucide-react";
import { cn } from "@/shared/utils/cn";

export interface QuestionFilterState {
  exams: string[];
  subjects: string[];
  topics: string[];
  difficulties: string[];
  languages: string[];
  statuses: string[];
  years: string[];
}

export interface QuestionFilterOptions {
  exams: string[];
  subjects: string[];
  topics: string[];
  difficulties: string[];
  languages: string[];
  statuses: string[];
  years: string[];
}

interface QuestionFiltersProps {
  value: QuestionFilterState;
  options: QuestionFilterOptions;
  className?: string;
  onChange: (filters: QuestionFilterState) => void;
  onClose?: () => void;
}

const labels: Record<keyof QuestionFilterState, string> = { exams: "Exam", subjects: "Subject", topics: "Topic", difficulties: "Difficulty", languages: "Language", statuses: "Status", years: "Year" };

export const emptyQuestionFilters: QuestionFilterState = { exams: [], subjects: [], topics: [], difficulties: [], languages: [], statuses: [], years: [] };

export function QuestionFilters({ value, options, className, onChange, onClose }: QuestionFiltersProps) {
  const activeCount = Object.values(value).reduce((total, values) => total + values.length, 0);
  const toggle = (key: keyof QuestionFilterState, option: string) => onChange({ ...value, [key]: value[key].includes(option) ? value[key].filter((item) => item !== option) : [...value[key], option] });

  return <aside className={cn("rounded-2xl border border-slate-200 bg-white", className)}><div className="flex items-center justify-between border-b border-slate-200 px-4 py-4"><div><h2 className="text-sm font-bold text-slate-950">Filters</h2><p className="mt-0.5 text-xs text-slate-500">{activeCount ? `${activeCount} active` : "Refine question bank"}</p></div><div className="flex items-center gap-1">{activeCount > 0 && <button type="button" onClick={() => onChange(emptyQuestionFilters)} aria-label="Clear all filters" className="grid size-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"><RotateCcw aria-hidden="true" className="size-3.5" /></button>}{onClose && <button type="button" onClick={onClose} aria-label="Close filters" className="grid size-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"><X aria-hidden="true" className="size-4" /></button>}</div></div><div className="max-h-[calc(100vh-13rem)] divide-y divide-slate-100 overflow-auto px-4">{(Object.keys(labels) as Array<keyof QuestionFilterState>).map((key) => <fieldset key={key} className="py-4"><legend className="mb-2.5 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">{labels[key]}</legend><div className="space-y-2">{options[key].map((option) => <label key={option} className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700"><input type="checkbox" checked={value[key].includes(option)} onChange={() => toggle(key, option)} className="size-4 rounded border-slate-300 accent-blue-600" /><span className="truncate capitalize">{option === "needs-review" ? "Needs Review" : option}</span></label>)}</div></fieldset>)}</div></aside>;
}
