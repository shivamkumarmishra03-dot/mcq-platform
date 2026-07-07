"use client";

import { useEffect, useMemo, useRef } from "react";
import { useTestStore } from "@/shared/store/testStore";

function formatTime(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((value) => value.toString().padStart(2, "0")).join(":");
}

export function useTimer() {
  const remainingSeconds = useTestStore((state) => state.remainingSeconds);
  const submitted = useTestStore((state) => state.submitted);
  const hasHydrated = useTestStore((state) => state.hasHydrated);
  const setRemainingSeconds = useTestStore((state) => state.setRemainingSeconds);
  const latestRemaining = useRef(remainingSeconds);

  useEffect(() => {
    latestRemaining.current = remainingSeconds;
  }, [remainingSeconds]);

  useEffect(() => {
    if (!hasHydrated || submitted || remainingSeconds === 0) return;
    let lastTick = Date.now();
    const interval = window.setInterval(() => {
      const now = Date.now();
      const elapsedSeconds = Math.floor((now - lastTick) / 1000);
      if (elapsedSeconds < 1) return;
      lastTick += elapsedSeconds * 1000;
      setRemainingSeconds(latestRemaining.current - elapsedSeconds);
    }, 250);
    return () => window.clearInterval(interval);
  }, [hasHydrated, remainingSeconds === 0, setRemainingSeconds, submitted]);

  return useMemo(
    () => ({ remainingSeconds, formattedTime: formatTime(remainingSeconds), isPaused: submitted }),
    [remainingSeconds, submitted],
  );
}

