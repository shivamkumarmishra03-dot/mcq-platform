import { cn } from "@/shared/utils/cn";
import type { StudioQuestionStatus } from "@/apps/studio/lib/questionViewModel";

const statusConfig: Record<StudioQuestionStatus, { label: string; className: string }> = {
  published: { label: "Published", className: "bg-emerald-50 text-emerald-700 ring-emerald-600/15" },
  draft: { label: "Draft", className: "bg-slate-100 text-slate-700 ring-slate-500/15" },
  "needs-review": { label: "Needs Review", className: "bg-amber-50 text-amber-700 ring-amber-600/15" },
  archived: { label: "Archived", className: "bg-violet-50 text-violet-700 ring-violet-600/15" },
};

export function StatusBadge({ status }: { status: StudioQuestionStatus }) {
  const config = statusConfig[status];
  return <span className={cn("inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset", config.className)}>{config.label}</span>;
}
