// The cake trolley's two prices remain unassigned; never promote either to a dish.
// Accept only the exact duplicated split price block observed in the source.
const heldSplitCake = [
  "dkk 85", "/", "dkk 120", "cakes & tarts",
  "from the cake trolley - per piece", "dkk 85", "/", "dkk 120",
] as const;

export function palaegadeHeldCakeEnd(lines: readonly string[], start: number, section: string): number | null {
  if (section !== "Cheese & Dessert" || !Number.isInteger(start) || start < 0) return null;
  return heldSplitCake.every((value, index) => lines[start + index] === value)
    ? start + heldSplitCake.length
    : null;
}
