import { motion } from "framer-motion";
import { Weight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { formatNumber, clamp } from "@/lib/utils";

export function CapacityMeter({
  capacity,
  onChange,
  usedWeight = 0,
  max = 60,
}: {
  capacity: number;
  onChange: (capacity: number) => void;
  usedWeight?: number;
  max?: number;
}) {
  const percent = capacity > 0 ? clamp((usedWeight / capacity) * 100, 0, 100) : 0;

  return (
    <div className="rounded-card border border-line bg-paper-raised p-6 shadow-soft dark:border-line-dark dark:bg-paper-raised-dark">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mango-soft text-mango dark:bg-mango-soft-dark dark:text-mango-dark">
            <Weight className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-ink-soft-dark">
              Bag capacity
            </p>
            <p className="font-mono text-lg font-semibold">{formatNumber(capacity)} kg</p>
          </div>
        </div>
        <Input
          type="number"
          min={1}
          max={max}
          value={capacity}
          onChange={(e) => onChange(clamp(Number(e.target.value) || 1, 1, max))}
          className="w-24 text-center font-mono"
          aria-label="Bag capacity"
        />
      </div>

      <div className="mt-4">
        <Slider
          value={[capacity]}
          onValueChange={([v]) => onChange(v)}
          min={1}
          max={max}
          step={1}
          ariaLabel="Adjust bag capacity"
        />
      </div>

      <div className="mt-5">
        <div className="relative h-4 w-full overflow-hidden rounded-full bg-market-soft dark:bg-market-soft-dark">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-market to-mango dark:from-market-dark dark:to-mango-dark"
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <div className="mt-2 flex justify-between font-mono text-xs text-ink-soft dark:text-ink-soft-dark">
          <span>{formatNumber(usedWeight)} kg used</span>
          <span>{formatNumber(Math.max(capacity - usedWeight, 0))} kg free</span>
        </div>
      </div>
      <p className="mt-3 text-xs text-ink-soft dark:text-ink-soft-dark">
        Max capacity for this demo is {max} kg, so the DP table stays easy to read.
      </p>
    </div>
  );
}
