"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AlertCircle, CheckCircle2, Clock3, X } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

export interface SubmissionCounts {
  answered: number;
  notAnswered: number;
  markedForReview: number;
  answeredAndMarked: number;
  notVisited: number;
}

interface SubmitDialogProps {
  open: boolean;
  counts: SubmissionCounts;
  remainingSeconds: number;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

function formatDuration(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600).toString().padStart(2, "0");
  const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
}

export function SubmitDialog({ open, counts, remainingSeconds, onOpenChange, onConfirm }: SubmitDialogProps) {
  const rows = [
    ["Answered", counts.answered],
    ["Not Answered", counts.notAnswered],
    ["Marked for Review", counts.markedForReview],
    ["Answered & Marked", counts.answeredAndMarked],
    ["Not Visited", counts.notVisited],
  ] as const;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-slate-950/45 backdrop-blur-[2px] data-[state=closed]:animate-out data-[state=open]:animate-in" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[101] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-border bg-white p-6 shadow-2xl outline-none sm:p-7">
          <div className="flex items-start gap-4">
            <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-amber-50 text-amber-600"><AlertCircle aria-hidden="true" className="size-5" /></div>
            <div className="min-w-0 flex-1">
              <Dialog.Title className="text-xl font-bold tracking-[-0.02em] text-foreground">Submit Test?</Dialog.Title>
              <Dialog.Description className="mt-1 text-sm leading-6 text-muted-foreground">Review your attempt summary before final submission.</Dialog.Description>
            </div>
            <Dialog.Close aria-label="Close submit dialog" className="grid size-9 shrink-0 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-slate-100 hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15"><X aria-hidden="true" className="size-4" /></Dialog.Close>
          </div>

          <dl className="mt-6 divide-y divide-border rounded-2xl border border-border bg-slate-50/70 px-4">
            {rows.map(([label, value]) => <div key={label} className="flex items-center justify-between py-3"><dt className="text-sm text-muted-foreground">{label}</dt><dd className="text-sm font-bold tabular-nums text-foreground">{value}</dd></div>)}
          </dl>

          <div className="mt-4 flex items-center justify-between rounded-2xl bg-primary-light px-4 py-3.5 text-primary-dark">
            <span className="flex items-center gap-2 text-sm font-semibold"><Clock3 aria-hidden="true" className="size-4" />Time Remaining</span>
            <span className="font-mono text-base font-bold tabular-nums">{formatDuration(remainingSeconds)}</span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <Dialog.Close asChild><Button variant="secondary" className="w-full">Cancel</Button></Dialog.Close>
            <Button onClick={onConfirm} className="w-full"><CheckCircle2 />Submit Test</Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

