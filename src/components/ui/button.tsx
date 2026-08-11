import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-40 active:scale-[0.97]",
  {
    variants: {
      variant: {
        primary:
          "bg-market text-paper-raised shadow-soft hover:bg-market-deep dark:bg-market-dark dark:text-ink dark:hover:bg-market-deep-dark",
        secondary:
          "bg-paper-raised text-ink border border-line hover:border-market hover:text-market dark:bg-paper-raised-dark dark:text-ink-dark dark:border-line-dark dark:hover:border-market-dark dark:hover:text-market-dark",
        ghost:
          "bg-transparent text-ink-soft hover:bg-market-soft hover:text-market dark:text-ink-soft-dark dark:hover:bg-market-soft-dark dark:hover:text-market-dark",
        mango:
          "bg-mango text-ink shadow-soft hover:brightness-95 dark:bg-mango-dark",
        danger:
          "bg-transparent text-tomato border border-tomato/30 hover:bg-tomato-soft dark:text-tomato-dark dark:border-tomato-dark/30 dark:hover:bg-tomato-soft-dark",
        link: "bg-transparent underline-offset-4 hover:underline text-market dark:text-market-dark p-0 h-auto",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6",
        lg: "h-14 px-8 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
