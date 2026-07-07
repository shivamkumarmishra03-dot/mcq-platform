import { questionBank } from "@/shared/repository/questionBank";
import type { Question, QuestionDifficulty } from "@/shared/types/question";

export type TagMatchMode = "any" | "all";

export interface QuestionRepository {
  getAllQuestions(): Question[];
  getQuestionById(id: number): Question | undefined;
  getQuestionsByIds(ids: readonly number[]): Question[];
  getQuestionsByTag(tag: string): Question[];
  getQuestionsByTags(tags: readonly string[], matchMode?: TagMatchMode): Question[];
  getQuestionsByDifficulty(level: QuestionDifficulty): Question[];
  searchQuestions(text: string): Question[];
  getRandomQuestions(count: number): Question[];
}

function normalize(value: string) {
  return value.trim().toLocaleLowerCase();
}

function cloneQuestion(question: Question): Question {
  return { ...question, options: [...question.options], tags: [...question.tags] };
}

export class InMemoryQuestionRepository implements QuestionRepository {
  private questions: readonly Question[] = [];
  private questionsById: ReadonlyMap<number, Question> = new Map();

  constructor(questions: readonly Question[]) {
    this.replaceQuestions(questions);
  }

  replaceQuestions(questions: readonly Question[]) {
    const ids = new Set<number>();
    this.questions = questions.map((question) => {
      if (ids.has(question.id)) throw new Error(`Duplicate question id: ${question.id}`);
      if (question.correctOption < 0 || question.correctOption >= question.options.length) throw new Error(`Invalid correct option for question ${question.id}`);
      ids.add(question.id);
      return cloneQuestion(question);
    });
    this.questionsById = new Map(this.questions.map((question) => [question.id, question]));
  }

  getAllQuestions() {
    return this.questions.map(cloneQuestion);
  }

  getQuestionById(id: number) {
    const question = this.questionsById.get(id);
    return question ? cloneQuestion(question) : undefined;
  }

  getQuestionsByIds(ids: readonly number[]) {
    const seen = new Set<number>();
    return ids.flatMap((id) => {
      if (seen.has(id)) return [];
      seen.add(id);
      const question = this.questionsById.get(id);
      return question ? [cloneQuestion(question)] : [];
    });
  }

  getQuestionsByTag(tag: string) {
    const requestedTag = normalize(tag);
    if (!requestedTag) return [];
    return this.questions.filter(({ tags }) => tags.some((candidate) => normalize(candidate) === requestedTag)).map(cloneQuestion);
  }

  getQuestionsByTags(tags: readonly string[], matchMode: TagMatchMode = "any") {
    const requestedTags = [...new Set(tags.map(normalize).filter(Boolean))];
    if (requestedTags.length === 0) return [];
    return this.questions.filter((question) => {
      const questionTags = new Set(question.tags.map(normalize));
      return matchMode === "all" ? requestedTags.every((tag) => questionTags.has(tag)) : requestedTags.some((tag) => questionTags.has(tag));
    }).map(cloneQuestion);
  }

  getQuestionsByDifficulty(level: QuestionDifficulty) {
    return this.questions.filter(({ difficulty }) => difficulty === level).map(cloneQuestion);
  }

  searchQuestions(text: string) {
    const query = normalize(text);
    if (!query) return [];
    return this.questions.filter(({ question, explanation, tags }) => [question, explanation, ...tags].some((value) => normalize(value).includes(query))).map(cloneQuestion);
  }

  getRandomQuestions(count: number) {
    if (!Number.isInteger(count) || count < 0) throw new RangeError("Random question count must be a non-negative integer.");
    const shuffled = this.getAllQuestions();
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
    }
    return shuffled.slice(0, Math.min(count, shuffled.length));
  }
}

const inMemoryQuestionRepository = new InMemoryQuestionRepository(questionBank);

export const questionRepository: QuestionRepository = inMemoryQuestionRepository;

export function replaceQuestionsInRepository(questions: readonly Question[]) {
  inMemoryQuestionRepository.replaceQuestions(questions);
}

