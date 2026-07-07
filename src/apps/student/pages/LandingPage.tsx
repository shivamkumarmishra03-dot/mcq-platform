"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, BarChart3, FileUp, Play, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { questionRepository } from "@/shared/repository/questionRepository";
import { generateRandomTest } from "@/shared/lib/testGenerator";
import { useTestStore } from "@/shared/store/testStore";

export default function LandingPage() {
  const router = useRouter();
  const startTest = useTestStore((state) => state.startTest);
  const activeQuestionIds = useTestStore((state) => state.activeQuestionIds);
  const submitted = useTestStore((state) => state.submitted);
  const questions = questionRepository.getAllQuestions();
  const canResume = activeQuestionIds.length > 0 && !submitted;

  const startPractice = () => {
    if (questions.length === 0) { router.push("/admin/upload"); return; }
    const generated = generateRandomTest(Math.min(10, questions.length));
    startTest(generated.map(({ id }) => id));
    router.push("/test");
  };

  return (
    <main className="overflow-hidden bg-app">
      <section className="relative mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
        <div><div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary-light px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-primary"><Sparkles aria-hidden="true" className="size-3.5" />Focused preparation, measurable progress</div><h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">A calmer, sharper way to prepare for BPSC.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">Build focused tests from your question bank, practise in a real CBT environment, and learn from every response.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><Button size="lg" onClick={startPractice}><Play />Start Practice</Button><Button size="lg" variant="secondary" asChild><Link href="/admin/upload"><FileUp />Upload Question Bank</Link></Button></div><div className="mt-3 flex flex-col gap-3 sm:flex-row"><Button variant="ghost" disabled={!canResume} onClick={() => router.push("/test")}><RotateCcw />Resume Last Test</Button><Button variant="ghost" asChild><Link href="/dashboard"><BarChart3 />View Dashboard<ArrowRight /></Link></Button></div></div>
        <div className="relative"><div className="absolute -inset-16 -z-10 rounded-full bg-blue-200/40 blur-3xl" /><div className="rounded-[2rem] border border-white/80 bg-white p-5 shadow-[0_30px_80px_-35px_rgba(37,99,235,0.35)] sm:p-7"><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Practice readiness</p><p className="mt-2 text-2xl font-bold text-foreground">Your exam workspace</p></div><div className="grid size-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-600"><ShieldCheck aria-hidden="true" className="size-6" /></div></div><div className="mt-7 grid grid-cols-2 gap-4"><div className="rounded-2xl bg-slate-50 p-5"><p className="text-sm text-muted-foreground">Question bank</p><p className="mt-2 text-3xl font-bold text-foreground">{questions.length}</p></div><div className="rounded-2xl bg-primary p-5 text-white"><p className="text-sm text-blue-100">Test modes</p><p className="mt-2 text-3xl font-bold">3</p></div></div><div className="mt-4 space-y-3">{["Real exam navigation and timer", "Topic and difficulty test generation", "Detailed scoring and explanations"].map((feature) => <div key={feature} className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-foreground"><span className="size-2 rounded-full bg-emerald-500" />{feature}</div>)}</div></div></div>
      </section>
    </main>
  );
}

