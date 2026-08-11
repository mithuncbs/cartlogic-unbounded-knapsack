import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-11 w-full rounded-xl border border-line bg-paper px-4 text-sm text-ink placeholder:text-ink-soft/60 transition-colors",
        "focus:border-market focus:outline-none",
        "dark:border-line-dark dark:bg-paper-dark dark:text-ink-dark dark:placeholder:text-ink-soft-dark/60 dark:focus:border-market-dark",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 transition-colors",
        "focus:border-market focus:outline-none",
        "dark:border-line-dark dark:bg-paper-dark dark:text-ink-dark dark:placeholder:text-ink-soft-dark/60 dark:focus:border-market-dark",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";

export const Label = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-ink-soft-dark",
        className
      )}
      {...props}
    />
  )
);
Label.displayName = "Label";
