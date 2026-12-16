import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I'm hitting snooze one more time because I just canceled breakfast, which puts me nine minutes ahead of schedule.";

const MAX_CHARS = 120;
const charLength = [...entry].length;
if (!entry.trim() || /[\r\n]/.test(entry) || charLength > MAX_CHARS) {
  throw new Error(`Invalid snooze excuse length: ${charLength}`);
}

if (typeof process.umask === "function") {
  process.umask(0o022);
}
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
