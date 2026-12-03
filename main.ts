// One-Line Office Joke Laugh-Off — writes the entry to /output/entry.txt
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "The only thing agile in this office is how fast blame moves between teams.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), JOKE, "utf8");
}

function verify(): void {
  main();
  const file = join(outputDir(), "entry.txt");
  if (!existsSync(file)) throw new Error("entry.txt missing after run");
  const text = readFileSync(file, "utf8");
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} chars, outside the 1-200 gate`);
  }
  if (text.trim().length === 0) throw new Error("entry is only whitespace");
  console.log(`verify ok: ${JSON.stringify(text)} (${text.length} chars)`);
}

if (process.argv.includes("--verify")) {
  verify();
} else {
  main();
}
