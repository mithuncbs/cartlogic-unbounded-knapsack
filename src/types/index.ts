// ---------- Domain models ----------

export interface Product {
  id: string;
  name: string;
  weight: number; // positive integer, unit weight of one item
  profit: number; // profit gained per single unit of the item
  emoji: string;
  createdAt: number;
}

export type ProductDraft = Omit<Product, "id" | "createdAt">;

export type SortKey = "default" | "profit" | "weight" | "name" | "ratio";
export type SortDirection = "asc" | "desc";

// ---------- Algorithm result ----------

export interface SelectedItem {
  product: Product;
  quantity: number;
  totalWeight: number;
  totalProfit: number;
}

export interface KnapsackResult {
  maxProfit: number;
  totalWeightUsed: number;
  remainingCapacity: number;
  capacity: number;
  itemsSelectedCount: number; // number of distinct product types used
  totalUnitsSelected: number; // sum of all quantities
  capacityUsedPercent: number;
  selected: SelectedItem[];
  executionTimeMs: number;
  timeComplexity: string;
  spaceComplexity: string;
}

// ---------- DP visualization ----------

export interface DPCellState {
  i: number; // item row index (0 = base row, no items yet)
  w: number; // capacity column
  value: number;
  /** where this cell's value came from */
  source: "base" | "carry" | "take";
  /** if source === "take", which item (row i) was taken */
  takenItemIndex?: number;
}

export interface DPStep {
  stepIndex: number;
  i: number;
  w: number;
  candidateValue: number;
  currentBestBeforeUpdate: number;
  updated: boolean; // whether this candidate improved the cell
  usedItemIndex: number; // index into items array (0-based) considered at this step
  narrative: string;
}

export interface BacktrackStep {
  stepIndex: number;
  i: number;
  w: number;
  action: "take" | "skip-row" | "done";
  itemIndex?: number;
  narrative: string;
}

export interface DPVisualization {
  items: Product[];
  capacity: number;
  table: number[][]; // table[i][w], i in [0..n], w in [0..capacity]
  steps: DPStep[];
  backtrack: BacktrackStep[];
  result: KnapsackResult;
}

// ---------- History ----------

export interface HistoryEntry {
  id: string;
  timestamp: number;
  label: string;
  capacity: number;
  products: Product[];
  result: KnapsackResult;
}

// ---------- Theme ----------

export type ThemeMode = "light" | "dark";
