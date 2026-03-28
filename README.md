# 📦 Smarter Technology – Package Sorting

A TypeScript/Node.js solution for Smarter Technology's robotic automation factory challenge.  
The `sort` function dispatches packages to the correct stack based on their **volume** and **mass**.

---

## Rules

### Bulky
A package is **bulky** if:
- Its volume (`width × height × length`) is **≥ 1,000,000 cm³**, **OR**
- Any single dimension is **≥ 150 cm**

### Heavy
A package is **heavy** if:
- Its mass is **≥ 20 kg**

### Stacks

| Condition            | Stack        |
|----------------------|--------------|
| Neither bulky nor heavy | `STANDARD` |
| Bulky **or** heavy (not both) | `SPECIAL` |
| Both bulky **and** heavy | `REJECTED` |

---

## Function Signature

```ts
sort(width: number, height: number, length: number, mass: number): "STANDARD" | "SPECIAL" | "REJECTED"
```

- `width`, `height`, `length` — dimensions in **centimeters (cm)**
- `mass` — mass in **kilograms (kg)**

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- `npx` (bundled with npm)

> No `npm install` required — `ts-node` is invoked via `npx` and installed on first run.

---

## Running the Tests

```bash
npx ts-node --project tsconfig.json sort.test.ts
```

Expected output:

```
─── STANDARD (not bulky, not heavy) ───
  ✅  small, light package
  ✅  just under volume threshold
  ✅  just under dimension threshold
  ✅  just under mass threshold

─── SPECIAL (bulky XOR heavy) ───
  ✅  volume exactly 1 000 000
  ✅  volume over threshold
  ✅  width = 150
  ✅  height = 150
  ✅  length = 150
  ✅  one dim > 150
  ✅  mass exactly 20
  ✅  mass over 20

─── REJECTED (bulky AND heavy) ───
  ✅  bulky by volume + heavy
  ✅  bulky by dimension + heavy
  ✅  very large + very heavy

─── Edge cases ───
  ✅  all zeros (0 volume)
  ✅  negative mass treated as light
  ✅  one dimension = 0
```

---

## Project Structure

```
.
├── sort.ts          # Core sorting function
├── sort.test.ts     # Test suite (no external test framework needed)
├── tsconfig.json    # TypeScript compiler config
└── README.md
```

---

## Usage Example

```ts
import { sort } from "./sort";

sort(100, 100, 100, 20); // "REJECTED"  – bulky (vol = 1,000,000) AND heavy (20 kg)
sort(100, 100, 100, 5);  // "SPECIAL"   – bulky only
sort(10,  10,  10,  25); // "SPECIAL"   – heavy only
sort(10,  10,  10,  5);  // "STANDARD"  – neither
```
