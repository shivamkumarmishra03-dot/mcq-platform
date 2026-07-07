import { questionRepository, type QuestionRepository, type TagMatchMode } from "@/shared/repository/questionRepository";
import type { Question, QuestionDifficulty } from "@/shared/types/question";

export interface CustomTestCriteria {
  questionIds?: readonly number[];
  tags?: readonly string[];
  tagMatchMode?: TagMatchMode;
  difficulty?: QuestionDifficulty;
  searchText?: string;
  count?: number;
  randomize?: boolean;
}

function limitQuestions(questions: Question[], count?: number) {
  if (count === undefined) return questions;
  if (!Number.isInteger(count) || count < 0) throw new RangeError("Test question count must be a non-negative integer.");
  return questions.slice(0, count);
}

function shuffled(questions: Question[]) {
  const result = [...questions];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
  }
  return result;
}

export function generateFullTest(repository: QuestionRepository = questionRepository) {
  return repository.getAllQuestions();
}

export function generateTopicTest(tag: string, count?: number, repository: QuestionRepository = questionRepository) {
  return limitQuestions(repository.getQuestionsByTag(tag), count);
}

export function generateRandomTest(count: number, repository: QuestionRepository = questionRepository) {
  return repository.getRandomQuestions(count);
}

export function generateCustomTest(criteria: CustomTestCriteria, repository: QuestionRepository = questionRepository) {
  const searchMatches = criteria.searchText ? new Set(repository.searchQuestions(criteria.searchText).map(({ id }) => id)) : undefined;
  const tagMatches = criteria.tags?.length ? new Set(repository.getQuestionsByTags(criteria.tags, criteria.tagMatchMode).map(({ id }) => id)) : undefined;
  let questions = (criteria.questionIds ? repository.getQuestionsByIds(criteria.questionIds) : repository.getAllQuestions()).filter((question) => {
    if (searchMatches && !searchMatches.has(question.id)) return false;
    if (tagMatches && !tagMatches.has(question.id)) return false;
    if (criteria.difficulty && question.difficulty !== criteria.difficulty) return false;
    return true;
  });
  if (criteria.randomize) questions = shuffled(questions);
  return limitQuestions(questions, criteria.count);
}

