"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, FilePlus2, Upload } from "lucide-react";
import { QuestionFilters, emptyQuestionFilters, type QuestionFilterOptions, type QuestionFilterState } from "@/apps/studio/components/questions/QuestionFilters";
import { QuestionPreviewDrawer } from "@/apps/studio/components/questions/QuestionPreviewDrawer";
import { QuestionTable } from "@/apps/studio/components/questions/QuestionTable";
import { QuestionToolbar, type QuestionSort } from "@/apps/studio/components/questions/QuestionToolbar";
import { matchesStudioSearch, toStudioQuestionRecord, type StudioQuestionRecord, type StudioQuestionStatus } from "@/apps/studio/lib/questionViewModel";
import { questionRepository } from "@/shared/repository/questionRepository";

const difficultyOrder = { easy: 0, medium: 1, hard: 2 } as const;

export default function QuestionBankPage() {
  const sourceQuestions = useMemo(() => questionRepository.getAllQuestions(), []);
  const baseRecords = useMemo(() => sourceQuestions.map(toStudioQuestionRecord), [sourceQuestions]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<QuestionSort>("newest");
  const [filters, setFilters] = useState<QuestionFilterState>(emptyQuestionFilters);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [statusOverrides, setStatusOverrides] = useState<Record<number, StudioQuestionStatus>>({});
  const [previewRecord, setPreviewRecord] = useState<StudioQuestionRecord | null>(null);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [page, setPage] = useState(1);

  const records = useMemo(() => baseRecords.map((record) => ({ ...record, status: statusOverrides[record.question.id] ?? record.status })), [baseRecords, statusOverrides]);
  const options = useMemo<QuestionFilterOptions>(() => ({
    exams: [...new Set(records.map(({ exam }) => exam))].sort(),
    subjects: [...new Set(records.map(({ subject }) => subject))].sort(),
    topics: [...new Set(records.map(({ topic }) => topic))].sort(),
    difficulties: ["easy", "medium", "hard"],
    languages: [...new Set(records.map(({ language }) => language))].sort(),
    statuses: ["draft", "published", "needs-review", "archived"],
    years: [...new Set(records.map(({ year }) => String(year)))].sort().reverse(),
  }), [records]);
  const filteredRecords = useMemo(() => records.filter((record) => {
    if (!matchesStudioSearch(record, search)) return false;
    if (filters.exams.length && !filters.exams.includes(record.exam)) return false;
    if (filters.subjects.length && !filters.subjects.includes(record.subject)) return false;
    if (filters.topics.length && !filters.topics.includes(record.topic)) return false;
    if (filters.difficulties.length && !filters.difficulties.includes(record.difficulty)) return false;
    if (filters.languages.length && !filters.languages.includes(record.language)) return false;
    if (filters.statuses.length && !filters.statuses.includes(record.status)) return false;
    if (filters.years.length && !filters.years.includes(String(record.year))) return false;
    return true;
  }).sort((left, right) => {
    if (sort === "oldest") return left.question.id - right.question.id;
    if (sort === "alphabetical") return left.question.question.localeCompare(right.question.question);
    if (sort === "difficulty") return difficultyOrder[left.difficulty] - difficultyOrder[right.difficulty];
    if (sort === "year") return right.year - left.year;
    return right.question.id - left.question.id;
  }), [filters, records, search, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / rowsPerPage));
  const safePage = Math.min(page, totalPages);
  const pageRecords = filteredRecords.slice((safePage - 1) * rowsPerPage, safePage * rowsPerPage);
  const allVisibleSelected = pageRecords.length > 0 && pageRecords.every(({ question }) => selectedIds.has(question.id));

  const updateFilters = (nextFilters: QuestionFilterState) => { setFilters(nextFilters); setPage(1); };
  const toggleQuestion = (id: number, selected: boolean) => setSelectedIds((current) => { const next = new Set(current); if (selected) next.add(id); else next.delete(id); return next; });
  const toggleAll = (selected: boolean) => setSelectedIds((current) => { const next = new Set(current); pageRecords.forEach(({ question }) => selected ? next.add(question.id) : next.delete(question.id)); return next; });
  const setSelectedStatus = (status: StudioQuestionStatus) => { setStatusOverrides((current) => { const next = { ...current }; selectedIds.forEach((id) => { next[id] = status; }); return next; }); setSelectedIds(new Set()); };
  const exportSelected = () => {
    const questions = sourceQuestions.filter(({ id }) => selectedIds.has(id));
    const url = URL.createObjectURL(new Blob([JSON.stringify(questions, null, 2)], { type: "application/json" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = "selected-questions.json"; anchor.click(); URL.revokeObjectURL(url);
  };

  if (sourceQuestions.length === 0) return <main className="p-4 sm:p-6 lg:p-8"><section className="grid min-h-[60vh] place-items-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm"><div><div className="mx-auto grid size-14 place-items-center rounded-2xl bg-blue-50 text-blue-600"><FilePlus2 aria-hidden="true" className="size-7" /></div><h1 className="mt-5 text-2xl font-bold text-slate-950">No Questions Yet</h1><p className="mt-2 text-sm text-slate-500">Create your first question or import an Excel question bank.</p><div className="mt-6 flex justify-center gap-3"><button type="button" disabled title="Question creation is not available yet" className="inline-flex h-10 cursor-not-allowed items-center gap-2 rounded-xl bg-slate-200 px-4 text-sm font-bold text-slate-500"><FilePlus2 className="size-4" />Create Question</button><Link href="/studio/upload" className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-bold text-white hover:bg-blue-700"><Upload className="size-4" />Import Excel</Link></div></div></section></main>;

  return <main className="p-4 sm:p-6 lg:p-8"><div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600">Content Library</p><h1 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-slate-950">Question Bank</h1><p className="mt-2 text-sm text-slate-500">Manage, review, and organize {records.length} questions.</p></div><div className="flex gap-2"><button type="button" disabled title="Question creation is not available yet" className="inline-flex h-10 cursor-not-allowed items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-400"><FilePlus2 className="size-4" />Create Question</button><Link href="/studio/upload" className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-bold text-white hover:bg-blue-700"><Upload className="size-4" />Import Excel</Link></div></div><div className="mt-6 grid items-start gap-5 lg:grid-cols-[230px_minmax(0,1fr)]"><QuestionFilters value={filters} options={options} onChange={updateFilters} className="sticky top-4 hidden lg:block" /><div className="min-w-0"><QuestionToolbar search={search} sort={sort} selectedCount={selectedIds.size} filtersOpen={filtersOpen} onSearchChange={(value) => { setSearch(value); setPage(1); }} onSortChange={(value) => { setSort(value); setPage(1); }} onToggleFilters={() => setFiltersOpen((open) => !open)} onPublish={() => setSelectedStatus("published")} onArchive={() => setSelectedStatus("archived")} onExport={exportSelected} />{filtersOpen && <QuestionFilters value={filters} options={options} onChange={updateFilters} onClose={() => setFiltersOpen(false)} className="mt-3 lg:hidden" />}<section className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">{pageRecords.length > 0 ? <QuestionTable records={pageRecords} selectedIds={selectedIds} allVisibleSelected={allVisibleSelected} onToggleAll={toggleAll} onToggleQuestion={toggleQuestion} onPreview={setPreviewRecord} /> : <div className="grid min-h-72 place-items-center p-8 text-center"><div><p className="font-bold text-slate-800">No matching questions</p><p className="mt-1 text-sm text-slate-500">Adjust your search or clear some filters.</p></div></div>}<footer className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-2 text-xs text-slate-500"><span>Rows</span><select value={rowsPerPage} onChange={(event) => { setRowsPerPage(Number(event.target.value)); setPage(1); }} aria-label="Rows per page" className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs font-bold text-slate-700"><option>25</option><option>50</option><option>100</option></select><span>{filteredRecords.length === 0 ? 0 : (safePage - 1) * rowsPerPage + 1}–{Math.min(safePage * rowsPerPage, filteredRecords.length)} of {filteredRecords.length}</span></div><div className="flex items-center gap-2"><button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={safePage === 1} aria-label="Previous page" className="grid size-8 place-items-center rounded-lg border border-slate-200 bg-white text-slate-500 disabled:opacity-40"><ChevronLeft className="size-4" /></button><span className="min-w-20 text-center text-xs font-bold text-slate-600">Page {safePage} of {totalPages}</span><button type="button" onClick={() => setPage((current) => Math.min(totalPages, current + 1))} disabled={safePage === totalPages} aria-label="Next page" className="grid size-8 place-items-center rounded-lg border border-slate-200 bg-white text-slate-500 disabled:opacity-40"><ChevronRight className="size-4" /></button></div></footer></section></div></div><QuestionPreviewDrawer record={previewRecord} onClose={() => setPreviewRecord(null)} /></main>;
}
