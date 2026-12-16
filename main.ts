import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I'm hitting snooze one more time because I just canceled breakfast, which puts me nine minutes ahead of schedule.";

const MAX_CHARS = 120;
if (!entry.trim() || /[\r\n]/.test(entry) || [...entry].length > MAX_CHARS) {
  throw new Error(`Invalid entry length: ${[...entry].length}`);
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
