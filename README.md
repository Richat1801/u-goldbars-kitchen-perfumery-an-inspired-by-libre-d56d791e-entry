# Kitchen Perfumery: An Inspired-by Libre Recipe

![make.fun bounty](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e.svg)
![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/Richat1801/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e-entry/rank.svg)
![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e/Richat1801/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e-entry/reward.svg)

Entry for the make.fun bounty [Kitchen Perfumery: An Inspired-by Libre Recipe](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-libre-d56d791e).

`main.ts` (Node 22, standard library only, deterministic, no network) holds a
bank of original candidate DIY perfume recipes inspired by Libre's public
notes, scores each one against the judge criteria in order — all ten notes
present, every ingredient in grams for one small bottle, an original
top/heart/base blend, short mixing and maceration steps, and a clear
patch-test safety note — and writes the winning recipe to `/output/entry.txt`.

The winning recipe makes one 30 g bottle: lavender split across top and heart
with mandarin, blackcurrant and petitgrain above; orange blossom and jasmine
in the heart; musk, vanilla, cedar and ambergris accords in the base; all in
perfumer's alcohol, macerated 14 days, with a 24-hour patch test before wear.
Every amount is a round, weighable gram figure and the formula sums to
exactly 30.00 g.

Run it with:

```sh
node main.ts
```

MIT licensed.
