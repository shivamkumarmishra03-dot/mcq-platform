import { GraduationCap } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Timer } from "@/apps/student/components/test/Timer";

interface HeaderProps { currentQuestion: number; totalQuestions: number; onSubmit: () => void }

export function Header({ currentQuestion, totalQuestions, onSubmit }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-white shadow-sm"><GraduationCap aria-hidden="true" className="size-5" /></div>
          <div className="hidden min-w-0 sm:block"><p className="truncate text-sm font-bold text-foreground lg:text-base">BPSC Test Platform</p><p className="text-xs text-muted-foreground">Preliminary Examination</p></div>
        </div>
        <div className="absolute left-1/2 hidden -translate-x-1/2 text-center md:block"><p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Progress</p><p className="mt-1 text-sm font-bold text-foreground">Question {currentQuestion} <span className="font-medium text-muted-foreground">of {totalQuestions}</span></p></div>
        <div className="ml-auto flex items-center gap-2 sm:gap-3"><Timer /><Button variant="danger" size="default" className="h-11 px-3 sm:px-5" onClick={onSubmit}>Submit <span className="hidden sm:inline">test</span></Button></div>
      </div>
    </header>
  );
}

