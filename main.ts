// SPDX-License-Identifier: MIT
// What You'd Do With Your Last $100 — one line, 280 characters at most.
// The program writes that line to entry.txt in the harness output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My last $100 goes to a month of groceries: rice, eggs, beans, and oil — not because it's inspiring, but because being broke with a full stomach beats being broke and hungry while I figure out the next paycheck.";

// Staples first: a month of plain food buys clear-headed time to find
// the next income, which no inspiring splurge can do on an empty stomach.

// Gate rules: UTF-8, 1 to 280 characters, not only white space, and the
// judge reads a single line. Check all of that before writing anything.
const LIMIT = 280;

function checkEntry(text: string): string {
  const line = text.trim();
  const count = Array.from(line).length;
  if (count === 0) throw new Error("entry is blank");
  if (count > LIMIT) throw new Error(`entry has ${count} characters; the cap is ${LIMIT}`);
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must stay on one line");
  }
  // The line has to name the spend itself: keep the dollar figure in.
  if (!line.includes("$100")) {
    throw new Error("entry must say what the last $100 buys");
  }
  return line;
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), checkEntry(ENTRY), { encoding: "utf8" });
