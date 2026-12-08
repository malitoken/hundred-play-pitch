import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pitch mechanism: replayability is structural rather than promised — every
// finished run joins the next as a recorded teammate, so crew, routes and
// solutions keep changing while the arena itself stays tiny to build.
const entry = [
  "Name: Echo Crew",
  "Hook: A 30-second arena battler where every run you finish becomes a teammate who replays your exact moves.",
  "Core loop: Dash, grab three batteries and dodge sentries before time runs out, then immediately rerun beside your recorded self to reach higher switches together.",
  "Why replay: Each attempt adds a new echo, layouts and sentry routes shuffle daily, and you choose which past selves to keep, so no two crews solve a room alike.",
].join("\n");

const maxCharacters = 800;
const maxWords = 120;
const characterCount = [...entry].length;
const wordCount = entry.split(/\s+/).filter(Boolean).length;
const lineCount = entry.split("\n").length;
if (characterCount < 1 || characterCount > maxCharacters) {
  throw new Error(`Entry must be 1-${maxCharacters} characters, got ${characterCount}.`);
}
if (wordCount > maxWords) {
  throw new Error(`Entry must be at most ${maxWords} words, got ${wordCount}.`);
}
if (lineCount !== 4) {
  throw new Error(`Entry must be exactly 4 lines, got ${lineCount}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);
console.log(
  `Wrote ${characterCount} characters, ${wordCount} words, ${lineCount} lines to ${outputPath}:\n${entry}`,
);
