export type QuestionDifficulty = "easy" | "medium" | "hard";

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctOption: number;
  explanation: string;
  tags: string[];
  difficulty: QuestionDifficulty;
  image: string | null;
  language: string;
}
