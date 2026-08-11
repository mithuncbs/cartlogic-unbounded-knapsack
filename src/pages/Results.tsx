import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  DollarSign,
  Weight,
  PackageCheck,
  Boxes,
  Percent,
  Timer,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { StatCard } from "@/components/stats/StatCard";
import { ShoppingBag } from "@/components/shopping/ShoppingBag";
import { Receipt } from "@/components/receipt/Receipt";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatMs } from "@/lib/utils";

export default function Results() {
  const result = useStore((s) => s.lastResult);

  if (!result) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-5 py-24 text-center">
        <PackageCheck className="h-10 w-10 text-ink-soft dark:text-ink-soft-dark" />
        <h1 className="font-display text-2xl font-semibold">No results yet</h1>
        <p className="text-ink-soft dark:text-ink-soft-dark">
          Head to the Simulation page, build your shelf, and click "Find
          maximum profit" to see results here.
        </p>
        <Link to="/simulation">
          <Button>
            Go to Simulation <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-pill bg-market-soft px-3 py-1 text-xs font-semibold text-market-deep dark:bg-market-soft-dark dark:text-market-dark">
          <CheckCircle2 className="h-3 w-3" /> Optimal solution found
        </span>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Your maximum-profit cart
        </h1>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard icon={DollarSign} label="Max profit (৳)" value={result.maxProfit} decimals={2} prefix="৳" tone="market" index={0} />
        <StatCard icon={Weight} label="Weight used (kg)" value={result.totalWeightUsed} tone="mango" index={1} />
        <StatCard icon={Boxes} label="Remaining capacity (kg)" value={result.remainingCapacity} tone="market" index={2} />
        <StatCard icon={PackageCheck} label="Item types selected" value={result.itemsSelectedCount} tone="mango" index={3} />
        <StatCard icon={Percent} label="Capacity used" value={result.capacityUsedPercent} decimals={1} suffix="%" tone="market" index={4} />
        <StatCard icon={Timer} label="Exec. time (ms)" value={result.executionTimeMs} decimals={2} tone="mango" index={5} />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          <ShoppingBag result={result} />

          <Card className="p-6">
            <h2 className="font-display text-lg font-semibold">Why this is optimal</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-ink-soft-dark">
              CartLogic solves this with unbounded-knapsack dynamic programming:
              it computes the best possible profit for every capacity from 0 up
              to {result.capacity} kg, and each of those answers is built from
              already-solved smaller capacities. Because every useful
              combination of items is implicitly considered exactly once, the
              value reported for capacity {result.capacity} kg is mathematically
              guaranteed to be the highest profit achievable — there is no
              combination of your products, in any quantity, that fits the bag
              and earns more.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft dark:text-ink-soft-dark">
              <li className="flex gap-2">
                <span className="mt-0.5 text-market dark:text-market-dark">•</span>
                Solved in {formatMs(result.executionTimeMs)} using {result.timeComplexity} time and {result.spaceComplexity} space.
              </li>
              <li className="flex gap-2">
                <span className="mt-0.5 text-market dark:text-market-dark">•</span>
                {result.totalUnitsSelected} total units were packed across {result.itemsSelectedCount} product type(s).
              </li>
              <li className="flex gap-2">
                <span className="mt-0.5 text-market dark:text-market-dark">•</span>
                {result.remainingCapacity > 0
                  ? `${result.remainingCapacity} kg of capacity were left unused because no remaining item could fit without lowering total profit.`
                  : "The bag is completely full — not a single unit of capacity was wasted."}
              </li>
            </ul>
            <Link to="/visualization" className="mt-5 inline-block">
              <Button variant="secondary">
                See how the table was filled <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </Card>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="lg:sticky lg:top-24 lg:self-start"
        >
          <Receipt result={result} />
        </motion.div>
      </div>
    </div>
  );
}
