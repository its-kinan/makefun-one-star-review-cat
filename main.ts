// One-Star Review, Written by the Cat.
//
// A deterministic program: it writes one one-star review, in the voice of
// a house cat, of its owner's work-from-home setup, to /output/entry.txt.
// No input, no network, no clock, no randomness: the same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. He moved my sunny spot for a second monitor, then acts surprised when his keyboard types in cat.";

// The sealed scorer's gate: UTF-8 text of 1 to 130 characters, not only
// whitespace. Fail loudly here rather than ship an invalid entry.
if (REVIEW.length < 1 || REVIEW.length > 130 || REVIEW.trim().length === 0) {
  throw new Error(`review fails the gate at ${REVIEW.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
