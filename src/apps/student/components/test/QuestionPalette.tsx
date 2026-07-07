import { LayoutGrid } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import type { QuestionState } from "@/shared/store/testStore";

interface QuestionPaletteProps { totalQuestions: number; currentQuestion: number; questionStates: Record<number, QuestionState>; onQuestionSelect: (question: number) => void }

const stateStyles: Record<QuestionState, string> = {
  "not-visited": "border-border bg-white text-muted-foreground hover:border-primary/35 hover:bg-primary-light hover:text-primary",
  visited: "border-slate-300 bg-slate-100 text-slate-700 hover:border-primary/35 hover:text-primary",
  answered: "border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700",
  "marked-for-review": "border-violet-600 bg-violet-600 text-white hover:bg-violet-700",
  "answered-and-marked-for-review": "border-violet-600 bg-violet-600 text-white ring-2 ring-emerald-500 ring-offset-2 hover:bg-violet-700",
};

export function QuestionPalette({ totalQuestions, currentQuestion, questionStates, onQuestionSelect }: QuestionPaletteProps) {
  return (
    <aside aria-labelledby="palette-title" className="rounded-3xl border border-border bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-start justify-between gap-3"><div><h2 id="palette-title" className="text-base font-bold text-foreground">Question palette</h2><p className="mt-1 text-sm text-muted-foreground">Choose a question to navigate</p></div><div className="grid size-9 place-items-center rounded-xl bg-primary-light text-primary"><LayoutGrid aria-hidden="true" className="size-4" /></div></div>
      <div className="mt-6 grid grid-cols-5 gap-2.5 lg:grid-cols-4 xl:grid-cols-5">{Array.from({ length: totalQuestions }, (_, index) => { const number = index + 1; const active = number === currentQuestion; const state = questionStates[number] ?? "not-visited"; return <button key={number} type="button" onClick={() => onQuestionSelect(number)} aria-current={active ? "step" : undefined} aria-label={`Go to question ${number}: ${state.replaceAll("-", " ")}`} className={cn("aspect-square rounded-xl border text-sm font-bold outline-none transition-all hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-primary/15", stateStyles[state], active && "border-primary bg-primary text-white shadow-md shadow-primary/20 ring-2 ring-primary/20 ring-offset-2")}>{number}</button>; })}</div>
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-5 text-xs font-medium text-muted-foreground"><span className="flex items-center gap-2"><span className="size-3 rounded bg-primary" />Current</span><span className="flex items-center gap-2"><span className="size-3 rounded border border-border bg-white" />Not visited</span><span className="flex items-center gap-2"><span className="size-3 rounded bg-slate-300" />Visited</span><span className="flex items-center gap-2"><span className="size-3 rounded bg-emerald-600" />Answered</span><span className="flex items-center gap-2"><span className="size-3 rounded bg-violet-600" />Review</span></div>
    </aside>
  );
}

