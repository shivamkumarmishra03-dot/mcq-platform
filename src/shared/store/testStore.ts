import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { browserStorage, TEST_SESSION_STORAGE_KEY } from "@/shared/lib/storage";

export const DEFAULT_TEST_DURATION_SECONDS = 2 * 60 * 60;

export type QuestionState =
  | "not-visited"
  | "visited"
  | "answered"
  | "marked-for-review"
  | "answered-and-marked-for-review";

export interface TestHistoryEntry {
  testId: string;
  completedAt: string;
  totalQuestions: number;
  attempted: number;
  accuracy: number;
  score: number;
}

interface TestState {
  currentIndex: number;
  activeQuestionIds: number[];
  currentTestId: string | null;
  testHistory: TestHistoryEntry[];
  answers: Record<number, number>;
  visitedQuestionIds: Record<number, true>;
  reviewQuestionIds: Record<number, true>;
  remainingSeconds: number;
  submitted: boolean;
  hasHydrated: boolean;
  initialize: (totalQuestions: number) => void;
  startTest: (questionIds: readonly number[]) => void;
  goToQuestion: (index: number, totalQuestions: number) => void;
  goPrevious: (totalQuestions: number) => void;
  goNext: (totalQuestions: number) => void;
  selectAnswer: (questionId: number, optionIndex: number) => void;
  clearAnswer: (questionId: number) => void;
  toggleReview: (questionId: number) => void;
  setRemainingSeconds: (seconds: number) => void;
  submitTest: () => void;
  recordTestResult: (result: Omit<TestHistoryEntry, "testId" | "completedAt">) => void;
  setHasHydrated: (hasHydrated: boolean) => void;
}

function markVisited(visited: Record<number, true>, questionId: number) {
  return { ...visited, [questionId]: true as const };
}

export const useTestStore = create<TestState>()(
  persist(
    (set, get) => ({
      currentIndex: 0,
      activeQuestionIds: [],
      currentTestId: null,
      testHistory: [],
      answers: {},
      visitedQuestionIds: {},
      reviewQuestionIds: {},
      remainingSeconds: DEFAULT_TEST_DURATION_SECONDS,
      submitted: false,
      hasHydrated: false,
      initialize: (totalQuestions) => {
        if (totalQuestions <= 0) return;
        const safeIndex = Math.min(Math.max(get().currentIndex, 0), totalQuestions - 1);
        const questionId = get().activeQuestionIds[safeIndex] ?? safeIndex + 1;
        set((state) => ({
          currentIndex: safeIndex,
          visitedQuestionIds: markVisited(state.visitedQuestionIds, questionId),
        }));
      },
      startTest: (questionIds) => {
        const activeQuestionIds = [...new Set(questionIds)];
        const firstQuestionId = activeQuestionIds[0];
        set({
          currentIndex: 0,
          activeQuestionIds,
          currentTestId: activeQuestionIds.length === 0 ? null : `test-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          answers: {},
          visitedQuestionIds: firstQuestionId === undefined ? {} : { [firstQuestionId]: true },
          reviewQuestionIds: {},
          remainingSeconds: DEFAULT_TEST_DURATION_SECONDS,
          submitted: false,
        });
      },
      goToQuestion: (index, totalQuestions) => {
        const safeIndex = Math.min(Math.max(index, 0), totalQuestions - 1);
        const questionId = get().activeQuestionIds[safeIndex] ?? safeIndex + 1;
        set((state) => ({
          currentIndex: safeIndex,
          visitedQuestionIds: markVisited(state.visitedQuestionIds, questionId),
        }));
      },
      goPrevious: (totalQuestions) => get().goToQuestion(get().currentIndex - 1, totalQuestions),
      goNext: (totalQuestions) => get().goToQuestion(get().currentIndex + 1, totalQuestions),
      selectAnswer: (questionId, optionIndex) =>
        set((state) => ({
          answers: { ...state.answers, [questionId]: optionIndex },
          visitedQuestionIds: markVisited(state.visitedQuestionIds, questionId),
        })),
      clearAnswer: (questionId) =>
        set((state) => {
          const answers = { ...state.answers };
          delete answers[questionId];
          return { answers };
        }),
      toggleReview: (questionId) =>
        set((state) => {
          const reviewQuestionIds = { ...state.reviewQuestionIds };
          if (reviewQuestionIds[questionId]) delete reviewQuestionIds[questionId];
          else reviewQuestionIds[questionId] = true;
          return {
            reviewQuestionIds,
            visitedQuestionIds: markVisited(state.visitedQuestionIds, questionId),
          };
        }),
      setRemainingSeconds: (seconds) => set({ remainingSeconds: Math.max(0, seconds) }),
      submitTest: () => set({ submitted: true }),
      recordTestResult: (result) => set((state) => {
        if (!state.currentTestId || state.testHistory.some(({ testId }) => testId === state.currentTestId)) return state;
        return { testHistory: [...state.testHistory, { ...result, testId: state.currentTestId, completedAt: new Date().toISOString() }] };
      }),
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
    }),
    {
      name: TEST_SESSION_STORAGE_KEY,
      storage: createJSONStorage(() => browserStorage),
      partialize: ({ currentIndex, activeQuestionIds, currentTestId, testHistory, answers, visitedQuestionIds, reviewQuestionIds, remainingSeconds, submitted }) => ({
        currentIndex,
        activeQuestionIds,
        currentTestId,
        testHistory,
        answers,
        visitedQuestionIds,
        reviewQuestionIds,
        remainingSeconds,
        submitted,
      }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    },
  ),
);

export function getQuestionState(
  questionId: number,
  answers: Record<number, number>,
  visitedQuestionIds: Record<number, true>,
  reviewQuestionIds: Record<number, true>,
): QuestionState {
  const answered = answers[questionId] !== undefined;
  const marked = Boolean(reviewQuestionIds[questionId]);
  if (answered && marked) return "answered-and-marked-for-review";
  if (marked) return "marked-for-review";
  if (answered) return "answered";
  if (visitedQuestionIds[questionId]) return "visited";
  return "not-visited";
}

