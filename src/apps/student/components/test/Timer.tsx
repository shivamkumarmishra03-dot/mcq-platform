import { Clock3 } from "lucide-react";
import { useTimer } from "@/shared/hooks/useTimer";

export function Timer() {
  const { formattedTime, remainingSeconds } = useTimer();
  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;
  return (
    <div aria-label={`Time remaining: ${hours} hours, ${minutes} minutes, ${seconds} seconds`} className="flex items-center gap-2.5 rounded-xl border border-border bg-slate-50 px-3.5 py-2">
      <Clock3 aria-hidden="true" className="size-4 text-primary" />
      <div className="flex flex-col leading-none">
        <span className="hidden text-[10px] font-semibold uppercase tracking-[0.13em] text-muted-foreground sm:block">Time left</span>
        <time className="font-mono text-base font-bold tabular-nums tracking-wide text-foreground sm:mt-1 sm:text-lg" dateTime={`PT${hours}H${minutes}M${seconds}S`}>{formattedTime}</time>
      </div>
    </div>
  );
}

