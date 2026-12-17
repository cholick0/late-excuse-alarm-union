// Five alarms, one union: relatable snooze pain, fresh twist, boss-safe.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line =
  "Sorry I'm late — I set five alarms, but they formed a union and snoozed in solidarity.";
const out = process.env.OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
