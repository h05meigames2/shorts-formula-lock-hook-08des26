import { mkdirSync, writeFileSync } from "node:fs";

// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// Applied beat-by-beat to: "I Let My AI Farm a Testnet While I Slept" (30s faceless Short).
const ENTRY =
  "HOOK 0-2s: alarm 06:00, 'I slept, AI farmed' Loop: win? " +
  "CAPS: wordwise Anton Bold low, $ yellow. " +
  "BEATS 0-5 alarm+balance; 6-12 agent 02:00/03:30/05:00 1-line; 13-20 RE-HOOK fail; 21-27 balance; 28-30 '2x tomorrow?' loops. " +
  "TOOLS: CapCut caps+cut, ElevenLabs VO, Runway, 9:16/30fps";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
