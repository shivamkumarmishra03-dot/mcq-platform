"use client";

import { useEffect } from "react";

interface KeyboardShortcutActions {
  onSelectOption: (optionIndex: number) => void;
  onPrevious: () => void;
  onNext: () => void;
  onToggleReview: () => void;
  onClearResponse: () => void;
}

export function useKeyboardShortcuts(actions: KeyboardShortcutActions) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.isContentEditable || target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || event.altKey || event.ctrlKey || event.metaKey) return;
      if (["1", "2", "3", "4"].includes(event.key)) actions.onSelectOption(Number(event.key) - 1);
      else if (event.key === "ArrowLeft") actions.onPrevious();
      else if (event.key === "ArrowRight") actions.onNext();
      else if (event.key.toLowerCase() === "m") actions.onToggleReview();
      else if (event.key.toLowerCase() === "c") actions.onClearResponse();
      else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [actions]);
}
