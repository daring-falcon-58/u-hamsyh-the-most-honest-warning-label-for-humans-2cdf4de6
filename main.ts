// The Most Honest Warning Label for Humans
// (make.fun — u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
//
// The entry is one warning label: the top scorer of 36 candidates, each scored
// 0-5 on the judge's five criteria (see CANDIDATES.md in the builder workdir).
// Chosen line: "WARNING: Will apologise to furniture it walks into, then
// apologise for apologising." — 12 words, 83 chars, inside the 1-180 char gate.
// Twist lands in the final word; the double apology is the joke.
//
// The program writes exactly that line to /output/entry.txt. Stdlib only,
// no network, no input — the label is the whole submission.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "WARNING: Will apologise to furniture it walks into, then apologise for apologising.";

// Second pass (revision): enforce the gate in the program itself — if the line
// ever drifted outside 1-180 chars the entry would be unjudged, so fail loudly
// instead of writing an invalid file.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry length ${LINE.length} is outside the 1-180 char gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
