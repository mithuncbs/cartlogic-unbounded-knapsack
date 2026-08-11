import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ListChecks, PackageSearch } from "lucide-react";
import { useStore } from "@/store/useStore";
import { buildDPVisualization } from "@/lib/knapsack";
import { DPTable, type CurrentCellInfo } from "@/components/dp/DPTable";
import { DPControls } from "@/components/dp/DPControls";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/utils";

type Phase = "fill" | "backtrack" | "done";

export default function Visualization() {
  const products = useStore((s) => s.products);
  const capacity = useStore((s) => s.capacity);

  const viz = useMemo(() => buildDPVisualization(products, capacity), [products, capacity]);
  const { items, capacity: cap, table, steps, backtrack, result } = viz;

  const [phase, setPhase] = useState<Phase>("fill");
  const [fillIdx, setFillIdx] = useState(0);
  const [backIdx, setBackIdx] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const timeoutRef = useRef<number | null>(null);

  const totalSteps = steps.length + backtrack.length;
  const overallIndex = phase === "fill" ? fillIdx : steps.length + Math.max(backIdx, 0);

  function reset() {
    setPhase("fill");
    setFillIdx(0);
    setBackIdx(-1);
    setPlaying(false);
  }

  // Reset whenever the underlying problem changes
  useEffect(() => {
    reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, capacity]);

  function stepForward() {
    if (phase === "fill") {
      if (fillIdx < steps.length - 1) {
        setFillIdx((v) => v + 1);
      } else if (backtrack.length > 0) {
        setPhase("backtrack");
        setBackIdx(0);
      } else {
        setPhase("done");
        setPlaying(false);
      }
    } else if (phase === "backtrack") {
      if (backIdx < backtrack.length - 1) {
        setBackIdx((v) => v + 1);
      } else {
        setPhase("done");
        setPlaying(false);
      }
    }
  }

  function stepBackward() {
    if (phase === "backtrack") {
      if (backIdx > 0) {
        setBackIdx((v) => v - 1);
      } else {
        setPhase("fill");
        setBackIdx(-1);
      }
    } else if (phase === "fill" && fillIdx > 0) {
      setFillIdx((v) => v - 1);
    } else if (phase === "done") {
      setPhase("backtrack");
      setBackIdx(backtrack.length - 1);
    }
  }

  useEffect(() => {
    if (!playing) return;
    if (phase === "done") {
      setPlaying(false);
      return;
    }
    const delay = 500 / speed;
    timeoutRef.current = window.setTimeout(() => {
      stepForward();
    }, delay);
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, phase, fillIdx, backIdx, speed]);

  const currentFillStep = steps[fillIdx] ?? null;
  const currentBackStep = backIdx >= 0 ? backtrack[backIdx] : null;

  const current: CurrentCellInfo | null = useMemo(() => {
    if (phase === "fill" && currentFillStep) {
      const item = items[currentFillStep.usedItemIndex];
      return {
        i: currentFillStep.i,
        w: currentFillStep.w,
        updated: currentFillStep.updated,
        sourceSkip: { i: currentFillStep.i - 1, w: currentFillStep.w },
        sourceTake: item.weight <= currentFillStep.w ? { i: currentFillStep.i, w: currentFillStep.w - item.weight } : null,
      };
    }
    if (phase === "backtrack" && currentBackStep) {
      return {
        i: currentBackStep.i,
        w: currentBackStep.w,
        updated: false,
        sourceSkip: null,
        sourceTake: null,
      };
    }
    return null;
  }, [phase, currentFillStep, currentBackStep, items]);

  const pathCells = useMemo(() => {
    const set = new Set<string>();
    const upto = phase === "done" ? backtrack.length : phase === "backtrack" ? backIdx + 1 : 0;
    for (let k = 0; k < upto; k++) {
      const step = backtrack[k];
      if (step.action === "take") set.add(`${step.i}-${step.w}`);
    }
    return set;
  }, [phase, backIdx, backtrack]);

  function revealed(i: number, w: number) {
    if (i === 0) return true;
    if (phase !== "fill") return true;
    if (!currentFillStep) return false;
    if (i < currentFillStep.i) return true;
    if (i === currentFillStep.i && w <= currentFillStep.w) return true;
    return false;
  }

  const narrative =
    phase === "fill"
      ? currentFillStep?.narrative ?? "Ready to fill the table."
      : phase === "backtrack"
        ? currentBackStep?.narrative ?? "Backtracking through the finished table…"
        : "Backtracking complete — the highlighted cells are the items in your optimal cart.";

  const stepLabel =
    phase === "done"
      ? `Done — ${totalSteps} / ${totalSteps}`
      : `Step ${overallIndex + 1} / ${totalSteps} (${phase === "fill" ? "filling table" : "backtracking"})`;

  if (products.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-5 py-24 text-center">
        <PackageSearch className="h-10 w-10 text-ink-soft dark:text-ink-soft-dark" />
        <h1 className="font-display text-2xl font-semibold">Nothing to visualize yet</h1>
        <p className="text-ink-soft dark:text-ink-soft-dark">
          Add a few products on the Simulation page first, then come back to
          watch the DP table fill in.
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
      <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        Watch the algorithm think
      </h1>
      <p className="mt-2 max-w-2xl text-ink-soft dark:text-ink-soft-dark">
        Each row adds one product type to the table; each column is a bag
        capacity from 0 to {cap} kg. A cell is the best profit possible with
        that many product types available and that much room left.
        {cap < capacity && (
          <> Showing the first {cap} kg of capacity so the table stays readable.</>
        )}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_20rem]">
        <div className="space-y-6">
          <DPControls
            playing={playing}
            onPlayPause={() => setPlaying((p) => !p)}
            onReplay={reset}
            onPrev={stepBackward}
            onNext={stepForward}
            speed={speed}
            onSpeedChange={setSpeed}
            stepLabel={stepLabel}
            progress={(overallIndex / Math.max(totalSteps - 1, 1)) * 100}
            narrative={narrative}
          />

          <DPTable
            items={items}
            capacity={cap}
            table={table}
            revealed={revealed}
            current={current}
            pathCells={pathCells}
            phase={phase}
          />

          <div className="flex flex-wrap gap-4 text-xs text-ink-soft dark:text-ink-soft-dark">
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-mango-soft dark:bg-mango-soft-dark" /> cells being compared
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-market dark:bg-market-dark" /> current / selected cell
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded ring-2 ring-inset ring-mango" /> backtracking path
            </span>
          </div>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-2">
              <ListChecks className="h-4 w-4 text-market dark:text-market-dark" />
              <h2 className="font-display text-base font-semibold">Final selection</h2>
            </div>
            {phase !== "done" ? (
              <p className="mt-3 text-sm text-ink-soft dark:text-ink-soft-dark">
                Finishes once backtracking completes — press play or step
                through to reveal it.
              </p>
            ) : (
              <ul className="mt-3 space-y-2 text-sm">
                {result.selected.map((item) => (
                  <li key={item.product.id} className="flex items-center justify-between gap-2 font-mono">
                    <span>{item.product.emoji} {item.product.name} ×{item.quantity}</span>
                    <span className="text-market-deep dark:text-market-dark">৳{formatNumber(item.totalProfit)}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-4 border-t border-line pt-4 dark:border-line-dark">
              <p className="font-mono text-sm">
                Max profit (৳): <span className="font-bold text-market-deep dark:text-market-dark">৳{formatNumber(result.maxProfit)}</span>
              </p>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="font-display text-base font-semibold">Complexity</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-soft dark:text-ink-soft-dark">Time</dt>
                <dd className="font-mono">{result.timeComplexity}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-soft dark:text-ink-soft-dark">Space</dt>
                <dd className="font-mono">{result.spaceComplexity}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-soft dark:text-ink-soft-dark">Table size shown</dt>
                <dd className="font-mono">{items.length} × {cap + 1}</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-ink-soft dark:text-ink-soft-dark">
              This 2-D grid is built purely to make the algorithm visible. The
              solver behind Results only ever keeps one rolling array of size
              capacity — that's where O(capacity) space comes from.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
