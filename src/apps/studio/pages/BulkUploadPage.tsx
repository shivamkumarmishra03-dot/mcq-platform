"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AlertTriangle, CheckCircle2, Download, FileJson, FileSpreadsheet, UploadCloud, XCircle } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { parseExcelQuestions, type ExcelParseResult } from "@/shared/lib/excelParser";
import { questionRepository, replaceQuestionsInRepository } from "@/shared/repository/questionRepository";
import { cn } from "@/shared/utils/cn";
import { useTestStore } from "@/shared/store/testStore";

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function BulkUploadPage() {
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [parseResult, setParseResult] = useState<ExcelParseResult | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [parseFailure, setParseFailure] = useState<string | null>(null);
  const [importedCount, setImportedCount] = useState<number | null>(null);
  const startTest = useTestStore((state) => state.startTest);

  const processFile = async (selectedFile: File) => {
    setFile(selectedFile);
    setParseResult(null);
    setParseFailure(null);
    setImportedCount(null);
    if (!selectedFile.name.toLocaleLowerCase().endsWith(".xlsx")) {
      setParseFailure("Only .xlsx workbooks are supported.");
      return;
    }
    setIsParsing(true);
    try {
      const result = parseExcelQuestions(await selectedFile.arrayBuffer());
      setParseResult(result);
    } catch (error: unknown) {
      setParseFailure(error instanceof Error ? error.message : "The workbook could not be parsed.");
    } finally {
      setIsParsing(false);
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) void processFile(selectedFile);
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const selectedFile = event.dataTransfer.files[0];
    if (selectedFile) void processFile(selectedFile);
  };

  const importQuestions = () => {
    if (!parseResult?.questions.length) return;
    replaceQuestionsInRepository(parseResult.questions);
    startTest([]);
    setImportedCount(parseResult.questions.length);
  };

  const exportQuestionBank = () => {
    const payload = JSON.stringify(questionRepository.getAllQuestions(), null, 2);
    const url = URL.createObjectURL(new Blob([payload], { type: "application/json" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "question-bank.json";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-app">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Excel Import</p><h1 className="mt-3 text-3xl font-bold tracking-[-0.035em] text-foreground sm:text-4xl">Upload questions with confidence.</h1><p className="mt-3 text-base leading-7 text-muted-foreground">Validate every row, review parsed questions, and import only clean data into the active question repository.</p></div><Button variant="secondary" onClick={exportQuestionBank}><Download />Export Current Question Bank</Button></div>

        <section aria-labelledby="upload-heading" className="mt-8 rounded-3xl border border-border bg-white p-5 shadow-card sm:p-7">
          <h2 id="upload-heading" className="sr-only">Upload Excel workbook</h2>
          <div onDragEnter={(event) => { event.preventDefault(); setIsDragging(true); }} onDragOver={(event) => event.preventDefault()} onDragLeave={(event) => { if (event.currentTarget === event.target) setIsDragging(false); }} onDrop={handleDrop} className={cn("grid min-h-64 place-items-center rounded-2xl border-2 border-dashed px-5 py-10 text-center transition-colors", isDragging ? "border-primary bg-primary-light" : "border-slate-300 bg-slate-50/60")}>
            <div><div className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary-light text-primary"><UploadCloud aria-hidden="true" className="size-7" /></div><h3 className="mt-5 text-lg font-bold text-foreground">Drag and drop your Excel file</h3><p className="mt-2 text-sm text-muted-foreground">or</p><Button className="mt-4" onClick={() => inputRef.current?.click()}>Browse File</Button><p className="mt-4 text-xs text-muted-foreground">Accepted format: .xlsx</p></div>
          </div>
          <input ref={inputRef} type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" onChange={handleFileChange} className="hidden" aria-label="Choose an Excel workbook" />

          {file && <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-border bg-white p-4 sm:flex-row sm:items-center"><div className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><FileSpreadsheet aria-hidden="true" className="size-5" /></div><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-foreground">{file.name}</p><p className="mt-1 text-xs text-muted-foreground">{formatFileSize(file.size)}{parseResult ? ` · ${parseResult.totalRows} data rows · Sheet: ${parseResult.sheetName}` : ""}</p></div>{isParsing && <span className="text-sm font-semibold text-primary">Parsing…</span>}</div>}

          {parseFailure && <div role="alert" className="mt-5 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"><XCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" /><span>{parseFailure}</span></div>}
        </section>

        {parseResult && <>
          <section aria-labelledby="validation-heading" className="mt-6 rounded-3xl border border-border bg-white p-5 shadow-card sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><h2 id="validation-heading" className="text-xl font-bold text-foreground">Validation Summary</h2><p className="mt-1 text-sm text-muted-foreground">Invalid rows are excluded automatically.</p></div><div className="flex flex-wrap gap-2"><span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">{parseResult.totalRows} rows</span><span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">{parseResult.validRows} valid</span><span className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700">{parseResult.invalidRows} invalid</span></div></div>
            {parseResult.errors.length > 0 ? <div className="mt-5 max-h-80 overflow-auto rounded-2xl border border-red-200"><table className="w-full min-w-[560px] border-collapse text-left text-sm"><thead className="sticky top-0 bg-red-50 text-red-900"><tr><th className="px-4 py-3 font-bold">Row</th><th className="px-4 py-3 font-bold">Field</th><th className="px-4 py-3 font-bold">Error</th></tr></thead><tbody className="divide-y divide-red-100">{parseResult.errors.map((error, index) => <tr key={`${error.row}-${error.field}-${index}`}><td className="px-4 py-3 font-bold tabular-nums text-red-800">{error.row}</td><td className="px-4 py-3 text-red-800">{error.field ?? "Workbook"}</td><td className="px-4 py-3 text-red-700">{error.message}</td></tr>)}</tbody></table></div> : <div className="mt-5 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800"><CheckCircle2 aria-hidden="true" className="size-5" />All rows passed validation.</div>}
          </section>

          {parseResult.questions.length > 0 && <section aria-labelledby="preview-heading" className="mt-6 rounded-3xl border border-border bg-white p-5 shadow-card sm:p-7"><div><h2 id="preview-heading" className="text-xl font-bold text-foreground">Question Preview</h2><p className="mt-1 text-sm text-muted-foreground">Showing the first {Math.min(10, parseResult.questions.length)} valid questions.</p></div><div className="mt-5 overflow-x-auto rounded-2xl border border-border"><table className="w-full min-w-[900px] border-collapse text-left text-sm"><thead className="bg-slate-50 text-muted-foreground"><tr><th className="px-4 py-3 font-bold">Question</th><th className="px-4 py-3 font-bold">Options</th><th className="px-4 py-3 font-bold">Correct</th><th className="px-4 py-3 font-bold">Tags</th><th className="px-4 py-3 font-bold">Difficulty</th></tr></thead><tbody className="divide-y divide-border">{parseResult.questions.slice(0, 10).map((question) => <tr key={question.id} className="align-top"><td className="max-w-sm px-4 py-4 font-semibold leading-6 text-foreground">{question.question}</td><td className="px-4 py-4 text-muted-foreground">{question.options.map((option, index) => <div key={option} className="mb-1"><strong>{String.fromCharCode(65 + index)}.</strong> {option}</div>)}</td><td className="px-4 py-4 font-bold text-emerald-700">{String.fromCharCode(65 + question.correctOption)}</td><td className="px-4 py-4 text-muted-foreground">{question.tags.join(", ") || "—"}</td><td className="px-4 py-4"><span className="rounded-full bg-primary-light px-2.5 py-1 text-xs font-bold capitalize text-primary">{question.difficulty}</span></td></tr>)}</tbody></table></div></section>}

          <section className="mt-6 flex flex-col gap-4 rounded-3xl border border-border bg-white p-5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-7"><div>{importedCount !== null ? <div className="flex items-center gap-3 text-sm font-semibold text-emerald-700"><CheckCircle2 aria-hidden="true" className="size-5" />{importedCount} questions imported into the active repository.</div> : <div className="flex items-center gap-3 text-sm text-muted-foreground"><AlertTriangle aria-hidden="true" className="size-5 text-amber-500" />Import replaces the current in-memory question bank with valid rows.</div>}</div><div className="flex flex-col gap-3 sm:flex-row">{importedCount !== null && <Button variant="secondary" asChild><Link href={pathname.startsWith("/studio") ? "/studio" : "/dashboard"}>View Dashboard</Link></Button>}<Button onClick={importQuestions} disabled={parseResult.questions.length === 0}><FileJson />Import {parseResult.questions.length} Questions</Button></div></section>
        </>}
      </main>
    </div>
  );
}

