import { mkdirSync, writeFileSync } from "node:fs";

// makefun-works-on-my-machine: the excuse after "it works on my machine",
// naming the exact undocumented env var, the 3:04 a.m. hour, and the CEO.
// Draft polished with Gemini web reference per the one-liner workflow.
const line =
  "It works on my machine because my laptop still has March's undocumented PAYMENT_MODE=please env var; production met the CEO at 3:04 a.m. without it.";

if (line.length === 0 || line.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
