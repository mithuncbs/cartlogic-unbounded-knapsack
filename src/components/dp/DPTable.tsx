import { motion } from "framer-motion";
import type { Product } from "@/types";
import { cn, formatNumber } from "@/lib/utils";

export interface CurrentCellInfo {
  i: number;
  w: number;
  updated: boolean;
  sourceSkip: { i: number; w: number } | null;
  sourceTake: { i: number; w: number } | null;
}

export function DPTable({
  items,
  capacity,
  table,
  revealed,
  current,
  pathCells,
  phase,
}: {
  items: Product[];
  capacity: number;
  table: number[][];
  /** returns true if cell (i,w) has already been computed and should show its value */
  revealed: (i: number, w: number) => boolean;
  current: CurrentCellInfo | null;
  pathCells: Set<string>;
  phase: "idle" | "fill" | "backtrack" | "done";
}) {
  const key = (i: number, w: number) => `${i}-${w}`;

  return (
    <div className="ledger-scroll overflow-x-auto rounded-card border border-line bg-paper-raised shadow-soft dark:border-line-dark dark:bg-paper-raised-dark">
      <table className="w-full border-collapse text-center font-mono text-xs">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 min-w-[9rem] border-b border-r border-line bg-paper-raised px-3 py-2 text-left text-[11px] uppercase tracking-wide text-ink-soft dark:border-line-dark dark:bg-paper-raised-dark dark:text-ink-soft-dark">
              Item \ Capacity (kg)
            </th>
            {Array.from({ length: capacity + 1 }, (_, w) => (
              <th
                key={w}
                className={cn(
                  "min-w-[2.5rem] border-b border-line px-2 py-2 font-semibold text-ink-soft dark:border-line-dark dark:text-ink-soft-dark",
                  current?.w === w && "bg-mango-soft dark:bg-mango-soft-dark"
                )}
              >
                {w}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="sticky left-0 z-10 border-r border-b border-line bg-paper-raised px-3 py-2 text-left font-sans font-semibold text-ink-soft dark:border-line-dark dark:bg-paper-raised-dark dark:text-ink-soft-dark">
              ∅ none
            </td>
            {Array.from({ length: capacity + 1 }, (_, w) => (
              <td key={w} className="border-b border-line px-2 py-2 text-ink-soft dark:border-line-dark dark:text-ink-soft-dark">
                0
              </td>
            ))}
          </tr>
          {items.map((item, idx) => {
            const i = idx + 1;
            return (
              <tr key={item.id}>
                <td
                  className={cn(
                    "sticky left-0 z-10 border-r border-b border-line bg-paper-raised px-3 py-2 text-left font-sans font-semibold dark:border-line-dark dark:bg-paper-raised-dark",
                    current?.i === i && "bg-mango-soft dark:bg-mango-soft-dark"
                  )}
                >
                  {item.emoji} {item.name}
                  <span className="ml-1 text-[10px] font-normal text-ink-soft dark:text-ink-soft-dark">
                    (w{item.weight}kg/৳{item.profit})
                  </span>
                </td>
                {Array.from({ length: capacity + 1 }, (_, w) => {
                  const isRevealed = revealed(i, w);
                  const isCurrent = current?.i === i && current?.w === w;
                  const isSkipSource =
                    !!current?.sourceSkip && current.sourceSkip.i === i - 1 && current.sourceSkip.w === w && current?.i === i;
                  const isTakeSource =
                    !!current?.sourceTake && current.sourceTake.i === i && current.sourceTake.w === w;
                  const onPath = pathCells.has(key(i, w));

                  return (
                    <td
                      key={w}
                      className={cn(
                        "relative border-b border-line px-2 py-2 transition-colors duration-200 dark:border-line-dark",
                        !isRevealed && "text-line dark:text-line-dark",
                        isRevealed && "text-ink dark:text-ink-dark",
                        (isSkipSource || isTakeSource) && phase === "fill" && "bg-mango-soft/60 dark:bg-mango-soft-dark/60",
                        isCurrent && phase === "backtrack" && "ring-2 ring-inset ring-mango",
                        onPath && phase !== "fill" && "bg-market text-paper-raised dark:bg-market-dark dark:text-ink font-bold"
                      )}
                    >
                      {isCurrent && phase === "fill" ? (
                        <motion.span
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="relative z-10 flex items-center justify-center rounded-md bg-market px-1.5 py-0.5 font-bold text-paper-raised dark:bg-market-dark dark:text-ink"
                        >
                          {isRevealed ? formatNumber(table[i][w]) : ""}
                        </motion.span>
                      ) : isRevealed ? (
                        formatNumber(table[i][w])
                      ) : (
                        "·"
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
