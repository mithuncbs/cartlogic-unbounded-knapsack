import type { Product } from "@/types";

export const STARTER_PRODUCTS: Product[] = [
  { id: "seed_apple", name: "Apple Crate", weight: 3, profit: 7, emoji: "🍎", createdAt: 1 },
  { id: "seed_bread", name: "Sourdough Loaf", weight: 2, profit: 5, emoji: "🍞", createdAt: 2 },
  { id: "seed_cheese", name: "Aged Cheddar Wheel", weight: 5, profit: 13, emoji: "🧀", createdAt: 3 },
  { id: "seed_honey", name: "Honey Jar", weight: 1, profit: 3, emoji: "🍯", createdAt: 4 },
  { id: "seed_wine", name: "Bottle of Wine", weight: 4, profit: 11, emoji: "🍷", createdAt: 5 },
  { id: "seed_coffee", name: "Coffee Beans Bag", weight: 2, profit: 6, emoji: "☕", createdAt: 6 },
  { id: "seed_avocado", name: "Avocado Box", weight: 6, profit: 14, emoji: "🥑", createdAt: 7 },
  { id: "seed_fish", name: "Fresh Salmon", weight: 7, profit: 17, emoji: "🐟", createdAt: 8 },
];

export const EMOJI_CHOICES = [
  "🛒", "🍎", "🍌", "🍇", "🍞", "🧀", "🍯", "🍷", "☕", "🥑",
  "🐟", "🥩", "🥕", "🥔", "🧅", "🌽", "🍫", "🥐", "🍕", "🍩",
  "🧃", "🥫", "🧴", "📦", "🧺", "🍋", "🍓", "🥦", "🍆", "🌶️",
];
