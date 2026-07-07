import { QuestionRow } from "@/apps/studio/components/questions/QuestionRow";
import type { StudioQuestionRecord } from "@/apps/studio/lib/questionViewModel";

interface QuestionTableProps {
  records: StudioQuestionRecord[];
  selectedIds: ReadonlySet<number>;
  allVisibleSelected: boolean;
  onToggleAll: (selected: boolean) => void;
  onToggleQuestion: (id: number, selected: boolean) => void;
  onPreview: (record: StudioQuestionRecord) => void;
}

export function QuestionTable(props: QuestionTableProps) {
  return <div className="overflow-x-auto"><table className="w-full min-w-[1280px] border-collapse text-left"><thead><tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500"><th className="w-12 px-4 py-3"><input type="checkbox" checked={props.allVisibleSelected} onChange={(event) => props.onToggleAll(event.target.checked)} aria-label="Select all visible questions" className="size-4 rounded border-slate-300 accent-blue-600" /></th><th className="px-3 py-3">ID</th><th className="px-3 py-3">Question</th><th className="px-3 py-3">Subject</th><th className="px-3 py-3">Topic</th><th className="px-3 py-3">Difficulty</th><th className="px-3 py-3">Exam</th><th className="px-3 py-3">Year</th><th className="px-3 py-3">Status</th><th className="px-3 py-3">Language</th><th className="px-4 py-3">Actions</th><th /></tr></thead><tbody>{props.records.map((record) => <QuestionRow key={record.question.id} record={record} selected={props.selectedIds.has(record.question.id)} onSelect={(selected) => props.onToggleQuestion(record.question.id, selected)} onPreview={() => props.onPreview(record)} />)}</tbody></table></div>;
}
