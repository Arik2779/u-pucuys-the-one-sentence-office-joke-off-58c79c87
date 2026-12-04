// The One-Sentence Office Joke-Off — program/v1 entry.
//
// Writes one original office-life joke (a single sentence, 1-199 UTF-8
// characters) to /output/entry.txt. Deterministic, no network access,
// no dependencies, no environment secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "The new intern asked what the fire drill was for, and my manager said it's the only meeting where everyone actually shows up on time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
