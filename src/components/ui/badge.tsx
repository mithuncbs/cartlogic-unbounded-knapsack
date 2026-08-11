import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "mango" | "tomato" | "outline";
}) {
  const variants: Record<string, string> = {
    default: "bg-market-soft text-market-deep dark:bg-market-soft-dark dark:text-market-dark",
    mango: "bg-mango-soft text-mango dark:bg-mango-soft-dark dark:text-mango-dark",
    tomato: "bg-tomato-soft text-tomato dark:bg-tomato-soft-dark dark:text-tomato-dark",
    outline: "border border-line text-ink-soft dark:border-line-dark dark:text-ink-soft-dark",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-pill px-2.5 py-1 text-xs font-semibold",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        "h-11 rounded-xl border border-line bg-paper px-3 text-sm text-ink transition-colors focus:border-market focus:outline-none",
        "dark:border-line-dark dark:bg-paper-dark dark:text-ink-dark dark:focus:border-market-dark",
        className
      )}
      {...props}
    >
      {children}
    </select>
  )
);
Select.displayName = "Select";
