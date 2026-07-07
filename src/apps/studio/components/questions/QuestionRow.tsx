import { ChevronRight, Eye } from "lucide-react";
import { StatusBadge } from "@/apps/studio/components/questions/StatusBadge";
import type { StudioQuestionRecord } from "@/apps/studio/lib/questionViewModel";

interface QuestionRowProps {
  record: StudioQuestionRecord;
  selected: boolean;
  onSelect: (selected: boolean) => void;
  onPreview: () => void;
}

export function QuestionRow({ record, selected, onSelect, onPreview }: QuestionRowProps) {
  return <tr onClick={onPreview} className="group cursor-pointer border-b border-slate-100 bg-white transition-colors hover:bg-slate-50/80"><td className="w-12 px-4 py-4" onClick={(event) => event.stopPropagation()}><input type="checkbox" checked={selected} onChange={(event) => onSelect(event.target.checked)} aria-label={`Select question ${record.question.id}`} className="size-4 rounded border-slate-300 accent-blue-600" /></td><td className="px-3 py-4 font-mono text-xs font-semibold text-slate-500">#{record.question.id}</td><td className="max-w-md px-3 py-4"><p className="line-clamp-2 text-sm font-semibold leading-5 text-slate-900">{record.question.question}</p><div className="mt-1.5 flex flex-wrap gap-1">{record.question.tags.slice(0, 2).map((tag) => <span key={tag} className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">{tag}</span>)}</div></td><td className="px-3 py-4 text-sm text-slate-600">{record.subject}</td><td className="px-3 py-4 text-sm text-slate-600">{record.topic}</td><td className="px-3 py-4"><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold capitalize text-slate-700">{record.difficulty}</span></td><td className="px-3 py-4 text-sm text-slate-600">{record.exam}</td><td className="px-3 py-4 text-sm tabular-nums text-slate-600">{record.year}</td><td className="px-3 py-4"><StatusBadge status={record.status} /></td><td className="px-3 py-4 text-xs font-semibold uppercase text-slate-500">{record.language}</td><td className="px-4 py-4"><button type="button" onClick={(event) => { event.stopPropagation(); onPreview(); }} aria-label={`Preview question ${record.question.id}`} className="grid size-8 place-items-center rounded-lg text-slate-400 opacity-0 transition-all hover:bg-blue-50 hover:text-blue-600 group-hover:opacity-100 focus:opacity-100"><Eye aria-hidden="true" className="size-4" /></button></td><td className="pr-3 text-slate-300"><ChevronRight aria-hidden="true" className="size-4" /></td></tr>;
}
