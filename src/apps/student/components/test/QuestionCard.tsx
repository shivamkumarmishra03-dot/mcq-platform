import { AnimatePresence, motion } from "framer-motion";
import { OptionButton } from "@/apps/student/components/test/OptionButton";
import type { Question } from "@/shared/types/question";

interface QuestionCardProps { question: Question; questionNumber?: number; selectedOption?: number; onSelectOption: (index: number) => void }

export function QuestionCard({ question, questionNumber = question.id, selectedOption, onSelectOption }: QuestionCardProps) {
  return (
    <section aria-labelledby={`question-${question.id}`} className="overflow-hidden rounded-3xl border border-border bg-white shadow-card">
      <AnimatePresence mode="wait">
        <motion.div key={question.id} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.2, ease: "easeOut" }} className="p-5 sm:p-7 lg:p-9">
          <div className="mb-5 flex items-center gap-3"><span className="rounded-lg bg-primary-light px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-primary">Question {questionNumber}</span><span className="h-px flex-1 bg-border" /></div>
          <h1 id={`question-${question.id}`} className="max-w-4xl text-lg font-semibold leading-8 tracking-[-0.015em] text-foreground sm:text-xl sm:leading-9 lg:text-[22px]">{question.question}</h1>
          <div className="mt-7 grid gap-3.5" role="group" aria-label={`Options for question ${question.id}`}>{question.options.map((option, index) => <OptionButton key={option} label={String.fromCharCode(65 + index)} text={option} selected={selectedOption === index} onSelect={() => onSelectOption(index)} />)}</div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

