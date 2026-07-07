"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ClipboardList } from "lucide-react";
import { SubmitDialog, type SubmissionCounts } from "@/apps/student/components/SubmitDialog";
import { EmptyQuestionBank } from "@/shared/components/EmptyQuestionBank";
import { Button } from "@/shared/components/ui/button";
import { Header } from "@/apps/student/components/test/Header";
import { NavigationButtons } from "@/apps/student/components/test/NavigationButtons";
import { QuestionCard } from "@/apps/student/components/test/QuestionCard";
import { QuestionPalette } from "@/apps/student/components/test/QuestionPalette";
import { useKeyboardShortcuts } from "@/shared/hooks/useKeyboardShortcuts";
import { questionRepository } from "@/shared/repository/questionRepository";
import { getQuestionState, useTestStore, type QuestionState } from "@/shared/store/testStore";

export function TestWorkspace() {
  const router = useRouter();
  const [submitDialogOpen, setSubmitDialogOpen] = useState(false);
  const activeQuestionIds = useTestStore((state) => state.activeQuestionIds);
  const repositoryQuestions = useMemo(() => questionRepository.getAllQuestions(), []);
  const questions = useMemo(() => questionRepository.getQuestionsByIds(activeQuestionIds), [activeQuestionIds]);
  const currentIndex = useTestStore((state) => state.currentIndex);
  const answers = useTestStore((state) => state.answers);
  const visitedQuestionIds = useTestStore((state) => state.visitedQuestionIds);
  const reviewQuestionIds = useTestStore((state) => state.reviewQuestionIds);
  const remainingSeconds = useTestStore((state) => state.remainingSeconds);
  const hasHydrated = useTestStore((state) => state.hasHydrated);
  const initialize = useTestStore((state) => state.initialize);
  const goToQuestion = useTestStore((state) => state.goToQuestion);
  const goPrevious = useTestStore((state) => state.goPrevious);
  const goNext = useTestStore((state) => state.goNext);
  const selectAnswer = useTestStore((state) => state.selectAnswer);
  const clearAnswer = useTestStore((state) => state.clearAnswer);
  const toggleReview = useTestStore((state) => state.toggleReview);
  const submitTest = useTestStore((state) => state.submitTest);
  const question = questions[currentIndex];
  const selectQuestion = (number: number) => goToQuestion(number - 1, questions.length);
  const selectOption = (optionIndex: number) => { if (question) selectAnswer(question.id, optionIndex); };
  const clearResponse = () => { if (question) clearAnswer(question.id); };
  const previous = () => currentIndex > 0 && goPrevious(questions.length);
  const next = () => currentIndex < questions.length - 1 && goNext(questions.length);
  const toggleCurrentReview = () => { if (question) toggleReview(question.id); };
  const questionStates = useMemo(() => Object.fromEntries(questions.map(({ id }, index) => [index + 1, getQuestionState(id, answers, visitedQuestionIds, reviewQuestionIds)])) as Record<number, QuestionState>, [answers, questions, reviewQuestionIds, visitedQuestionIds]);
  const submissionCounts = useMemo(() => Object.values(questionStates).reduce<SubmissionCounts>((counts, state) => {
    if (state === "answered") counts.answered += 1;
    else if (state === "visited") counts.notAnswered += 1;
    else if (state === "marked-for-review") counts.markedForReview += 1;
    else if (state === "answered-and-marked-for-review") counts.answeredAndMarked += 1;
    else counts.notVisited += 1;
    return counts;
  }, { answered: 0, notAnswered: 0, markedForReview: 0, answeredAndMarked: 0, notVisited: 0 }), [questionStates]);
  const shortcuts = useMemo(() => ({ onSelectOption: selectOption, onPrevious: previous, onNext: next, onToggleReview: toggleCurrentReview, onClearResponse: clearResponse }), [currentIndex, question?.id, selectAnswer, clearAnswer, toggleReview, goPrevious, goNext]);

  useEffect(() => {
    if (hasHydrated && questions.length > 0) initialize(questions.length);
  }, [hasHydrated, initialize]);

  useKeyboardShortcuts(shortcuts);

  const confirmSubmission = () => {
    submitTest();
    setSubmitDialogOpen(false);
    router.push("/result");
  };

  if (repositoryQuestions.length === 0) return <main className="min-h-screen bg-app px-4 py-16"><EmptyQuestionBank /></main>;
  if (!question) return <main className="grid min-h-screen place-items-center bg-app px-4"><section className="max-w-lg rounded-3xl border border-border bg-white p-8 text-center shadow-card"><div className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary-light text-primary"><ClipboardList aria-hidden="true" className="size-7" /></div><h1 className="mt-5 text-2xl font-bold text-foreground">No Active Test</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">Generate a test from your dashboard before opening the exam workspace.</p><Button asChild className="mt-6"><Link href="/dashboard">Generate Test</Link></Button></section></main>;

  return (
    <div className="min-h-screen bg-app">
      <Header currentQuestion={currentIndex + 1} totalQuestions={questions.length} onSubmit={() => setSubmitDialogOpen(true)} />
      <main className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <div className="mb-5 flex items-end justify-between md:hidden"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">BPSC Mock Test</p><p className="mt-1 text-sm font-semibold text-foreground">Question {currentIndex + 1} of {questions.length}</p></div><p className="text-xs text-muted-foreground">General Studies</p></div>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(260px,1fr)] xl:grid-cols-[minmax(0,7fr)_minmax(300px,3fr)]">
          <div className="min-w-0"><QuestionCard question={question} questionNumber={currentIndex + 1} selectedOption={answers[question.id]} onSelectOption={selectOption} /><NavigationButtons canGoPrevious={currentIndex > 0} canGoNext={currentIndex < questions.length - 1} markedForReview={Boolean(reviewQuestionIds[question.id])} onPrevious={previous} onNext={next} onClear={clearResponse} onToggleReview={toggleCurrentReview} /></div>
          <div className="lg:sticky lg:top-28"><QuestionPalette totalQuestions={questions.length} currentQuestion={currentIndex + 1} questionStates={questionStates} onQuestionSelect={selectQuestion} /></div>
        </div>
      </main>
      <SubmitDialog open={submitDialogOpen} counts={submissionCounts} remainingSeconds={remainingSeconds} onOpenChange={setSubmitDialogOpen} onConfirm={confirmSubmission} />
    </div>
  );
}

