"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BarChart3, BookOpenCheck, BrainCircuit, FileUp, Gauge, Play, RotateCcw, Sparkles, Tags } from "lucide-react";
import { AppSkeleton } from "@/shared/components/AppSkeleton";
import { EmptyQuestionBank } from "@/shared/components/EmptyQuestionBank";
import { Button } from "@/shared/components/ui/button";
import { questionRepository } from "@/shared/repository/questionRepository";
import { generateCustomTest, generateRandomTest, generateTopicTest } from "@/shared/lib/testGenerator";
import { cn } from "@/shared/utils/cn";
import { useTestStore } from "@/shared/store/testStore";
import type { QuestionDifficulty } from "@/shared/types/question";

type GenerationMode = "random" | "topic" | "difficulty";

export default function DashboardPage() {
  const router = useRouter();
  const [mode, setMode] = useState<GenerationMode>("random");
  const [count, setCount] = useState(10);
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState<QuestionDifficulty>("easy");
  const [generationError, setGenerationError] = useState<string | null>(null);
  const questions = useMemo(() => questionRepository.getAllQuestions(), []);
  const subjects = useMemo(() => [...new Set(questions.flatMap(({ tags }) => tags))].sort(), [questions]);
  const hasHydrated = useTestStore((state) => state.hasHydrated);
  const activeQuestionIds = useTestStore((state) => state.activeQuestionIds);
  const submitted = useTestStore((state) => state.submitted);
  const testHistory = useTestStore((state) => state.testHistory);
  const startTest = useTestStore((state) => state.startTest);
  const averageAccuracy = testHistory.length === 0 ? 0 : testHistory.reduce((sum, test) => sum + test.accuracy, 0) / testHistory.length;
  const canContinue = activeQuestionIds.length > 0 && !submitted;

  const generateTest = () => {
    const generated = mode === "random"
      ? generateRandomTest(count)
      : mode === "topic"
        ? generateTopicTest(topic, count)
        : generateCustomTest({ difficulty, count, randomize: true });
    if (generated.length === 0) { setGenerationError("No questions match those criteria. Try another selection."); return; }
    setGenerationError(null);
    startTest(generated.map(({ id }) => id));
    router.push("/test");
  };

  if (!hasHydrated) return <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"><AppSkeleton /></main>;
  if (questions.length === 0) return <main className="px-4 py-16"><EmptyQuestionBank /></main>;

  const metrics = [
    { label: "Total Questions", value: questions.length, icon: BookOpenCheck, color: "bg-blue-50 text-blue-600" },
    { label: "Available Subjects", value: subjects.length, icon: Tags, color: "bg-violet-50 text-violet-600" },
    { label: "Tests Taken", value: testHistory.length, icon: BarChart3, color: "bg-emerald-50 text-emerald-600" },
    { label: "Average Accuracy", value: `${averageAccuracy.toFixed(1)}%`, icon: Gauge, color: "bg-amber-50 text-amber-600" },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Student Dashboard</p><h1 className="mt-3 text-3xl font-bold tracking-[-0.035em] text-foreground sm:text-4xl">Ready for the next one?</h1><p className="mt-3 text-base text-muted-foreground">Your question bank, practice sessions, and progress in one place.</p></div>{canContinue && <Button variant="secondary" onClick={() => router.push("/test")}><RotateCcw />Continue Last Test</Button>}</div>

      <section aria-label="Question bank statistics" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{metrics.map((metric) => <article key={metric.label} className="rounded-2xl border border-border bg-white p-5 shadow-card"><div className="flex items-center justify-between"><div><p className="text-sm font-medium text-muted-foreground">{metric.label}</p><p className="mt-2 text-3xl font-bold tracking-[-0.03em] text-foreground">{metric.value}</p></div><div className={cn("grid size-11 place-items-center rounded-2xl", metric.color)}><metric.icon aria-hidden="true" className="size-5" /></div></div></article>)}</section>

      <section id="generate-test" aria-labelledby="generate-heading" className="mt-8 scroll-mt-24 rounded-3xl border border-border bg-white p-5 shadow-card sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between"><div><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-primary"><Sparkles aria-hidden="true" className="size-4" />Practice Builder</div><h2 id="generate-heading" className="mt-2 text-2xl font-bold tracking-[-0.025em] text-foreground">Generate New Test</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Choose how you want the repository to assemble this session.</p></div><Button variant="secondary" asChild><Link href="/admin/upload"><FileUp />Upload More Questions</Link></Button></div>

        <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_0.7fr]">
          <div><p className="mb-3 text-sm font-bold text-foreground">Test type</p><div className="grid gap-3 sm:grid-cols-3">{([[
            "random", "Random", "A balanced mix from the bank"], ["topic", "Topic-wise", "Focus on a selected subject"], ["difficulty", "Difficulty", "Practise at a chosen level"]] as const).map(([value, label, description]) => <button key={value} type="button" onClick={() => setMode(value)} aria-pressed={mode === value} className={cn("rounded-2xl border p-4 text-left outline-none transition-all focus-visible:ring-4 focus-visible:ring-primary/15", mode === value ? "border-primary bg-primary-light shadow-sm" : "border-border bg-white hover:border-primary/30 hover:bg-slate-50")}><BrainCircuit aria-hidden="true" className={cn("size-5", mode === value ? "text-primary" : "text-muted-foreground")} /><span className="mt-3 block text-sm font-bold text-foreground">{label}</span><span className="mt-1 block text-xs leading-5 text-muted-foreground">{description}</span></button>)}</div></div>

          <div className="rounded-2xl bg-slate-50 p-5"><label htmlFor="question-count" className="text-sm font-bold text-foreground">Number of Questions</label><div id="question-count" className="mt-3 grid grid-cols-4 gap-2">{[10, 20, 50, 100].map((value) => <button key={value} type="button" onClick={() => setCount(value)} aria-pressed={count === value} className={cn("h-10 rounded-xl border text-sm font-bold transition-colors", count === value ? "border-primary bg-primary text-white" : "border-border bg-white text-muted-foreground hover:border-primary/30 hover:text-primary")}>{value}</button>)}</div>
            {mode === "topic" && <div className="mt-5"><label htmlFor="topic" className="text-sm font-bold text-foreground">Topic</label><select id="topic" value={topic} onChange={(event) => setTopic(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-border bg-white px-3 text-sm text-foreground outline-none focus:ring-4 focus:ring-primary/15"><option value="">Select a topic</option>{subjects.map((subject) => <option key={subject}>{subject}</option>)}</select></div>}
            {mode === "difficulty" && <div className="mt-5"><label htmlFor="difficulty" className="text-sm font-bold text-foreground">Difficulty</label><select id="difficulty" value={difficulty} onChange={(event) => setDifficulty(event.target.value as QuestionDifficulty)} className="mt-2 h-11 w-full rounded-xl border border-border bg-white px-3 text-sm capitalize text-foreground outline-none focus:ring-4 focus:ring-primary/15">{["easy", "medium", "hard"].map((level) => <option key={level} value={level}>{level}</option>)}</select></div>}
            {generationError && <p role="alert" className="mt-4 text-sm font-semibold text-red-600">{generationError}</p>}<Button onClick={generateTest} disabled={mode === "topic" && !topic} className="mt-5 w-full"><Play />Generate & Start Test</Button></div>
        </div>
      </section>
    </main>
  );
}

