import { Link } from "react-router-dom";
import {
  Boxes,
  DollarSign,
  Percent,
  PackageCheck,
  Timer,
  Layers,
  ArrowRight,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { useStore } from "@/store/useStore";
import { StatCard } from "@/components/stats/StatCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const products = useStore((s) => s.products);
  const result = useStore((s) => s.lastResult);
  const capacity = useStore((s) => s.capacity);

  const chartData = products
    .map((p) => ({ name: p.name, ratio: Number((p.profit / p.weight).toFixed(2)) }))
    .sort((a, b) => b.ratio - a.ratio)
    .slice(0, 8);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Dashboard</h1>
          <p className="mt-2 text-ink-soft dark:text-ink-soft-dark">
            A quick overview of your shelf and your most recent simulation.
          </p>
        </div>
        <Link to="/simulation">
          <Button variant="secondary">
            Edit shelf <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard icon={Layers} label="Total products" value={products.length} tone="market" index={0} />
        <StatCard icon={Boxes} label="Bag capacity (kg)" value={capacity} tone="mango" index={1} />
        <StatCard icon={DollarSign} label="Max profit (৳)" value={result?.maxProfit ?? 0} decimals={2} prefix="৳" tone="market" index={2} />
        <StatCard icon={Percent} label="Capacity used" value={result?.capacityUsedPercent ?? 0} decimals={1} suffix="%" tone="mango" index={3} />
        <StatCard icon={PackageCheck} label="Items selected" value={result?.itemsSelectedCount ?? 0} tone="market" index={4} />
        <StatCard icon={Timer} label="Exec. time (ms)" value={result?.executionTimeMs ?? 0} decimals={2} tone="mango" index={5} />
      </div>

      {!result && (
        <Card className="mt-6 p-5 text-sm text-ink-soft dark:text-ink-soft-dark">
          Run a simulation to populate profit, capacity, and timing stats here.{" "}
          <Link to="/simulation" className="font-semibold text-market underline-offset-2 hover:underline dark:text-market-dark">
            Go simulate →
          </Link>
        </Card>
      )}

      <Card className="mt-8 p-6">
        <h2 className="font-display text-lg font-semibold">Profit-to-weight ratio (৳/kg)</h2>
        <p className="mt-1 text-sm text-ink-soft dark:text-ink-soft-dark">
          Top products on your shelf ranked by profit earned per kg — a
          quick intuition for which items the algorithm tends to favor.
        </p>
        <div className="mt-6 h-72 w-full">
          {chartData.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-ink-soft dark:text-ink-soft-dark">
              Add products to see this chart.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 4, right: 8, left: -16, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-line)" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: "var(--color-ink-soft)" }}
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                  height={60}
                />
                <YAxis tick={{ fontSize: 11, fill: "var(--color-ink-soft)" }} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-paper-raised)",
                    border: "1px solid var(--color-line)",
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="ratio" fill="var(--color-market)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </Card>
    </div>
  );
}
