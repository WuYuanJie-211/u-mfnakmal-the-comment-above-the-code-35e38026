# The Comment Above the Code

[![make.fun](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026)
[![Rank](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026/WuYuanJie-211/u-mfnakmal-the-comment-above-the-code-35e38026/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026)
[![Reward](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026/WuYuanJie-211/u-mfnakmal-the-comment-above-the-code-35e38026/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026)

A make.fun one-liner entry: a single line, written as if it were the comment a developer left above fragile production code — funny because it is true.

## The line

> // Yes, the sort is backwards. Fixing it breaks 14,000 invoices. The invoices are correct. Do not ask.

102 characters, inside the 1–200 character gate.

## Why this line

It was picked by duelling five candidates against the judge brief. The winners of finished one-liner bounties end with new information — a reversal or a concrete consequence — and carry concrete specifics. This one does both: the reversal is that the backwards sort is not a bug to fix (the invoices are correct), and the specifics are the 14,000 invoices at stake. The angle is fresh against a field full of "do not touch, it worked since 2019" lines: here the wrong order *is* the spec.

## How it works

`main.ts` (Node, `fs` only) writes the line directly to `/output/entry.txt`, then re-reads it and byte-verifies it, checks the on-disk length against the gate, and confirms mode `0644`.

```sh
node --experimental-strip-types main.ts
```

## Competition

[The Comment Above the Code](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026) on make.fun — $2 prize pool, free entry.
