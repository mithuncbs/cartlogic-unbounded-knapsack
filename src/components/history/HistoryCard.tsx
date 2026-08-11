import { motion } from "framer-motion";
import { RotateCcw, Trash2, GitCompareArrows, Package, Weight } from "lucide-react";
import type { HistoryEntry } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDate, formatNumber, cn } from "@/lib/utils";

export function HistoryCard({
  entry,
  onRestore,
  onDelete,
  onToggleCompare,
  compareSelected,
  index,
}: {
  entry: HistoryEntry;
  onRestore: () => void;
  onDelete: () => void;
  onToggleCompare: () => void;
  compareSelected: boolean;
  index: number;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.3) }}
    >
      <Card className={cn("p-5", compareSelected && "ring-2 ring-mango")}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-base font-semibold">{entry.label}</p>
            <p className="text-xs text-ink-soft dark:text-ink-soft-dark">{formatDate(entry.timestamp)}</p>
          </div>
          <span className="rounded-pill bg-market-soft px-3 py-1 font-mono text-sm font-bold text-market-deep dark:bg-market-soft-dark dark:text-market-dark">
            ৳{formatNumber(entry.result.maxProfit)}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs text-ink-soft dark:text-ink-soft-dark">
          <span className="flex items-center gap-1.5">
            <Weight className="h-3.5 w-3.5" /> {formatNumber(entry.result.totalWeightUsed)}/{formatNumber(entry.capacity)} kg
          </span>
          <span className="flex items-center gap-1.5">
            <Package className="h-3.5 w-3.5" /> {entry.result.itemsSelectedCount} item types
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-line pt-3 dark:border-line-dark">
          <Button variant="secondary" size="sm" onClick={onRestore}>
            <RotateCcw className="h-3.5 w-3.5" /> Restore
          </Button>
          <Button
            variant={compareSelected ? "primary" : "ghost"}
            size="sm"
            onClick={onToggleCompare}
          >
            <GitCompareArrows className="h-3.5 w-3.5" /> Compare
          </Button>
          <Button variant="danger" size="sm" className="ml-auto" onClick={onDelete}>
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
