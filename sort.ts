/**
 * Dispatches a package to the correct stack based on its volume and mass.
 *
 * Rules:
 *  - Bulky: volume >= 1,000,000 cm³  OR  any single dimension >= 150 cm
 *  - Heavy: mass >= 20 kg
 *
 *  - REJECTED  → bulky AND heavy
 *  - SPECIAL   → bulky OR  heavy (but not both)
 *  - STANDARD  → neither bulky nor heavy
 *
 * @param width  - cm
 * @param height - cm
 * @param length - cm
 * @param mass   - kg
 * @returns "STANDARD" | "SPECIAL" | "REJECTED"
 */
export function sort(
  width: number,
  height: number,
  length: number,
  mass: number
): "STANDARD" | "SPECIAL" | "REJECTED" {
  const volume = width * height * length;

  const isBulky =
    volume >= 1_000_000 ||
    width >= 150 ||
    height >= 150 ||
    length >= 150;

  const isHeavy = mass >= 20;

  if (isBulky && isHeavy) return "REJECTED";
  if (isBulky || isHeavy) return "SPECIAL";
  return "STANDARD";
}
