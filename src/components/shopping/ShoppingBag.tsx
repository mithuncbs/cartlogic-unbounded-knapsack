import { motion } from "framer-motion";
import { ShoppingBag as BagIcon } from "lucide-react";
import type { KnapsackResult } from "@/types";
import { formatNumber, formatWeight } from "@/lib/utils";

export function ShoppingBag({ result }: { result: KnapsackResult }) {
  const fillPercent = result.capacity > 0 ? (result.totalWeightUsed / result.capacity) * 100 : 0;

  return (
    <div className="rounded-card border border-line bg-paper-raised p-6 shadow-soft dark:border-line-dark dark:bg-paper-raised-dark">
      <div className="mb-5 flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-market text-paper-raised dark:bg-market-dark dark:text-ink">
          <BagIcon className="h-4 w-4" />
        </span>
        <div>
          <p className="font-display text-base font-semibold">Your optimized cart</p>
          <p className="text-xs text-ink-soft dark:text-ink-soft-dark">
            {formatNumber(result.totalWeightUsed)} / {formatNumber(result.capacity)} kg weight used
          </p>
        </div>
      </div>

      <div className="relative mb-5 h-3 w-full overflow-hidden rounded-full bg-market-soft dark:bg-market-soft-dark">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-market via-market to-mango dark:from-market-dark dark:via-market-dark dark:to-mango-dark"
          initial={{ width: 0 }}
          animate={{ width: `${fillPercent}%` }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {result.selected.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line px-4 py-8 text-center text-sm text-ink-soft dark:border-line-dark dark:text-ink-soft-dark">
          Nothing fits in this bag yet — try increasing capacity or adding lighter, higher-profit items.
        </p>
      ) : (
        <ul className="space-y-2">
          {result.selected.map((item, i) => (
            <motion.li
              key={item.product.id}
              initial={{ opacity: 0, x: -24, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-between gap-3 rounded-xl bg-paper px-4 py-3 dark:bg-paper-dark"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{item.product.emoji}</span>
                <div>
                  <p className="text-sm font-semibold">{item.product.name}</p>
                  <p className="font-mono text-xs text-ink-soft dark:text-ink-soft-dark">
                    ×{item.quantity} · weight {formatWeight(item.totalWeight)}
                  </p>
                </div>
              </div>
              <span className="font-mono text-sm font-semibold text-market-deep dark:text-market-dark">
                +৳{formatNumber(item.totalProfit)}
              </span>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
}
