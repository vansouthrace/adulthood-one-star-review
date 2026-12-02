import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence product review of adulthood: 18 words, 105 characters.
const SENTENCE =
  "One star: my check-engine light has been on for eight months and I've renamed it 'the car's personality'.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // The gate requires 1-160 UTF-8 characters, one line, at most 25 words.
  const words = SENTENCE.trim().split(/\s+/).length;
  if (SENTENCE.length < 1 || SENTENCE.length > 160 || words > 25) {
    throw new Error(`entry out of bounds: ${SENTENCE.length} chars, ${words} words`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");
}

main();
