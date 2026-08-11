import { useEffect, useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { EMOJI_CHOICES } from "@/data/sampleProducts";
import type { Product, ProductDraft } from "@/types";
import { cn } from "@/lib/utils";

export function ProductModal({
  open,
  onOpenChange,
  onSave,
  editing,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (draft: ProductDraft) => void;
  editing: Product | null;
}) {
  const [name, setName] = useState("");
  const [weight, setWeight] = useState("1");
  const [profit, setProfit] = useState("1");
  const [emoji, setEmoji] = useState(EMOJI_CHOICES[0]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setName(editing?.name ?? "");
      setWeight(editing ? String(editing.weight) : "1");
      setProfit(editing ? String(editing.profit) : "1");
      setEmoji(editing?.emoji ?? EMOJI_CHOICES[Math.floor(Math.random() * EMOJI_CHOICES.length)]);
      setError("");
    }
  }, [open, editing]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const w = Number(weight);
    const p = Number(profit);
    if (!name.trim()) return setError("Give the item a name.");
    if (!Number.isFinite(w) || w <= 0) return setError("Weight must be a positive number.");
    if (!Number.isFinite(p) || p <= 0) return setError("Profit must be a positive number.");
    onSave({ name: name.trim(), weight: w, profit: p, emoji });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        open={open}
        title={editing ? "Edit product" : "Add a product"}
        description="Set what one unit of this item weighs and how much profit it earns."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="product-name">Name</Label>
            <Input
              id="product-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sourdough Loaf"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="product-weight">Weight per unit (kg)</Label>
              <Input
                id="product-weight"
                type="number"
                min={1}
                step={1}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="product-profit">Profit per unit (৳)</Label>
              <Input
                id="product-profit"
                type="number"
                min={0.01}
                step="0.01"
                value={profit}
                onChange={(e) => setProfit(e.target.value)}
              />
            </div>
          </div>

          <div>
            <Label>Icon</Label>
            <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10">
              {EMOJI_CHOICES.map((e) => (
                <button
                  type="button"
                  key={e}
                  onClick={() => setEmoji(e)}
                  aria-label={`Choose ${e} icon`}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-lg text-lg transition-colors hover:bg-market-soft dark:hover:bg-market-soft-dark",
                    emoji === e && "bg-market text-paper-raised dark:bg-market-dark dark:text-ink"
                  )}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-tomato-soft px-3 py-2 text-sm text-tomato dark:bg-tomato-soft-dark dark:text-tomato-dark">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">{editing ? "Save changes" : "Add to shelf"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
