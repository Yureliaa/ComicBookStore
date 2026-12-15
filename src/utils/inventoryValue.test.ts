import { describe, expect, it } from "vitest";
import { calculateInventoryValue } from "./inventoryValue";

describe("calculateInventoryValue", () => {
  it("uses stock quantities and defaults missing quantities to one copy", () => {
    const comics = [
      { price: 10, stock: 2 },
      { price: 7.5, stock: 0 },
      { price: 4.25 },
    ];

    expect(calculateInventoryValue(comics)).toBe(24.25);
  });
});
