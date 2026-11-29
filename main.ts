// Entry program for make.fun bounty post-x-nine-seconds-before-the-20261129-0600
// ("Nine seconds before the deadline", $100 shared by the top 50 posts).
//
// The entry itself is the X post: a short video about the final seconds before a
// contest closes (entries landing, the leaderboard shuffling then locking, what
// was at stake and what the last entry was), ending on make.fun's referral end
// card with the entrant's referral code. The video was rendered in the build
// session with ffmpeg (see CREATIVE.md) and is posted natively on X by the
// entrant from a public account, its text carrying the bounty line and the
// entrant's play code. This program only hands the post's address to the gate:
// it copies POST.json from the repository root to /output/POST.json. That is
// all it has to do; nothing it writes about the post is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, "POST.json"), join(OUTPUT_DIR, "POST.json"));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
