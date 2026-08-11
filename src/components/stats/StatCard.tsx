import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { NumberCounter } from "./NumberCounter";
import { cn } from "@/lib/utils";

export function StatCard({
  icon: Icon,
  label,
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  tone = "market",
  index = 0,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  tone?: "market" | "mango" | "tomato";
  index?: number;
}) {
  const toneClasses: Record<string, string> = {
    market: "bg-market-soft text-market-deep dark:bg-market-soft-dark dark:text-market-dark",
    mango: "bg-mango-soft text-mango dark:bg-mango-soft-dark dark:text-mango-dark",
    tomato: "bg-tomato-soft text-tomato dark:bg-tomato-soft-dark dark:text-tomato-dark",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
    >
      <Card className="p-5">
        <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", toneClasses[tone])}>
          <Icon className="h-5 w-5" />
        </span>
        <p className="mt-4 font-mono text-2xl font-semibold tracking-tight sm:text-3xl">
          <NumberCounter value={value} decimals={decimals} prefix={prefix} suffix={suffix} />
        </p>
        <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-ink-soft-dark">
          {label}
        </p>
      </Card>
    </motion.div>
  );
}
