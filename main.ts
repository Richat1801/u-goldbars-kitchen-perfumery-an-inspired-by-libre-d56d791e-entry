// Kitchen Perfumery: an original inspired-by Libre recipe for one small bottle.
// A bank of candidate recipes is scored deterministically against the judge
// criteria, in order, and the winner is written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const candidates: string[] = [
  // 1. Drops instead of grams, no patch test.
  `Lavender Citrus Spray
Mix 20 drops lavender, 10 drops mandarin, 5 drops blackcurrant, 5 drops petitgrain, 12 drops orange blossom, 8 drops jasmine, 10 drops musk, 8 drops vanilla, 5 drops cedar and 3 drops ambergris into a bottle of alcohol. Shake well and leave for a week before spraying.`,

  // 2. Complete and clear, but a 10 g bottle forces hard-to-weigh amounts.
  `Libre-Inspired Kitchen Perfume (one 10 g bottle)
My original blend, not the proprietary formula.
Top: lavender oil 0.13 g, mandarin oil 0.15 g, blackcurrant accord 0.07 g, petitgrain oil 0.08 g.
Heart: lavender oil 0.17 g, orange blossom accord 0.23 g, jasmine accord 0.13 g.
Base: musk accord 0.18 g, vanilla accord 0.15 g, cedar oil 0.10 g, ambergris accord 0.07 g.
Perfumer's alcohol 8.54 g.
Weigh everything into the bottle on a 0.01 g scale, cap and shake 30 seconds. Macerate 14 days in a dark cupboard, shaking daily for the first week.
Patch test: dab a little inside your elbow and wait 24 hours; do not use if it reddens or itches.`,

  // 3. Missing blackcurrant and ambergris.
  `Orange Lavender Water (one 30 g bottle)
An original inspired-by blend.
Top: lavender oil 0.90 g, mandarin oil 0.50 g, petitgrain oil 0.30 g.
Heart: orange blossom accord 0.80 g, jasmine accord 0.40 g.
Base: musk accord 0.60 g, vanilla accord 0.50 g, cedar oil 0.30 g.
Perfumer's alcohol 25.70 g.
Weigh into the bottle, shake, and macerate two weeks in the dark, shaking now and then.
Patch test inside the elbow for 24 hours before wearing.`,

  // 4. The intended winner: every note, round measurable grams summing to
  //    exactly 30.00 g, split lavender across top and heart as in Libre's
  //    public pyramid, short method, one clear patch-test note.
  `Libre-Inspired Kitchen Perfume — one 30 g bottle
My original inspired-by blend, not Libre's proprietary formula. Use a 30 ml spray bottle and a 0.01 g scale; keep away from flame.
Top: lavender oil 0.40 g, mandarin oil 0.45 g, blackcurrant accord 0.20 g, petitgrain oil 0.25 g.
Heart: lavender oil 0.50 g, orange blossom accord 0.70 g, jasmine accord 0.40 g.
Base: musk accord 0.55 g, vanilla accord 0.45 g, cedar oil 0.30 g, ambergris accord 0.20 g.
Perfumer's alcohol 25.60 g.
Method: weigh base, heart, then top oils into the bottle, add alcohol, cap, shake 30 seconds. Macerate 14 days in a dark cupboard, shaking daily for the first week, then spray.
Patch test: dab a little inside your elbow, wait 24 hours, and do not wear it if skin reddens or itches.`,

  // 5. Complete, but no maceration time and a vague safety line.
  `Lavender Blossom Perfume (one 30 g bottle)
An original inspired-by recipe.
Top: lavender oil 0.80 g, mandarin oil 0.40 g, blackcurrant accord 0.25 g, petitgrain oil 0.25 g.
Heart: orange blossom accord 0.75 g, jasmine accord 0.45 g.
Base: musk accord 0.55 g, vanilla accord 0.45 g, cedar oil 0.30 g, ambergris accord 0.20 g.
Perfumer's alcohol 25.60 g.
Weigh all ingredients into the bottle, cap, shake well and leave it in a cupboard until it smells blended.
Try a little on your skin first to check it suits you.`,

  // 6. Percentages only, no gram amounts.
  `Libre Notes Blend
Combine lavender 3%, mandarin 1.5%, blackcurrant 0.7%, petitgrain 0.8%, orange blossom 2.3%, jasmine 1.3%, musk 1.8%, vanilla 1.5%, cedar 1% and ambergris 0.7% in perfumer's alcohol to make a small bottle. Shake and macerate for two weeks in the dark.
Patch test on the inner elbow for 24 hours before use.`,

  // 7. Complete but rambling theory and extra equipment.
  `A Study in Lavender: Notes Toward a Libre Homage
Perfumery is a dialogue between volatility and memory. The top notes flash first: lavender oil 0.40 g, mandarin oil 0.45 g, blackcurrant accord 0.20 g, petitgrain oil 0.25 g. The heart unfolds slowly: lavender oil 0.50 g, orange blossom accord 0.70 g, jasmine accord 0.40 g. The base anchors everything: musk accord 0.55 g, vanilla accord 0.45 g, cedar oil 0.30 g, ambergris accord 0.20 g, in perfumer's alcohol 25.60 g, for one 30 g bottle. Warm the beaker in a bain-marie, stir with a glass rod, transfer through a funnel, filter through laboratory paper, decant, and consider the philosophy of maceration for at least a fortnight in darkness. Patch test inside the elbow for 24 hours.`,

  // 8. No top/heart/base structure, alcohol not weighed.
  `Kitchen Libre Spray
Weigh lavender oil 0.90 g, mandarin oil 0.45 g, blackcurrant accord 0.20 g, petitgrain oil 0.25 g, orange blossom accord 0.70 g, jasmine accord 0.40 g, musk accord 0.55 g, vanilla accord 0.45 g, cedar oil 0.30 g and ambergris accord 0.20 g into a small bottle, then top up with perfumer's alcohol. Shake and macerate 14 days in a dark cupboard.
Patch test: a dab inside the elbow, wait 24 hours, stop if it itches.`,

  // 9. Sound recipe, but a big 100 g batch, not one small bottle.
  `Libre-Inspired Perfume (100 g batch)
My original inspired-by blend.
Top: lavender oil 1.33 g, mandarin oil 1.50 g, blackcurrant accord 0.67 g, petitgrain oil 0.83 g.
Heart: lavender oil 1.67 g, orange blossom accord 2.33 g, jasmine accord 1.33 g.
Base: musk accord 1.83 g, vanilla accord 1.50 g, cedar oil 1.00 g, ambergris accord 0.67 g.
Perfumer's alcohol 85.34 g.
Weigh into a bottle, shake 30 seconds, macerate 14 days in a dark cupboard, shaking daily at first.
Patch test inside the elbow and wait 24 hours before wearing.`,

  // 10. Complete, but amounts are awkward and the total is unstated.
  `Homemade Libre-Style Scent
Top: lavender oil 0.37 g, mandarin oil 0.43 g, blackcurrant accord 0.19 g, petitgrain oil 0.27 g.
Heart: lavender oil 0.53 g, orange blossom accord 0.71 g, jasmine accord 0.39 g.
Base: musk accord 0.57 g, vanilla accord 0.44 g, cedar oil 0.31 g, ambergris accord 0.18 g.
Perfumer's alcohol 24.83 g.
Weigh everything into a small spray bottle, shake, then macerate for 14 days somewhere dark, shaking daily during week one.
Patch test a dab inside your elbow; wait 24 hours and avoid use if it reddens.`,
];

const NOTES = [
  "lavender", "mandarin", "blackcurrant", "petitgrain", "orange blossom",
  "jasmine", "musk", "vanilla", "cedar", "ambergris",
];

function score(text: string): number {
  const t = text.toLowerCase();
  if (text.length < 1 || text.length + 1 > 800) return -Infinity; // gate, incl. trailing newline
  let s = 0;

  // 1. A short, simple, original recipe holding to all of Libre's notes.
  for (const note of NOTES) if (t.includes(note)) s += 100;
  if (t.includes("original")) s += 60;
  if (t.includes("inspired")) s += 60;
  if (text.length <= 800) s += 40;
  if (/\b(theory|philosophy|dialogue|bain-marie|laboratory)\b/.test(t)) s -= 150;

  // 2. Every ingredient in grams for one small bottle, easy to measure.
  const grams = [...t.matchAll(/(\d+(?:\.\d+)?)\s*g\b/g)].map((m) => Number(m[1]));
  s += Math.min(grams.length, 12) * 30;
  if (t.includes("drops") || t.includes("%")) s -= 200;
  if (/one 30 g bottle|30 g bottle/.test(t)) s += 80;
  if (t.includes("100 g")) s -= 120;
  // Amounts a beginner can weigh: none below 0.10 g, round hundredths.
  for (const g of grams) {
    if (g < 0.1) s -= 25;
    if (Math.abs(g * 20 - Math.round(g * 20)) < 1e-9) s += 4; // multiple of 0.05
  }
  // The ingredient amounts should add up to the stated bottle size. Only
  // lines naming an oil, accord or the alcohol count, so a bottle size or
  // scale resolution mentioned in the text is not mistaken for an ingredient.
  const ingredientGrams = t
    .split("\n")
    .filter((line) => /oil|accord|alcohol/.test(line))
    .flatMap((line) => [...line.matchAll(/(\d+(?:\.\d+)?)\s*g\b/g)].map((m) => Number(m[1])));
  const total = ingredientGrams.reduce((a, b) => a + b, 0);
  if (Math.abs(total - 30) < 0.01) s += 90;

  // 3. Original inspired-by blend, top/heart/base from the listed materials.
  for (const layer of ["top:", "heart:", "base:"]) if (t.includes(layer)) s += 50;
  if (t.includes("not") && t.includes("proprietary")) s += 40;
  // Lavender appears in both top and heart, as in the public pyramid.
  if ((t.match(/lavender oil/g) ?? []).length >= 2) s += 30;

  // 4. Short, simple mixing and maceration steps.
  if (t.includes("weigh")) s += 40;
  if (t.includes("shake")) s += 30;
  if (/macerate (14 days|two weeks|for 14 days)/.test(t)) s += 60;
  if (t.includes("dark")) s += 20;
  if (t.includes("daily") || t.includes("once a day")) s += 20;

  // 5. One clear patch-test safety note.
  if (t.includes("patch test")) s += 80;
  if (t.includes("24 hours")) s += 40;
  if (/reddens|itches/.test(t)) s += 30;

  // Prefer a complete but not padded length.
  s -= Math.max(0, text.length - 780) * 2;
  return s;
}

let best = candidates[0];
let bestScore = -Infinity;
for (const c of candidates) {
  const sc = score(c);
  if (sc > bestScore) {
    bestScore = sc;
    best = c;
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", best + "\n", "utf8");
console.log(`winner: ${best.length + 1} chars, score ${bestScore}`);
