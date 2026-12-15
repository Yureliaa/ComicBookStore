export interface InventoryItem {
  price: number;
  stock?: number;
}

export function calculateInventoryValue(items: InventoryItem[]): number {
  const total = items.reduce(
    (sum, item) => sum + item.price * (item.stock ?? 1),
    0,
  );
  return Math.round(total * 100) / 100;
}
