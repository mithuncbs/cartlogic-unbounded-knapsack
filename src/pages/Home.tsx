import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShoppingBasket,
  Target,
  Layers,
  Sparkles,
  Scale,
  Repeat,
  Table2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Receipt } from "@/components/receipt/Receipt";
import type { KnapsackResult } from "@/types";

const DEMO_RESULT: KnapsackResult = {
  maxProfit: 46,
  totalWeightUsed: 19,
  remainingCapacity: 1,
  capacity: 20,
  itemsSelectedCount: 3,
  totalUnitsSelected: 7,
  capacityUsedPercent: 95,
  executionTimeMs: 0.42,
  timeComplexity: "O(n × capacity)",
  spaceComplexity: "O(capacity)",
  selected: [
    {
      product: { id: "d1", name: "Aged Cheddar Wheel", weight: 5, profit: 13, emoji: "🧀", createdAt: 0 },
      quantity: 2,
      totalWeight: 10,
      totalProfit: 26,
    },
    {
      product: { id: "d2", name: "Bottle of Wine", weight: 4, profit: 11, emoji: "🍷", createdAt: 0 },
      quantity: 1,
      totalWeight: 4,
      totalProfit: 11,
    },
    {
      product: { id: "d3", name: "Honey Jar", weight: 1, profit: 3, emoji: "🍯", createdAt: 0 },
      quantity: 5,
      totalWeight: 5,
      totalProfit: 9,
    },
  ],
};

const STEPS = [
  {
    icon: ShoppingBasket,
    title: "1. Stock the shelf",
    text: "Add products with a weight and a profit — a can of beans, a wheel of cheese, whatever you like. Keep unlimited stock of each.",
  },
  {
    icon: Scale,
    title: "2. Set your bag's capacity",
    text: "Decide the maximum total weight your shopping bag can carry before it rips.",
  },
  {
    icon: Table2,
    title: "3. Let dynamic programming think",
    text: "The algorithm builds a table of best-possible profits for every capacity from 0 up to your limit, reusing smaller answers to solve bigger ones.",
  },
  {
    icon: Sparkles,
    title: "4. Watch the optimal cart appear",
    text: "The highest-profit combination of items — and exactly how many of each — animates straight into your bag.",
  },
];

const FEATURES = [
  {
    icon: Repeat,
    title: "Unlimited quantities",
    text: "Unlike the classic 0/1 knapsack, every product can be taken as many times as fits — that's what makes it \"unbounded.\"",
  },
  {
    icon: Target,
    title: "Guaranteed optimal",
    text: "Dynamic programming explores every useful combination implicitly, so the profit it reports is provably the best possible.",
  },
  {
    icon: Layers,
    title: "Built from smaller answers",
    text: "The best plan for a big bag is built directly from the best plans for smaller bags — no combination is solved twice.",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-market-soft/70 via-paper to-paper dark:from-market-soft-dark/40 dark:via-paper-dark dark:to-paper-dark" />
        <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-mango/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 top-40 -z-10 h-72 w-72 rounded-full bg-market/20 blur-3xl" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-2 lg:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-pill border border-line bg-paper-raised px-3 py-1 text-xs font-semibold text-ink-soft shadow-soft dark:border-line-dark dark:bg-paper-raised-dark dark:text-ink-soft-dark">
              <Sparkles className="h-3 w-3 text-mango" /> Unbounded Knapsack, visualized
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Fill your cart.
              <br />
              <span className="text-market dark:text-market-dark">Maximize your profit.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft dark:text-ink-soft-dark sm:text-lg">
              A shopping bag has a weight limit. The shelf has unlimited stock of every
              item. CartLogic finds the exact combination — and quantities — that
              packs the most profit into your bag, then shows you precisely how the
              algorithm figured it out.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/simulation">
                <Button size="lg">
                  Start simulating <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="secondary">
                  Learn the algorithm
                </Button>
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 text-xs text-ink-soft dark:text-ink-soft-dark">
              <span className="font-mono">O(n × capacity) time</span>
              <span className="h-1 w-1 rounded-full bg-line dark:bg-line-dark" />
              <span className="font-mono">O(capacity) space</span>
              <span className="h-1 w-1 rounded-full bg-line dark:bg-line-dark" />
              <span>100% client-side</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ rotate: 0, y: -6 }}
            className="justify-self-center"
          >
            <Receipt result={DEMO_RESULT} />
          </motion.div>
        </div>
      </section>

      {/* Problem explanation */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            The problem: filling your shopping cart
          </h2>
          <p className="mt-4 text-ink-soft dark:text-ink-soft-dark">
            You're at the market with a bag that can only carry so much weight.
            Every product on the shelf has unlimited stock, a weight, and a
            profit if you take it home and resell it. What combination — and
            how many of each — earns you the most money without going over
            your bag's limit?
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <Card className="h-full p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-market-soft text-market-deep dark:bg-market-soft-dark dark:text-market-dark">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-ink-soft-dark">
                  {f.text}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-paper-raised/60 py-16 dark:bg-paper-raised-dark/30 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              How the simulation works
            </h2>
            <p className="mt-4 text-ink-soft dark:text-ink-soft-dark">
              Four steps between an empty shelf and a fully optimized cart.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="relative"
              >
                <Card className="h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mango-soft text-mango dark:bg-mango-soft-dark dark:text-mango-dark">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-ink-soft-dark">
                    {s.text}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link to="/simulation">
              <Button size="lg">
                Try it yourself <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
