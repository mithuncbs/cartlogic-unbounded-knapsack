import { useRef } from "react";
import { Search, Plus, Upload, Download, RotateCcw, ArrowUpDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/badge";
import type { SortKey } from "@/types";
import { useStore } from "@/store/useStore";
import type { Product } from "@/types";

const SORT_LABELS: Record<SortKey, string> = {
  default: "Shelf order",
  profit: "Profit",
  weight: "Weight (kg)",
  name: "Name",
  ratio: "Profit / weight",
};

export function ProductToolbar({ onAdd }: { onAdd: () => void }) {
  const search = useStore((s) => s.search);
  const setSearch = useStore((s) => s.setSearch);
  const sortKey = useStore((s) => s.sortKey);
  const sortDirection = useStore((s) => s.sortDirection);
  const setSort = useStore((s) => s.setSort);
  const products = useStore((s) => s.products);
  const importProducts = useStore((s) => s.importProducts);
  const resetProducts = useStore((s) => s.resetProducts);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleExport() {
    const blob = new Blob([JSON.stringify(products, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cartlogic-products.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) throw new Error("Expected an array of products");
        const valid: Product[] = parsed
          .filter((p) => p && typeof p.name === "string" && typeof p.weight === "number" && typeof p.profit === "number")
          .map((p, i) => ({
            id: p.id ?? `imported_${Date.now()}_${i}`,
            name: p.name,
            weight: p.weight,
            profit: p.profit,
            emoji: typeof p.emoji === "string" ? p.emoji : "🛒",
            createdAt: p.createdAt ?? Date.now(),
          }));
        importProducts(valid);
      } catch {
        alert("That file doesn't look like a valid CartLogic product export.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft dark:text-ink-soft-dark" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products…"
          className="pl-9"
          aria-label="Search products"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5">
          <ArrowUpDown className="h-3.5 w-3.5 text-ink-soft dark:text-ink-soft-dark" />
          <Select
            value={sortKey}
            onChange={(e) => setSort(e.target.value as SortKey)}
            aria-label="Sort products by"
          >
            {(Object.keys(SORT_LABELS) as SortKey[]).map((key) => (
              <option key={key} value={key}>
                {SORT_LABELS[key]} {sortKey === key ? (sortDirection === "asc" ? "↑" : "↓") : ""}
              </option>
            ))}
          </Select>
        </div>

        <Button variant="secondary" size="sm" onClick={handleImportClick}>
          <Upload className="h-3.5 w-3.5" /> Import
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={handleFileChange}
        />
        <Button variant="secondary" size="sm" onClick={handleExport}>
          <Download className="h-3.5 w-3.5" /> Export
        </Button>
        <Button variant="ghost" size="sm" onClick={resetProducts}>
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </Button>
        <Button size="sm" onClick={onAdd}>
          <Plus className="h-3.5 w-3.5" /> Add product
        </Button>
      </div>
    </div>
  );
}
