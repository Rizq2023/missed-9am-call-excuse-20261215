// One-line excuse for missing the 9 a.m. call, inside the 120-char gate.
// Water cut at 8:55, mid-shampoo, forces the kettle rinse; the kettle is
// why the hair keeps the whistle afterwards, so the closer is earned by
// the same mechanism that caused the miss, not bolted on.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "Sorry, the building cut our water at 8:55, mid-shampoo. " +
  "I rinsed with the kettle. My hair still whistles when it dries.";

function guard(text: string): void {
  const trimmed = text.trim();
  if (trimmed !== text) throw new Error("entry has stray whitespace");
  if (trimmed.length < 1 || trimmed.length > 120) {
    throw new Error(`entry length ${trimmed.length} outside 1..120`);
  }
  if (/[\r\n]/.test(trimmed)) throw new Error("entry must be one line");
  if (!/[A-Za-z]/.test(trimmed)) throw new Error("entry needs words");
}

guard(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
const back = readFileSync("/output/entry.txt", "utf8").trim();
guard(back);
if (back !== line) throw new Error("read-back mismatch");
console.log(back);
console.log(`wrote ${line.length} characters`);
