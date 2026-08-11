import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import type { KnapsackResult } from "@/types";
import { formatNumber, formatMs } from "@/lib/utils";

export function Receipt({ result, animated = true }: { result: KnapsackResult; animated?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-sm">
      <div className="rounded-t-lg bg-paper-raised px-6 pb-6 pt-7 shadow-float dark:bg-paper-raised-dark">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-market text-paper-raised dark:bg-market-dark dark:text-ink">
            <ShoppingCart className="h-5 w-5" />
          </span>
          <p className="mt-2 font-display text-lg font-semibold tracking-tight">CartLogic Market</p>
          <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft dark:text-ink-soft-dark">
            Optimal Cart Receipt
          </p>
        </div>

        <div className="my-4 border-t border-dashed border-line dark:border-line-dark" />

        <div className="space-y-2 font-mono text-xs">
          {result.selected.length === 0 && (
            <p className="text-center text-ink-soft dark:text-ink-soft-dark">— cart is empty —</p>
          )}
          {result.selected.map((item, i) => (
            <motion.div
              key={item.product.id}
              initial={animated ? { opacity: 0, x: -8 } : undefined}
              animate={animated ? { opacity: 1, x: 0 } : undefined}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              className="flex items-center justify-between gap-2"
            >
              <span className="truncate">
                {item.product.emoji} {item.product.name} ×{item.quantity}
              </span>
              <span className="shrink-0">৳{formatNumber(item.totalProfit)}</span>
            </motion.div>
          ))}
        </div>

        <div className="my-4 border-t border-dashed border-line dark:border-line-dark" />

        <div className="space-y-1.5 font-mono text-xs text-ink-soft dark:text-ink-soft-dark">
          <div className="flex justify-between">
            <span>Weight used</span>
            <span>{formatNumber(result.totalWeightUsed)} / {formatNumber(result.capacity)} kg</span>
          </div>
          <div className="flex justify-between">
            <span>Capacity used</span>
            <span>{formatNumber(result.capacityUsedPercent)}%</span>
          </div>
          <div className="flex justify-between">
            <span>Execution time</span>
            <span>{formatMs(result.executionTimeMs)}</span>
          </div>
        </div>

        <div className="my-4 border-t border-dashed border-line dark:border-line-dark" />

        <div className="flex items-center justify-between font-mono text-base font-bold">
          <span>MAX PROFIT (৳)</span>
          <span className="text-market-deep dark:text-market-dark">৳{formatNumber(result.maxProfit)}</span>
        </div>
      </div>
      <div className="tear-edge h-4 w-full bg-paper-raised dark:bg-paper-raised-dark" />
    </div>
  );
}
