"use client";

import { motion } from "framer-motion";
import { Check, CircleDashed, Lightbulb, X } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import type { QuestionScore } from "@/shared/lib/scoring";
import type { Question } from "@/shared/types/question";

interface ReviewQuestionCardProps { question: Question; result: QuestionScore; index: number }

export function ReviewQuestionCard({ question, result, index }: ReviewQuestionCardProps) {
  const outcomeLabel = result.outcome === "correct" ? "Correct" : result.outcome === "wrong" ? "Wrong" : "Skipped";
  const OutcomeIcon = result.outcome === "correct" ? Check : result.outcome === "wrong" ? X : CircleDashed;
  return (
    <motion.article id={`review-question-${question.id}`} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.25, delay: Math.min(index * 0.025, 0.15) }} className="scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-white shadow-card">
      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3"><span className="rounded-lg bg-primary-light px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-primary">Question {question.id}</span><span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold", result.outcome === "correct" && "bg-emerald-50 text-emerald-700", result.outcome === "wrong" && "bg-red-50 text-red-700", result.outcome === "skipped" && "bg-slate-100 text-slate-600")}><OutcomeIcon aria-hidden="true" className="size-3.5" />{outcomeLabel}</span></div>
        <h3 className="mt-5 text-lg font-semibold leading-8 tracking-[-0.015em] text-foreground sm:text-xl">{question.question}</h3>
        <div className="mt-6 grid gap-3">{question.options.map((option, optionIndex) => { const isCorrect = optionIndex === result.correctOption; const isWrongSelection = optionIndex === result.selectedOption && !isCorrect; return <div key={option} className={cn("flex items-center gap-3 rounded-2xl border p-4", isCorrect && "border-emerald-300 bg-emerald-50", isWrongSelection && "border-red-300 bg-red-50", !isCorrect && !isWrongSelection && "border-border bg-slate-50/60")}><span className={cn("grid size-9 shrink-0 place-items-center rounded-xl border text-sm font-bold", isCorrect && "border-emerald-600 bg-emerald-600 text-white", isWrongSelection && "border-red-600 bg-red-600 text-white", !isCorrect && !isWrongSelection && "border-slate-200 bg-white text-muted-foreground")}>{isCorrect ? <Check aria-hidden="true" className="size-4" /> : isWrongSelection ? <X aria-hidden="true" className="size-4" /> : String.fromCharCode(65 + optionIndex)}</span><span className={cn("text-sm font-medium sm:text-base", isCorrect && "text-emerald-900", isWrongSelection && "text-red-900", !isCorrect && !isWrongSelection && "text-foreground")}>{option}</span></div>; })}</div>
        <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2"><div className="rounded-xl bg-slate-50 px-4 py-3"><span className="text-muted-foreground">Your answer: </span><strong className={cn(result.outcome === "correct" && "text-emerald-700", result.outcome === "wrong" && "text-red-700", result.outcome === "skipped" && "text-slate-600")}>{result.selectedOption === undefined ? "Not answered" : question.options[result.selectedOption]}</strong></div><div className="rounded-xl bg-emerald-50 px-4 py-3"><span className="text-emerald-700">Correct answer: </span><strong className="text-emerald-900">{question.options[result.correctOption]}</strong></div></div>
      </div>
      <div className="border-t border-border bg-amber-50/60 p-5 sm:p-7"><div className="flex gap-3"><div className="grid size-9 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-700"><Lightbulb aria-hidden="true" className="size-4" /></div><div><h4 className="text-sm font-bold text-amber-950">Explanation</h4><p className="mt-2 whitespace-pre-line text-sm leading-6 text-amber-950/75">{question.explanation}</p></div></div></div>
    </motion.article>
  );
}

