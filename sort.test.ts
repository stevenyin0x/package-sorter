import { sort } from "./sort";

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------
const pass = (label: string) => console.log(`  ✅  ${label}`);
const fail = (label: string, expected: string, got: string) =>
  console.error(`  ❌  ${label}  →  expected "${expected}", got "${got}"`);

function expect(
  label: string,
  result: string,
  expected: "STANDARD" | "SPECIAL" | "REJECTED"
) {
  result === expected ? pass(label) : fail(label, expected, result);
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
console.log("\n─── STANDARD (not bulky, not heavy) ───");
expect("small, light package", sort(10, 10, 10, 5), "STANDARD");
expect("just under volume threshold", sort(99, 99, 99, 1), "STANDARD");
expect("just under dimension threshold", sort(149, 1, 1, 1), "STANDARD");
expect("just under mass threshold", sort(10, 10, 10, 19), "STANDARD");

console.log("\n─── SPECIAL (bulky XOR heavy) ───");
// bulky only – volume
expect("volume exactly 1 000 000", sort(100, 100, 100, 1), "SPECIAL");
expect("volume over threshold", sort(200, 200, 50, 5), "SPECIAL");
// bulky only – dimension
expect("width = 150", sort(150, 1, 1, 1), "SPECIAL");
expect("height = 150", sort(1, 150, 1, 1), "SPECIAL");
expect("length = 150", sort(1, 1, 150, 1), "SPECIAL");
expect("one dim > 150", sort(200, 1, 1, 10), "SPECIAL");
// heavy only
expect("mass exactly 20", sort(10, 10, 10, 20), "SPECIAL");
expect("mass over 20", sort(10, 10, 10, 50), "SPECIAL");

console.log("\n─── REJECTED (bulky AND heavy) ───");
expect("bulky by volume + heavy", sort(100, 100, 100, 20), "REJECTED");
expect("bulky by dimension + heavy", sort(150, 1, 1, 20), "REJECTED");
expect("very large + very heavy", sort(200, 200, 200, 100), "REJECTED");

console.log("\n─── Edge cases ───");
expect("all zeros (0 volume)", sort(0, 0, 0, 0), "STANDARD");
expect("negative mass treated as light", sort(10, 10, 10, -5), "STANDARD");
expect("one dimension = 0", sort(0, 100, 100, 5), "STANDARD");

console.log();
