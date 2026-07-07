import { ArrowLeft, ArrowRight, Bookmark, RotateCcw } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

interface NavigationButtonsProps { canGoPrevious: boolean; canGoNext: boolean; markedForReview: boolean; onPrevious: () => void; onNext: () => void; onClear: () => void; onToggleReview: () => void }

export function NavigationButtons({ canGoPrevious, canGoNext, markedForReview, onPrevious, onNext, onClear, onToggleReview }: NavigationButtonsProps) {
  return (
    <nav aria-label="Question navigation" className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-border bg-white p-3 shadow-sm sm:flex sm:items-center">
      <Button variant="secondary" onClick={onPrevious} disabled={!canGoPrevious} className="w-full sm:w-auto"><ArrowLeft />Previous</Button>
      <Button variant="outline" onClick={onToggleReview} aria-pressed={markedForReview} className="w-full sm:w-auto"><Bookmark />Mark for review</Button>
      <Button variant="ghost" onClick={onClear} className="w-full sm:ml-auto sm:w-auto"><RotateCcw />Clear response</Button>
      <Button onClick={onNext} disabled={!canGoNext} className="w-full sm:w-auto">Next<ArrowRight /></Button>
    </nav>
  );
}

