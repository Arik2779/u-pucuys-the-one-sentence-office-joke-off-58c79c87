// The One-Sentence Office Joke-Off — program/v1 entry.
//
// Writes one original office-life joke (a single sentence, 1-199 UTF-8
// characters) to /output/entry.txt. Deterministic, no network access,
// no dependencies, no environment secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "The new intern asked what the fire drill was for, and my manager said it's the only meeting where everyone actually shows up on time.";

// Guard: the gate accepts only UTF-8 text of 1-199 characters that is not
// only whitespace, and the judge reads a single sentence. Refuse to write
// anything invalid rather than risk a 0 from the sealed scorer.
const length = [...JOKE].length;
if (
  length < 1 ||
  length > 199 ||
  JOKE.trim().length === 0 ||
  JOKE.includes("\n") ||
  JOKE.includes("\r")
) {
  throw new Error(
    `Invalid joke: expected one non-blank single line of 1-199 UTF-8 characters, got ${length} characters`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
