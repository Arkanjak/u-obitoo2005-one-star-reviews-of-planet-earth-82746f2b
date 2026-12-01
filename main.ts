import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "One star. Came for the blue-marble views; got 71% ocean, four seasons in one afternoon, and locals who keep setting the place on fire.";

if (review.length < 1 || review.length > 159 || review.includes("\n")) {
  throw new Error("review must be a single line of 1 to 159 characters");
}

function writeEntry(): string {
  try {
    mkdirSync("/output", { recursive: true });
    const target = "/output/entry.txt";
    writeFileSync(target, review);
    return target;
  } catch {
    const dir = join(import.meta.dirname, "output");
    mkdirSync(dir, { recursive: true });
    const target = join(dir, "entry.txt");
    writeFileSync(target, review);
    return target;
  }
}

const written = writeEntry();
console.log(`${review} (${review.length} chars -> ${written})`);
