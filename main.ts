// Kitchen Perfumery entry: one short DIY perfume recipe inspired by
// Libre's public notes, original rather than the proprietary formula.
// Writes entry.txt (1-800 chars) to MAKEFUN_OUTPUT_DIR or /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Freehand Lavender — Libre-inspired, 60g bottle
Original, from public notes only — not the proprietary formula. Fragrance oils/accords in whole grams for any kitchen scale.
Top: lavender 2g, mandarin 1g, blackcurrant 1g, petitgrain 1g.
Heart: lavender 1g more, orange blossom 2g, jasmine 1g.
Base: musk 1g, vanilla 1g, cedar 1g, ambergris accord 1g.
Perfumer's alcohol 47g (13g oils + 47g = 60g).
1. Away from flames, tare a clean glass bottle on the scale. Weigh in base, heart, then top, taring after each; swirl 30 seconds.
2. Add alcohol, cap, shake 1 minute, label with date.
3. Macerate 14 days in a dark cupboard: shake daily for 7 days, then leave still. Rest 2 days; decant to spray bottle, leaving sediment.
Patch test: dab inside elbow, wait 24 hours; skip if irritation appears.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
