import { NavLink } from "react-router-dom";
import { ShoppingCart, GraduationCap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-line/70 bg-paper-raised/60 dark:border-line-dark/70 dark:bg-paper-raised-dark/40">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-market text-paper-raised dark:bg-market-dark dark:text-ink">
              <ShoppingCart className="h-4 w-4" />
            </span>
            <span className="font-display text-base font-semibold">CartLogic</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft dark:text-ink-soft-dark">
            An interactive teaching tool for the Unbounded Knapsack Problem —
            fill a shopping cart, run dynamic programming, and watch the
            optimal combination appear.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-ink-soft-dark">
              Explore
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><NavLink to="/simulation" className="text-ink-soft hover:text-market dark:text-ink-soft-dark dark:hover:text-market-dark">Simulation</NavLink></li>
              <li><NavLink to="/visualization" className="text-ink-soft hover:text-market dark:text-ink-soft-dark dark:hover:text-market-dark">Visualization</NavLink></li>
              <li><NavLink to="/results" className="text-ink-soft hover:text-market dark:text-ink-soft-dark dark:hover:text-market-dark">Results</NavLink></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-ink-soft-dark">
              Learn
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><NavLink to="/about" className="text-ink-soft hover:text-market dark:text-ink-soft-dark dark:hover:text-market-dark">About the algorithm</NavLink></li>
              <li><NavLink to="/dashboard" className="text-ink-soft hover:text-market dark:text-ink-soft-dark dark:hover:text-market-dark">Dashboard</NavLink></li>
              <li><NavLink to="/history" className="text-ink-soft hover:text-market dark:text-ink-soft-dark dark:hover:text-market-dark">History</NavLink></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft dark:text-ink-soft-dark">
              Project
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-center gap-1.5 text-ink-soft dark:text-ink-soft-dark">
                <GraduationCap className="h-3.5 w-3.5" /> University lab project
              </li>
              <li className="text-ink-soft dark:text-ink-soft-dark">Built with React &amp; TypeScript</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-line/70 px-5 py-5 text-center text-xs text-ink-soft dark:border-line-dark/70 dark:text-ink-soft-dark sm:px-8">
        Everything runs client-side — your products and history are saved in this browser only.
      </div>
    </footer>
  );
}
