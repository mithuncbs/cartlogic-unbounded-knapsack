import type {
  Product,
  KnapsackResult,
  SelectedItem,
  DPVisualization,
  DPStep,
  BacktrackStep,
} from "@/types";

const TIME_COMPLEXITY = "O(n × capacity)";
const SPACE_COMPLEXITY = "O(capacity)";

/**
 * Filters out products that can never legally be placed in the bag:
 * non-positive weight, or weight greater than the bag capacity.
 */
function usableProducts(products: Product[], capacity: number): Product[] {
  return products.filter((p) => p.weight > 0 && p.weight <= capacity);
}

/**
 * Solves the Unbounded Knapsack Problem with 1-D dynamic programming.
 *
 * dp[w]     = maximum profit obtainable with a bag of capacity exactly w
 * choice[w] = index (into `items`) of the item last added to reach dp[w],
 *             or -1 if dp[w] simply carries forward from dp[w-1]
 *
 * Because every item has unlimited supply, when we consider item i for
 * capacity w we are allowed to reuse dp[w - weight_i] *after* it has
 * already potentially included item i — this is what makes it "unbounded"
 * knapsack rather than 0/1 knapsack.
 *
 * Time:  O(n × capacity)  — one pass over all items for every capacity unit
 * Space: O(capacity)      — a single rolling array, no per-item dimension
 */
export function solveUnboundedKnapsack(
  products: Product[],
  capacity: number
): KnapsackResult {
  const start = performance.now();

  const items = usableProducts(products, capacity);
  const cap = Math.max(0, Math.floor(capacity));

  const dp = new Array<number>(cap + 1).fill(0);
  const choice = new Array<number>(cap + 1).fill(-1);

  for (let w = 1; w <= cap; w++) {
    dp[w] = dp[w - 1];
    choice[w] = -1;
    for (let idx = 0; idx < items.length; idx++) {
      const item = items[idx];
      if (item.weight <= w) {
        const candidate = dp[w - item.weight] + item.profit;
        if (candidate > dp[w]) {
          dp[w] = candidate;
          choice[w] = idx;
        }
      }
    }
  }

  // Reconstruct selected quantities by walking the choice[] trail backward.
  const quantities = new Map<number, number>();
  let w = cap;
  while (w > 0) {
    const idx = choice[w];
    if (idx === -1) {
      w -= 1;
      continue;
    }
    quantities.set(idx, (quantities.get(idx) ?? 0) + 1);
    w -= items[idx].weight;
  }

  const selected: SelectedItem[] = Array.from(quantities.entries())
    .map(([idx, quantity]) => {
      const product = items[idx];
      return {
        product,
        quantity,
        totalWeight: product.weight * quantity,
        totalProfit: product.profit * quantity,
      };
    })
    .sort((a, b) => b.totalProfit - a.totalProfit);

  const totalWeightUsed = selected.reduce((s, x) => s + x.totalWeight, 0);
  const totalUnitsSelected = selected.reduce((s, x) => s + x.quantity, 0);
  const maxProfit = cap >= 0 ? dp[cap] ?? 0 : 0;

  const end = performance.now();

  return {
    maxProfit,
    totalWeightUsed,
    remainingCapacity: cap - totalWeightUsed,
    capacity: cap,
    itemsSelectedCount: selected.length,
    totalUnitsSelected,
    capacityUsedPercent: cap > 0 ? (totalWeightUsed / cap) * 100 : 0,
    selected,
    executionTimeMs: end - start,
    timeComplexity: TIME_COMPLEXITY,
    spaceComplexity: SPACE_COMPLEXITY,
  };
}

/**
 * Builds a full 2-D DP table (rows = item types considered so far,
 * columns = capacity 0..C) purely for teaching / visualization purposes,
 * along with an ordered list of fill-steps and a backtracking trail.
 *
 * This is intentionally O(n × capacity) *space* (rather than the O(capacity)
 * used by the real solver above) because seeing every intermediate row is
 * what makes the algorithm legible on the Visualization page. The actual
 * "production" solver never allocates this table.
 */
export function buildDPVisualization(
  products: Product[],
  capacity: number,
  maxCells = 6000
): DPVisualization {
  const items = usableProducts(products, capacity);
  const cap = Math.max(0, Math.floor(capacity));
  const n = items.length;

  // Guard against building an unreasonably large table in the browser.
  const safeCap = n > 0 ? Math.min(cap, Math.max(0, Math.floor(maxCells / Math.max(n, 1)))) : cap;

  const table: number[][] = Array.from({ length: n + 1 }, () =>
    new Array<number>(safeCap + 1).fill(0)
  );

  const steps: DPStep[] = [];
  let stepIndex = 0;

  for (let i = 1; i <= n; i++) {
    const item = items[i - 1];
    for (let w = 0; w <= safeCap; w++) {
      const skipValue = table[i - 1][w];
      let best = skipValue;
      let narrative = `Row "${item.name}", capacity ${w}: skip it, carry ${skipValue} down from the row above.`;

      if (item.weight <= w) {
        const candidate = table[i][w - item.weight] + item.profit;
        const updated = candidate > best;
        narrative = updated
          ? `Row "${item.name}", capacity ${w}: taking one more ${item.name} (weight ${item.weight}) gives ${table[i][w - item.weight]} + ${item.profit} = ${candidate}, beats ${skipValue} → cell becomes ${candidate}.`
          : `Row "${item.name}", capacity ${w}: taking one more ${item.name} would give ${candidate}, which doesn't beat the current best ${skipValue} → cell stays ${skipValue}.`;

        steps.push({
          stepIndex: stepIndex++,
          i,
          w,
          candidateValue: candidate,
          currentBestBeforeUpdate: best,
          updated,
          usedItemIndex: i - 1,
          narrative,
        });

        if (candidate > best) best = candidate;
      } else {
        steps.push({
          stepIndex: stepIndex++,
          i,
          w,
          candidateValue: skipValue,
          currentBestBeforeUpdate: skipValue,
          updated: false,
          usedItemIndex: i - 1,
          narrative: `Row "${item.name}", capacity ${w}: item weighs ${item.weight}, too heavy for capacity ${w} → carry ${skipValue} down.`,
        });
      }

      table[i][w] = best;
    }
  }

  // Backtracking trail through the finished table to recover which items were chosen.
  const backtrack: BacktrackStep[] = [];
  let bi = n;
  let bw = safeCap;
  let btIndex = 0;
  while (bi > 0) {
    const item = items[bi - 1];
    if (bw >= item.weight && table[bi][bw] === table[bi][bw - item.weight] + item.profit && table[bi][bw] !== table[bi - 1][bw]) {
      backtrack.push({
        stepIndex: btIndex++,
        i: bi,
        w: bw,
        action: "take",
        itemIndex: bi - 1,
        narrative: `Cell (${item.name}, ${bw}) was reached by taking one ${item.name} — record it, then move to capacity ${bw - item.weight} in the same row.`,
      });
      bw -= item.weight;
    } else {
      backtrack.push({
        stepIndex: btIndex++,
        i: bi,
        w: bw,
        action: "skip-row",
        narrative: `Cell (${item.name}, ${bw}) matches the row above — ${item.name} wasn't used here, move up a row.`,
      });
      bi -= 1;
    }
  }
  backtrack.push({
    stepIndex: btIndex++,
    i: 0,
    w: bw,
    action: "done",
    narrative: `Reached row 0 — backtracking complete.`,
  });

  const result = solveUnboundedKnapsack(products, capacity);

  return { items, capacity: safeCap, table, steps, backtrack, result };
}
