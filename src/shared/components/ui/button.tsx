import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 outline-none focus-visible:ring-4 focus-visible:ring-primary/15 disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-white shadow-sm hover:bg-primary-hover hover:shadow-md",
        secondary: "border border-border bg-white text-foreground shadow-xs hover:border-primary/25 hover:bg-primary-light",
        outline: "border border-border bg-transparent text-muted-foreground hover:border-primary/30 hover:bg-slate-50 hover:text-foreground",
        ghost: "text-muted-foreground hover:bg-slate-100 hover:text-foreground",
        danger: "bg-danger text-white shadow-sm hover:bg-danger/90",
      },
      size: { default: "h-11 px-5", sm: "h-9 rounded-lg px-3.5", lg: "h-12 px-6", icon: "size-11 p-0" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean }

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };

