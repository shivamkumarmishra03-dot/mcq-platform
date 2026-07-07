import Link from "next/link";
import { DatabaseZap, Upload } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

export function EmptyQuestionBank() {
  return <section className="mx-auto max-w-xl rounded-3xl border border-border bg-white p-8 text-center shadow-card sm:p-10"><div className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary-light text-primary"><DatabaseZap aria-hidden="true" className="size-7" /></div><h1 className="mt-5 text-2xl font-bold text-foreground">No Question Bank Found</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">Upload a valid Excel question bank to generate and take a test.</p><Button asChild className="mt-6"><Link href="/admin/upload"><Upload />Upload Excel</Link></Button></section>;
}

