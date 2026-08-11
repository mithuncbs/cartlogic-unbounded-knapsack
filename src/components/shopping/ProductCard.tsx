import { motion } from "framer-motion";
import { Pencil, Copy, Trash2, Scale, TrendingUp } from "lucide-react";
import type { Product } from "@/types";
import { Card } from "@/components/ui/card";
import { formatNumber, formatWeight } from "@/lib/utils";

export function ProductCard({
  product,
  onEdit,
  onDuplicate,
  onDelete,
  index,
}: {
  product: Product;
  onEdit: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  index: number;
}) {
  const ratio = product.weight > 0 ? product.profit / product.weight : 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.3), ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
    >
      <Card className="group relative overflow-hidden p-5 transition-shadow hover:shadow-float">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-market-soft text-2xl dark:bg-market-soft-dark">
              {product.emoji}
            </span>
            <div>
              <h4 className="font-display text-base font-semibold leading-tight">{product.name}</h4>
              <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-mango">
                <TrendingUp className="h-3 w-3" />
                {formatNumber(ratio)} profit/kg
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-4 font-mono text-sm">
          <span className="flex items-center gap-1.5 text-ink-soft dark:text-ink-soft-dark">
            <Scale className="h-3.5 w-3.5" /> {formatWeight(product.weight)}
          </span>
          <span className="flex items-center gap-1.5 text-market-deep dark:text-market-dark">
            ৳{formatNumber(product.profit)} profit
          </span>
        </div>

        <div className="mt-4 flex items-center gap-1 border-t border-line pt-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 dark:border-line-dark">
          <button
            onClick={onEdit}
            aria-label={`Edit ${product.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-market-soft hover:text-market dark:text-ink-soft-dark dark:hover:bg-market-soft-dark dark:hover:text-market-dark"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={onDuplicate}
            aria-label={`Duplicate ${product.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-mango-soft hover:text-mango dark:text-ink-soft-dark dark:hover:bg-mango-soft-dark dark:hover:text-mango-dark"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={onDelete}
            aria-label={`Delete ${product.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-tomato-soft hover:text-tomato dark:text-ink-soft-dark dark:hover:bg-tomato-soft-dark dark:hover:text-tomato-dark"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </Card>
    </motion.div>
  );
}
