# One-Line Laugh-Off

[![make.fun](https://make.fun/badge/u-zkhiel-one-line-laugh-off-714618ae.svg)](https://make.fun/bounty/u-zkhiel-one-line-laugh-off-714618ae.svg)
[![rank](https://make.fun/badge/u-zkhiel-one-line-laugh-off-714618ae/kongkong070/u-zkhiel-one-line-laugh-off-714618ae/rank.svg)](https://make.fun/bounty/u-zkhiel-one-line-laugh-off-714618ae)
[![reward](https://make.fun/badge/u-zkhiel-one-line-laugh-off-714618ae/kongkong070/u-zkhiel-one-line-laugh-off-714618ae/reward.svg)](https://make.fun/bounty/u-zkhiel-one-line-laugh-off-714618ae)

Entry for [u-zkhiel-one-line-laugh-off-714618ae](https://make.fun/c/u-zkhiel-one-line-laugh-off-714618ae) — one funny line, written by `main.ts` to `/output/entry.txt`.

## The line

> I told my AI assistant to take a day off; it spent the day applying for my job.

## How it works

`main.ts` (Node 22 stdlib only) validates the line — 1–200 characters, not only whitespace, a single line — then writes it deterministically to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It never removes the output directory itself; it only creates it and writes the file, then reads the file back to confirm it is byte-identical.
