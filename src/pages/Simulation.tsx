import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, PackageSearch } from "lucide-react";
import { useStore } from "@/store/useStore";
import { CapacityMeter } from "@/components/shopping/CapacityMeter";
import { ProductToolbar } from "@/components/shopping/ProductToolbar";
import { ProductCard } from "@/components/shopping/ProductCard";
import { ProductModal } from "@/components/shopping/ProductModal";
import { Button } from "@/components/ui/button";
import type { Product, ProductDraft } from "@/types";

export default function Simulation() {
  const navigate = useNavigate();
  const products = useStore((s) => s.products);
  const capacity = useStore((s) => s.capacity);
  const setCapacity = useStore((s) => s.setCapacity);
  const search = useStore((s) => s.search);
  const sortKey = useStore((s) => s.sortKey);
  const sortDirection = useStore((s) => s.sortDirection);
  const addProduct = useStore((s) => s.addProduct);
  const updateProduct = useStore((s) => s.updateProduct);
  const deleteProduct = useStore((s) => s.deleteProduct);
  const duplicateProduct = useStore((s) => s.duplicateProduct);
  const runSimulation = useStore((s) => s.runSimulation);
  const saveToHistory = useStore((s) => s.saveToHistory);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [running, setRunning] = useState(false);

  const visibleProducts = useMemo(() => {
    let list = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    const dir = sortDirection === "asc" ? 1 : -1;
    switch (sortKey) {
      case "profit":
        list = [...list].sort((a, b) => dir * (a.profit - b.profit));
        break;
      case "weight":
        list = [...list].sort((a, b) => dir * (a.weight - b.weight));
        break;
      case "name":
        list = [...list].sort((a, b) => dir * a.name.localeCompare(b.name));
        break;
      case "ratio":
        list = [...list].sort((a, b) => dir * (a.profit / a.weight - b.profit / b.weight));
        break;
      default:
        break;
    }
    return list;
  }, [products, search, sortKey, sortDirection]);

  function openAdd() {
    setEditing(null);
    setModalOpen(true);
  }
  function openEdit(p: Product) {
    setEditing(p);
    setModalOpen(true);
  }
  function handleSave(draft: ProductDraft) {
    if (editing) updateProduct(editing.id, draft);
    else addProduct(draft);
  }

  async function handleRun() {
    setRunning(true);
    await new Promise((r) => setTimeout(r, 550)); // let the loading state breathe
    runSimulation();
    saveToHistory();
    setRunning(false);
    navigate("/results");
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Build your shelf
          </h1>
          <p className="mt-2 max-w-xl text-ink-soft dark:text-ink-soft-dark">
            Add products, set your bag's capacity, then find the maximum-profit
            combination. Every item has unlimited stock.
          </p>
        </div>
        <Button size="lg" onClick={handleRun} disabled={running || products.length === 0}>
          <Sparkles className="h-4 w-4" />
          {running ? "Solving…" : "Find maximum profit"}
        </Button>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[22rem_1fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <CapacityMeter capacity={capacity} onChange={setCapacity} max={60} />
        </div>

        <div>
          <ProductToolbar onAdd={openAdd} />

          {visibleProducts.length === 0 ? (
            <div className="mt-10 flex flex-col items-center gap-3 rounded-card border border-dashed border-line py-16 text-center dark:border-line-dark">
              <PackageSearch className="h-8 w-8 text-ink-soft dark:text-ink-soft-dark" />
              <p className="text-ink-soft dark:text-ink-soft-dark">
                {products.length === 0 ? "Your shelf is empty — add a product to get started." : "No products match your search."}
              </p>
              {products.length === 0 && <Button onClick={openAdd}>Add your first product</Button>}
            </div>
          ) : (
            <motion.div layout className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visibleProducts.map((p, i) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    index={i}
                    onEdit={() => openEdit(p)}
                    onDuplicate={() => duplicateProduct(p.id)}
                    onDelete={() => deleteProduct(p.id)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      <ProductModal open={modalOpen} onOpenChange={setModalOpen} onSave={handleSave} editing={editing} />
    </div>
  );
}
