"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronLeft, RotateCcw } from "lucide-react";
import { ResultSummary } from "@/apps/student/components/ResultSummary";
import { ReviewQuestionCard } from "@/apps/student/components/ReviewQuestionCard";
import { Button } from "@/shared/components/ui/button";
import { questionRepository } from "@/shared/repository/questionRepository";
import { calculateScore, UPSC_PRELIMS_SCORING, type ReviewOutcome } from "@/shared/lib/scoring";
import { cn } from "@/shared/utils/cn";
import { useTestStore } from "@/shared/store/testStore";

type ResultFilter = "all" | ReviewOutcome;

export default function ResultPage() {
  const router = useRouter();
  const [filter, setFilter] = useState<ResultFilter>("all");
  const activeQuestionIds = useTestStore((state) => state.activeQuestionIds);
  const questions = useMemo(() => questionRepository.getQuestionsByIds(activeQuestionIds), [activeQuestionIds]);
  const answers = useTestStore((state) => state.answers);
  const submitted = useTestStore((state) => state.submitted);
  const hasHydrated = useTestStore((state) => state.hasHydrated);
  const recordTestResult = useTestStore((state) => state.recordTestResult);
  const startTest = useTestStore((state) => state.startTest);
  const result = useMemo(() => calculateScore(questions, answers, UPSC_PRELIMS_SCORING), [answers]);
  const filteredQuestions = useMemo(() => questions.filter((question) => filter === "all" || result.questionScores.find(({ questionId }) => questionId === question.id)?.outcome === filter), [filter, result.questionScores]);
  const filters: Array<{ value: ResultFilter; label: string; count: number }> = [
    { value: "all", label: "All", count: result.totalQuestions },
    { value: "correct", label: "Correct", count: result.correct },
    { value: "wrong", label: "Wrong", count: result.wrong },
    { value: "skipped", label: "Skipped", count: result.skipped },
  ];

  useEffect(() => {
    if (hasHydrated && !submitted) router.replace("/dashboard");
  }, [hasHydrated, router, submitted]);

  useEffect(() => {
    if (!hasHydrated || !submitted || questions.length === 0) return;
    recordTestResult({ totalQuestions: result.totalQuestions, attempted: result.attempted, accuracy: result.accuracy, score: result.score });
  }, [hasHydrated, questions.length, recordTestResult, result.accuracy, result.attempted, result.score, result.totalQuestions, submitted]);

  if (!hasHydrated || !submitted) {
    return <main className="grid min-h-screen place-items-center bg-app"><div className="flex items-center gap-3 text-sm font-semibold text-muted-foreground"><span className="size-5 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />Preparing your result…</div></main>;
  }

  const wrongQuestionIds = result.questionScores.filter(({ outcome }) => outcome === "wrong").map(({ questionId }) => questionId);
  const retakeWrongQuestions = () => {
    if (wrongQuestionIds.length === 0) return;
    startTest(wrongQuestionIds);
    router.push("/test");
  };

  return (
    <div className="min-h-screen bg-app">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="mb-8"><div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between"><div><div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-emerald-600"><CheckCircle2 aria-hidden="true" className="size-4" />Test submitted successfully</div><h1 className="mt-3 text-3xl font-bold tracking-[-0.035em] text-foreground sm:text-4xl">Your performance, at a glance.</h1><p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">Review your score and examine every response with its correct answer and explanation.</p></div><div className="flex flex-col gap-2 sm:flex-row"><Button variant="secondary" onClick={() => router.push("/dashboard")}><ChevronLeft />Return to Dashboard</Button><Button onClick={retakeWrongQuestions} disabled={wrongQuestionIds.length === 0}><RotateCcw />Retake Wrong Questions</Button></div></div></motion.div>

        <ResultSummary result={result} />

        <section aria-labelledby="review-heading" className="mt-10">
          <div className="flex flex-col gap-5 rounded-3xl border border-border bg-white p-5 shadow-card sm:p-6">
            <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Detailed analysis</p><h2 id="review-heading" className="mt-2 text-2xl font-bold tracking-[-0.025em] text-foreground">Question Review</h2></div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter reviewed questions">{filters.map((item) => <button key={item.value} type="button" role="tab" aria-selected={filter === item.value} onClick={() => setFilter(item.value)} className={cn("rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15", filter === item.value ? "bg-primary text-white shadow-sm" : "border border-border bg-white text-muted-foreground hover:bg-slate-50 hover:text-foreground")}>{item.label}<span className={cn("ml-2 rounded-md px-1.5 py-0.5 text-xs", filter === item.value ? "bg-white/20" : "bg-slate-100")}>{item.count}</span></button>)}</div>
            <AnimatePresence mode="wait"><motion.div key={filter} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.16 }}><p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Jump to question</p><nav aria-label="Reviewed question navigation" className="flex flex-wrap gap-2">{filteredQuestions.map((question) => <a key={question.id} href={`#review-question-${question.id}`} className="grid size-9 place-items-center rounded-lg border border-border bg-white text-xs font-bold text-muted-foreground transition-colors hover:border-primary/30 hover:bg-primary-light hover:text-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15">{question.id}</a>)}</nav></motion.div></AnimatePresence>
          </div>

          <div className="mt-5 grid gap-5">
            <AnimatePresence mode="popLayout">{filteredQuestions.map((question, index) => { const questionResult = result.questionScores.find(({ questionId }) => questionId === question.id); if (!questionResult) return null; return <ReviewQuestionCard key={question.id} question={question} result={questionResult} index={index} />; })}</AnimatePresence>
          </div>
        </section>
      </main>
    </div>
  );
}

