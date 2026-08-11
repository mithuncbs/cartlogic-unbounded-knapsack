import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Product,
  ProductDraft,
  HistoryEntry,
  KnapsackResult,
  ThemeMode,
  SortKey,
  SortDirection,
} from "@/types";
import { solveUnboundedKnapsack } from "@/lib/knapsack";
import { uid, formatDate } from "@/lib/utils";
import { STARTER_PRODUCTS } from "@/data/sampleProducts";

interface StoreState {
  // theme
  theme: ThemeMode;
  toggleTheme: () => void;

  // simulation inputs
  capacity: number;
  setCapacity: (capacity: number) => void;
  products: Product[];
  addProduct: (draft: ProductDraft) => void;
  updateProduct: (id: string, draft: Partial<ProductDraft>) => void;
  deleteProduct: (id: string) => void;
  duplicateProduct: (id: string) => void;
  resetProducts: () => void;
  importProducts: (products: Product[]) => void;
  clearAll: () => void;

  // product list UI state
  search: string;
  setSearch: (search: string) => void;
  sortKey: SortKey;
  sortDirection: SortDirection;
  setSort: (key: SortKey) => void;

  // results
  lastResult: KnapsackResult | null;
  runSimulation: () => KnapsackResult;

  // history
  history: HistoryEntry[];
  saveToHistory: (label?: string) => void;
  deleteHistoryEntry: (id: string) => void;
  restoreHistoryEntry: (id: string) => void;
  clearHistory: () => void;
  compareIds: string[];
  toggleCompare: (id: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      theme: "light",
      toggleTheme: () =>
        set((s) => ({ theme: s.theme === "light" ? "dark" : "light" })),

      capacity: 20,
      setCapacity: (capacity) => set({ capacity: Math.max(1, Math.floor(capacity)) }),

      products: STARTER_PRODUCTS,
      addProduct: (draft) =>
        set((s) => ({
          products: [
            ...s.products,
            { ...draft, id: uid("prod"), createdAt: Date.now() },
          ],
        })),
      updateProduct: (id, draft) =>
        set((s) => ({
          products: s.products.map((p) => (p.id === id ? { ...p, ...draft } : p)),
        })),
      deleteProduct: (id) =>
        set((s) => ({ products: s.products.filter((p) => p.id !== id) })),
      duplicateProduct: (id) =>
        set((s) => {
          const original = s.products.find((p) => p.id === id);
          if (!original) return s;
          const copy: Product = {
            ...original,
            id: uid("prod"),
            name: `${original.name} (copy)`,
            createdAt: Date.now(),
          };
          const idx = s.products.findIndex((p) => p.id === id);
          const next = [...s.products];
          next.splice(idx + 1, 0, copy);
          return { products: next };
        }),
      resetProducts: () => set({ products: STARTER_PRODUCTS, lastResult: null }),
      importProducts: (products) => set({ products }),
      clearAll: () => set({ products: [], lastResult: null }),

      search: "",
      setSearch: (search) => set({ search }),
      sortKey: "default",
      sortDirection: "asc",
      setSort: (key) =>
        set((s) => {
          if (s.sortKey === key) {
            return { sortDirection: s.sortDirection === "asc" ? "desc" : "asc" };
          }
          return { sortKey: key, sortDirection: key === "default" ? "asc" : "desc" };
        }),

      lastResult: null,
      runSimulation: () => {
        const { products, capacity } = get();
        const result = solveUnboundedKnapsack(products, capacity);
        set({ lastResult: result });
        return result;
      },

      history: [],
      saveToHistory: (label) =>
        set((s) => {
          if (!s.lastResult) return s;
          const entry: HistoryEntry = {
            id: uid("run"),
            timestamp: Date.now(),
            label: label ?? `Run — ${formatDate(Date.now())}`,
            capacity: s.capacity,
            products: s.products,
            result: s.lastResult,
          };
          return { history: [entry, ...s.history].slice(0, 50) };
        }),
      deleteHistoryEntry: (id) =>
        set((s) => ({ history: s.history.filter((h) => h.id !== id) })),
      restoreHistoryEntry: (id) =>
        set((s) => {
          const entry = s.history.find((h) => h.id === id);
          if (!entry) return s;
          return {
            capacity: entry.capacity,
            products: entry.products,
            lastResult: entry.result,
          };
        }),
      clearHistory: () => set({ history: [], compareIds: [] }),
      compareIds: [],
      toggleCompare: (id) =>
        set((s) => {
          const has = s.compareIds.includes(id);
          if (has) return { compareIds: s.compareIds.filter((c) => c !== id) };
          if (s.compareIds.length >= 2) return { compareIds: [s.compareIds[1], id] };
          return { compareIds: [...s.compareIds, id] };
        }),
    }),
    {
      name: "cartlogic-storage",
      partialize: (s) => ({
        theme: s.theme,
        capacity: s.capacity,
        products: s.products,
        lastResult: s.lastResult,
        history: s.history,
      }),
    }
  )
);
