import type { Question, QuestionDifficulty } from "@/shared/types/question";

export type StudioQuestionStatus = "draft" | "published" | "needs-review" | "archived";

export interface StudioQuestionRecord {
  question: Question;
  subject: string;
  topic: string;
  exam: string;
  year: number;
  status: StudioQuestionStatus;
  difficulty: QuestionDifficulty;
  language: string;
}

const statuses: StudioQuestionStatus[] = ["published", "published", "draft", "needs-review", "archived"];

export function toStudioQuestionRecord(question: Question): StudioQuestionRecord {
  return {
    question,
    subject: question.tags[0] ?? "General Studies",
    topic: question.tags[1] ?? question.tags[0] ?? "General",
    exam: question.tags.some((tag) => tag.toLocaleLowerCase() === "bihar") ? "BPSC" : "General Studies",
    year: 2025 - (question.id % 5),
    status: statuses[question.id % statuses.length],
    difficulty: question.difficulty,
    language: question.language,
  };
}

export function matchesStudioSearch(record: StudioQuestionRecord, searchText: string) {
  const query = searchText.trim().toLocaleLowerCase();
  if (!query) return true;
  return [record.question.question, record.subject, record.topic, record.exam, ...record.question.tags]
    .some((value) => value.toLocaleLowerCase().includes(query));
}
