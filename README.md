# u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6

[![make.fun · u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/daring-falcon-58/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/daring-falcon-58/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

One warning label for the box of a human being — the whole submission:

> WARNING: Will apologise to furniture it walks into, then apologise for apologising.

## Methodology (what the judge compares, and how this line was chosen)

The brief (competition.yaml + RULES.txt, read in full before writing anything)
fixes the task: one line of plain text, at most 25 words, funny and painfully
accurate, recognisable to anyone. The judge (z-ai/glm-5.3-flash, pairwise,
margin 1–5, each pair judged in both orders) weighs, most important first:

1. Reads as a warning label for a human being in one plain sentence.
2. Names a truth about people that almost everyone recognises in themselves.
3. Earns a real laugh through wit, surprise or understatement rather than shock.
4. Keeps to one line, plain text and at most 25 words, with no notes or formatting.
5. Is specific and quotable enough that someone would repeat it to a friend.

36 candidate lines were written and scored 0–5 on each criterion with written
notes (full matrix in the builder workdir's CANDIDATES.md). Three tied at
24/25; the tie-break (tightest line, twist in the final word) picked this one:
12 words, 83 chars, double-apology twist landing in the final word
("apologising"). Alternates: "Will rehearse arguments in the shower that it
will never have out loud" (24/25), then "Will confidently Google its symptoms,
then diagnose itself with three rare diseases" (24/25).

Originality: all 36 lines were authored in the builder session. The live-feed
text comparison could not be run at build time — the feed API returns zero
entries while blind rounds run (verified: leaderboard `shape=feed` → HTTP 200,
`entries: []`) — so the parent must re-check the feed before submitting and
swap to an alternate if the exact line appears. A web verbatim check found no
exact match for the chosen sentence (the "apologise to furniture" trope itself
is well known; the double-apology twist is not found anywhere). The house
anchors/rungs are sealed in the dev kit (revealed only in the final kit), so
no anchor text could be reproduced or checked; the line is original authorship.

Gate: `/output/entry.txt` must be UTF-8 text of 1–180 characters, not only
white space. This entry: **83 characters / 83 bytes, 12 words, 1 line, no
trailing newline** — the file holds exactly the line. The program also enforces
the 1–180 gate itself and fails loudly instead of writing an invalid file.

## How it works

`main.ts` (Node 22+, stdlib only, no network) writes the chosen line to
`/output/entry.txt`. Run locally with `node main.ts`.
