import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Archive, Trash2 } from "lucide-react";
import { useStore } from "@/store/useStore";
import { HistoryCard } from "@/components/history/HistoryCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatNumber, formatDate } from "@/lib/utils";

export default function History() {
  const navigate = useNavigate();
  const history = useStore((s) => s.history);
  const deleteHistoryEntry = useStore((s) => s.deleteHistoryEntry);
  const restoreHistoryEntry = useStore((s) => s.restoreHistoryEntry);
  const clearHistory = useStore((s) => s.clearHistory);
  const compareIds = useStore((s) => s.compareIds);
  const toggleCompare = useStore((s) => s.toggleCompare);

  const compareEntries = compareIds
    .map((id) => history.find((h) => h.id === id))
    .filter((e): e is NonNullable<typeof e> => !!e);

  function handleRestore(id: string) {
    restoreHistoryEntry(id);
    navigate("/results");
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">History</h1>
          <p className="mt-2 text-ink-soft dark:text-ink-soft-dark">
            Every simulation you run is saved automatically. Select two runs to compare them.
          </p>
        </div>
        {history.length > 0 && (
          <Button variant="danger" size="sm" onClick={clearHistory}>
            <Trash2 className="h-3.5 w-3.5" /> Clear history
          </Button>
        )}
      </div>

      {compareEntries.length === 2 && (
        <Card className="mt-6 overflow-x-auto p-6">
          <h2 className="font-display text-lg font-semibold">Comparing two runs</h2>
          <table className="mt-4 w-full min-w-[420px] border-collapse text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink-soft dark:text-ink-soft-dark">
                <th className="pb-2">Metric</th>
                {compareEntries.map((e) => (
                  <th key={e.id} className="pb-2">{formatDate(e.timestamp)}</th>
                ))}
              </tr>
            </thead>
            <tbody className="font-mono">
              {[
                { label: "Capacity (kg)", get: (e: (typeof compareEntries)[number]) => formatNumber(e.capacity) },
                { label: "Max profit (৳)", get: (e: (typeof compareEntries)[number]) => `৳${formatNumber(e.result.maxProfit)}` },
                { label: "Weight used (kg)", get: (e: (typeof compareEntries)[number]) => formatNumber(e.result.totalWeightUsed) },
                { label: "Item types", get: (e: (typeof compareEntries)[number]) => e.result.itemsSelectedCount },
                { label: "Capacity used", get: (e: (typeof compareEntries)[number]) => `${formatNumber(e.result.capacityUsedPercent)}%` },
              ].map((row) => (
                <tr key={row.label} className="border-t border-line dark:border-line-dark">
                  <td className="py-2 font-sans text-ink-soft dark:text-ink-soft-dark">{row.label}</td>
                  {compareEntries.map((e) => (
                    <td key={e.id} className="py-2">{row.get(e)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {history.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-3 rounded-card border border-dashed border-line py-16 text-center dark:border-line-dark">
          <Archive className="h-8 w-8 text-ink-soft dark:text-ink-soft-dark" />
          <p className="text-ink-soft dark:text-ink-soft-dark">
            No runs saved yet — history fills up automatically every time you run the simulation.
          </p>
        </div>
      ) : (
        <motion.div layout className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {history.map((entry, i) => (
              <HistoryCard
                key={entry.id}
                entry={entry}
                index={i}
                onRestore={() => handleRestore(entry.id)}
                onDelete={() => deleteHistoryEntry(entry.id)}
                onToggleCompare={() => toggleCompare(entry.id)}
                compareSelected={compareIds.includes(entry.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
