"use client";

import { motion } from "framer-motion";
import { BarChart3, CheckCircle2, CircleDashed, ListChecks, Percent, Target, XCircle } from "lucide-react";
import type { ScoreResult } from "@/shared/lib/scoring";
import { cn } from "@/shared/utils/cn";

interface ResultSummaryProps { result: ScoreResult }

export function ResultSummary({ result }: ResultSummaryProps) {
  const cards = [
    { label: "Total Questions", value: result.totalQuestions, icon: ListChecks, color: "text-primary", background: "bg-primary-light" },
    { label: "Attempted", value: result.attempted, icon: Target, color: "text-blue-600", background: "bg-blue-50" },
    { label: "Correct", value: result.correct, icon: CheckCircle2, color: "text-emerald-600", background: "bg-emerald-50" },
    { label: "Wrong", value: result.wrong, icon: XCircle, color: "text-red-600", background: "bg-red-50" },
    { label: "Skipped", value: result.skipped, icon: CircleDashed, color: "text-slate-600", background: "bg-slate-100" },
    { label: "Accuracy", value: `${result.accuracy.toFixed(1)}%`, icon: Percent, color: "text-violet-600", background: "bg-violet-50" },
  ];
  const attemptRate = result.totalQuestions === 0 ? 0 : (result.attempted / result.totalQuestions) * 100;
  const scoreRate = result.maximumScore === 0 ? 0 : Math.max(0, (result.score / result.maximumScore) * 100);
  const performance = [
    { label: "Attempt rate", value: attemptRate, color: "[&::-webkit-progress-value]:bg-primary [&::-moz-progress-bar]:bg-primary" },
    { label: "Accuracy", value: result.accuracy, color: "[&::-webkit-progress-value]:bg-emerald-500 [&::-moz-progress-bar]:bg-emerald-500" },
    { label: "Net score", value: scoreRate, color: "[&::-webkit-progress-value]:bg-violet-500 [&::-moz-progress-bar]:bg-violet-500" },
  ];

  return (
    <section aria-labelledby="result-summary-heading">
      <h2 id="result-summary-heading" className="sr-only">Result summary</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => <motion.article key={card.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: index * 0.035 }} className="rounded-2xl border border-border bg-white p-5 shadow-card"><div className="flex items-center justify-between"><div><p className="text-sm font-medium text-muted-foreground">{card.label}</p><p className="mt-2 text-3xl font-bold tracking-[-0.03em] text-foreground">{card.value}</p></div><div className={`grid size-11 place-items-center rounded-2xl ${card.background} ${card.color}`}><card.icon aria-hidden="true" className="size-5" /></div></div></motion.article>)}
      </div>

      <motion.article initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.2 }} className="mt-4 overflow-hidden rounded-3xl border border-border bg-white shadow-card">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex items-center gap-5 bg-primary p-6 text-white sm:p-7"><div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/15"><BarChart3 aria-hidden="true" className="size-6" /></div><div><p className="text-sm font-medium text-blue-100">Final Score</p><p className="mt-1 text-4xl font-bold tracking-[-0.04em]">{result.score.toFixed(2)} <span className="text-lg font-medium text-blue-100">/ {result.maximumScore.toFixed(0)}</span></p></div></div>
          <div className="p-6 sm:p-7"><h3 className="font-bold text-foreground">Performance Summary</h3><div className="mt-5 space-y-4">{performance.map(({ label, value, color }) => <div key={label}><div className="mb-2 flex justify-between text-sm"><span className="font-medium text-muted-foreground">{label}</span><span className="font-bold tabular-nums text-foreground">{value.toFixed(1)}%</span></div><progress aria-label={label} value={Math.min(100, value)} max={100} className={cn("block h-2 w-full overflow-hidden rounded-full bg-slate-100 [&::-webkit-progress-bar]:bg-slate-100 [&::-webkit-progress-value]:rounded-full [&::-moz-progress-bar]:rounded-full", color)} /></div>)}</div></div>
        </div>
      </motion.article>
    </section>
  );
}

