import { motion } from "framer-motion";
import { BookOpen, Boxes, Gauge, Layers3, Repeat2, Sigma } from "lucide-react";
import { Card } from "@/components/ui/card";

const SECTIONS = [
  {
    icon: BookOpen,
    title: "The Unbounded Knapsack Problem",
    body: `Given a set of item types, each with a weight and a profit, and a
    bag with a fixed weight capacity, choose how many of each item type to
    carry so that total weight never exceeds the capacity and total profit
    is as large as possible. "Unbounded" means there's no limit on how many
    of any single item you can take — the shelf is always fully stocked.`,
  },
  {
    icon: Repeat2,
    title: "How it differs from 0/1 Knapsack",
    body: `In the classic 0/1 knapsack problem, each item can be taken at
    most once. Here, quantity is unlimited, so the same product can appear
    many times in the optimal cart. That single change alters the
    recurrence: when we decide to take an item, we're allowed to combine it
    with a solution that may already include that same item again.`,
  },
  {
    icon: Layers3,
    title: "Dynamic programming, in plain terms",
    body: `Dynamic programming solves a big problem by solving every smaller
    version of it first and reusing those answers. Instead of asking "what's
    the best cart for capacity C?" directly, we ask it for every capacity
    from 0 up to C, in order, so each answer can build on the ones before
    it — no combination of items is ever evaluated from scratch twice.`,
  },
  {
    icon: Sigma,
    title: "The recurrence",
    body: `Let dp[w] be the maximum profit achievable with a bag of exactly
    capacity w. Then dp[0] = 0, and for every w from 1 to capacity:
    dp[w] = the best of dp[w-1] (use less than the full w) and, for every
    item i whose weight fits, dp[w - weight(i)] + profit(i). Because dp[w -
    weight(i)] may itself already include item i, quantities stack up
    naturally without any extra bookkeeping.`,
  },
  {
    icon: Boxes,
    title: "Reconstructing the chosen items",
    body: `The profit numbers alone don't say which items were picked. While
    filling the table, CartLogic also remembers which item last improved
    each dp[w]. After the table is complete, it walks that trail backward
    from dp[capacity] down to dp[0], tallying how many units of each item
    were used along the way.`,
  },
  {
    icon: Gauge,
    title: "Time & space complexity",
    body: `The table has one entry per capacity unit, and filling each entry
    checks every item type once, giving O(n × capacity) time. The solver only
    ever needs the current dp array — not a full 2-D grid — so it runs in
    O(capacity) space. The Visualization page trades that space efficiency
    for a full 2-D table purely so every intermediate step is visible.`,
  },
];

export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="text-center">
        <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          About this project
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-ink-soft dark:text-ink-soft-dark">
          A university lab project exploring the Unbounded Knapsack Problem
          through an interactive shopping-cart simulation.
        </p>
      </div>

      <div className="mt-8">
        <Card className="p-6">
          <h2 className="font-display text-lg font-semibold">Objective</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-ink-soft-dark">
            Demonstrate, correctly and visually, how dynamic programming
            solves the unbounded knapsack problem — finding the exact
            combination of unlimited-supply items, with quantities, that
            maximizes profit inside a fixed-capacity bag — and make the
            algorithm's internal reasoning legible to someone seeing it for
            the first time.
          </p>
        </Card>
      </div>

      <div className="mt-6 space-y-5">
        {SECTIONS.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-market-soft text-market-deep dark:bg-market-soft-dark dark:text-market-dark">
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-semibold">{s.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-ink-soft-dark">
                    {s.body}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="mt-6 p-6">
        <h2 className="font-display text-lg font-semibold">Tech stack</h2>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Zustand", "React Router", "localStorage"].map((t) => (
            <span
              key={t}
              className="rounded-pill border border-line px-3 py-1 font-mono text-ink-soft dark:border-line-dark dark:text-ink-soft-dark"
            >
              {t}
            </span>
          ))}
        </div>
      </Card>
    </div>
  );
}
