export interface ScoringQuestion {
  id: number;
  correctOption: number;
}

export interface ScoringConfig {
  marksForCorrectAnswer: number;
  marksForWrongAnswer: number;
}

export type ReviewOutcome = "correct" | "wrong" | "skipped";

export interface QuestionScore {
  questionId: number;
  selectedOption?: number;
  correctOption: number;
  outcome: ReviewOutcome;
  marksAwarded: number;
}

export interface ScoreResult {
  totalQuestions: number;
  attempted: number;
  correct: number;
  wrong: number;
  skipped: number;
  accuracy: number;
  score: number;
  maximumScore: number;
  questionScores: QuestionScore[];
}

export const UPSC_PRELIMS_SCORING: ScoringConfig = {
  marksForCorrectAnswer: 2,
  marksForWrongAnswer: -(2 / 3),
};

export function calculateScore(
  questions: readonly ScoringQuestion[],
  answers: Readonly<Record<number, number>>,
  config: ScoringConfig,
): ScoreResult {
  const questionScores = questions.map<QuestionScore>((question) => {
    const selectedOption = answers[question.id];
    if (selectedOption === undefined) {
      return { questionId: question.id, correctOption: question.correctOption, outcome: "skipped", marksAwarded: 0 };
    }
    const correct = selectedOption === question.correctOption;
    return {
      questionId: question.id,
      selectedOption,
      correctOption: question.correctOption,
      outcome: correct ? "correct" : "wrong",
      marksAwarded: correct ? config.marksForCorrectAnswer : config.marksForWrongAnswer,
    };
  });
  const correct = questionScores.filter(({ outcome }) => outcome === "correct").length;
  const wrong = questionScores.filter(({ outcome }) => outcome === "wrong").length;
  const skipped = questionScores.filter(({ outcome }) => outcome === "skipped").length;
  const attempted = correct + wrong;

  return {
    totalQuestions: questions.length,
    attempted,
    correct,
    wrong,
    skipped,
    accuracy: attempted === 0 ? 0 : (correct / attempted) * 100,
    score: questionScores.reduce((total, question) => total + question.marksAwarded, 0),
    maximumScore: questions.length * config.marksForCorrectAnswer,
    questionScores,
  };
}
