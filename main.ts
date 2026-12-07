// Christmas Day Bitcoin Call — writes a short BTC outlook to /output/entry.txt.
// All analysis is baked in as a constant: the grader runs with no network access.
// Gate (RULES.txt): /output/entry.txt, 1-800 characters, single entry text.
import { mkdirSync, writeFileSync } from "node:fs";

const PRICE_NOW = `Bitcoin trades near $47,000 on 7 Dec 2026, rebounding from a $40,953 weekend low on 5 Dec — its lowest since Jan 2024 — after a 48% slide this year from the $126,080 high.`;
const DRIVERS = `Three drivers decide Christmas. First, ETF flows: US spot ETFs lost $1.38bn in December's first four sessions and a record $5.78bn in November; flows must turn positive for a sustained rally. Second, the Fed: a 25bp hike to 4.00-4.25% is ~95% priced for 9 Dec; a hawkish dot plot caps risk assets. Third, the AI-encryption scare behind the weekend sell-off — if it fades, oversold dip-buying continues.`;
const CALL = `Call: $52,000 on Christmas Day, range $44,000-$58,000, confidence 40%. Wrong if ETF outflows exceed $1bn in the week to 18 Dec or BTC breaks below $41,000.`;

const OUTLOOK = [PRICE_NOW, DRIVERS, CALL].join(" ");
if (OUTLOOK.length < 1 || OUTLOOK.length > 800) {
  throw new Error(`Outlook must be 1-800 characters, got ${OUTLOOK.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", OUTLOOK, "utf8");
console.log(`Wrote /output/entry.txt (${OUTLOOK.length} chars)`);
