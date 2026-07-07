import * as XLSX from "xlsx";
import type { Question, QuestionDifficulty } from "@/shared/types/question";

const REQUIRED_COLUMNS = [
  "Question",
  "Option A",
  "Option B",
  "Option C",
  "Option D",
  "Correct Option",
  "Explanation",
  "Tags",
  "Difficulty",
  "Image",
  "Language",
] as const;

type RequiredColumn = (typeof REQUIRED_COLUMNS)[number];

export interface ExcelValidationError {
  row: number;
  field?: string;
  message: string;
}

export interface ExcelParseResult {
  questions: Question[];
  errors: ExcelValidationError[];
  totalRows: number;
  validRows: number;
  invalidRows: number;
  sheetName: string;
}

function normalizeHeader(value: unknown) {
  return String(value ?? "").trim().toLocaleLowerCase();
}

function cellText(value: unknown) {
  return String(value ?? "").trim();
}

function parseCorrectOption(value: string) {
  const normalized = value.trim().toUpperCase().replace(/^OPTION\s+/, "");
  if (["A", "B", "C", "D"].includes(normalized)) return normalized.charCodeAt(0) - 65;
  if (["1", "2", "3", "4"].includes(normalized)) return Number(normalized) - 1;
  return undefined;
}

function parseDifficulty(value: string): QuestionDifficulty | undefined {
  const normalized = value.toLocaleLowerCase();
  return normalized === "easy" || normalized === "medium" || normalized === "hard" ? normalized : undefined;
}

function isEmptyRow(row: readonly unknown[]) {
  return row.every((cell) => cellText(cell) === "");
}

export function parseExcelQuestions(buffer: ArrayBuffer): ExcelParseResult {
  const workbook = XLSX.read(buffer, { type: "array", cellDates: false });
  const sheetName = workbook.SheetNames[0];
  if (!sheetName) throw new Error("The workbook does not contain any worksheets.");
  const worksheet = workbook.Sheets[sheetName];
  const rows: unknown[][] = XLSX.utils.sheet_to_json<unknown[]>(worksheet, { header: 1, defval: "", raw: false, blankrows: false });
  const headerRow = rows[0] ?? [];
  const headerIndexes = new Map<string, number>();
  headerRow.forEach((header, index) => headerIndexes.set(normalizeHeader(header), index));
  const errors: ExcelValidationError[] = [];

  for (const column of REQUIRED_COLUMNS) {
    if (!headerIndexes.has(normalizeHeader(column))) errors.push({ row: 1, field: column, message: `Required column "${column}" is missing.` });
  }
  if (errors.length > 0) return { questions: [], errors, totalRows: Math.max(0, rows.length - 1), validRows: 0, invalidRows: Math.max(0, rows.length - 1), sheetName };

  const dataRows = rows.slice(1).map((row, index) => ({ row, excelRow: index + 2 })).filter(({ row }) => !isEmptyRow(row));
  const idColumnIndex = headerIndexes.get("id");
  const resolvedIds = dataRows.map(({ row, excelRow }) => {
    if (idColumnIndex === undefined || cellText(row[idColumnIndex]) === "") return excelRow - 1;
    const parsed = Number(cellText(row[idColumnIndex]));
    return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : undefined;
  });
  const idCounts = new Map<number, number>();
  resolvedIds.forEach((id) => { if (id !== undefined) idCounts.set(id, (idCounts.get(id) ?? 0) + 1); });
  const questions: Question[] = [];
  let invalidRows = 0;

  const getCell = (row: readonly unknown[], column: RequiredColumn) => {
    const columnIndex = headerIndexes.get(normalizeHeader(column));
    return columnIndex === undefined ? "" : cellText(row[columnIndex]);
  };

  dataRows.forEach(({ row, excelRow }, rowIndex) => {
    const rowErrors: ExcelValidationError[] = [];
    const id = resolvedIds[rowIndex];
    if (id === undefined) rowErrors.push({ row: excelRow, field: "ID", message: "ID must be a positive whole number." });
    else if ((idCounts.get(id) ?? 0) > 1) rowErrors.push({ row: excelRow, field: "ID", message: `Duplicate ID ${id}.` });

    const question = getCell(row, "Question");
    if (!question) rowErrors.push({ row: excelRow, field: "Question", message: "Question is empty." });
    const options = (["Option A", "Option B", "Option C", "Option D"] as const).map((column) => getCell(row, column));
    options.forEach((option, optionIndex) => { if (!option) rowErrors.push({ row: excelRow, field: `Option ${String.fromCharCode(65 + optionIndex)}`, message: `Option ${String.fromCharCode(65 + optionIndex)} is missing.` }); });

    const correctOptionText = getCell(row, "Correct Option");
    const correctOption = parseCorrectOption(correctOptionText);
    if (!correctOptionText) rowErrors.push({ row: excelRow, field: "Correct Option", message: "Correct Option is missing." });
    else if (correctOption === undefined) rowErrors.push({ row: excelRow, field: "Correct Option", message: "Correct Option must be A, B, C, or D." });

    const difficultyText = getCell(row, "Difficulty");
    const difficulty = parseDifficulty(difficultyText);
    if (!difficulty) rowErrors.push({ row: excelRow, field: "Difficulty", message: "Difficulty must be Easy, Medium, or Hard." });

    if (rowErrors.length > 0 || id === undefined || correctOption === undefined || difficulty === undefined) {
      errors.push(...rowErrors);
      invalidRows += 1;
      return;
    }

    questions.push({
      id,
      question,
      options,
      correctOption,
      explanation: getCell(row, "Explanation"),
      tags: getCell(row, "Tags").split(",").map((tag) => tag.trim()).filter(Boolean),
      difficulty,
      image: getCell(row, "Image") || null,
      language: getCell(row, "Language") || "en",
    });
  });

  return { questions, errors, totalRows: dataRows.length, validRows: questions.length, invalidRows, sheetName };
}

