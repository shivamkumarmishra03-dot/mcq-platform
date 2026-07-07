import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/shared/utils/cn";

interface OptionButtonProps { label: string; text: string; selected: boolean; onSelect: () => void }

export function OptionButton({ label, text, selected, onSelect }: OptionButtonProps) {
  return (
    <motion.button type="button" whileHover={{ y: -2 }} whileTap={{ scale: 0.995 }} onClick={onSelect} aria-pressed={selected} className={cn("group flex w-full items-center gap-4 rounded-2xl border p-4 text-left outline-none transition-[border-color,background-color,box-shadow] duration-200 focus-visible:ring-4 focus-visible:ring-primary/15 sm:p-5", selected ? "border-primary bg-primary-light shadow-[0_8px_24px_-18px_rgba(37,99,235,0.75)]" : "border-border bg-white hover:border-primary/35 hover:shadow-md")}>
      <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl border text-sm font-bold transition-colors", selected ? "border-primary bg-primary text-white" : "border-slate-200 bg-slate-50 text-muted-foreground group-hover:border-primary/30 group-hover:text-primary")}>{selected ? <Check aria-hidden="true" className="size-4" /> : label}</span>
      <span className={cn("text-[15px] font-medium leading-6 sm:text-base", selected ? "text-primary-dark" : "text-foreground")}>{text}</span>
    </motion.button>
  );
}

