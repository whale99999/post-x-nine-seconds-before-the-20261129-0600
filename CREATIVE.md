# Creative notes — "Nine Seconds Before the Deadline"

## Why this video

The brief is the last ten seconds before a contest closes: entries arriving,
the scoreboard settling, the moment it locks, what was at stake, what the
last entry was. The hook is the countdown itself — a giant 9 fills the frame
in the first two seconds, so a scroller knows instantly this is about a
deadline running out. The leaderboard visibly moves (stakes you can watch
change), then a hard LOCKED stamp ends the tension, and the payoff lines say
the stakes out loud. On-topic, no gimmicks.

## Shot list (18 s, 1920×1080, 30 fps)

- 0:00–0:02 — HOOK. Giant "9" centre-right, "SECONDS LEFT" under it,
  leaderboard top 5 on the left. Header: "MAKE.FUN - CONTEST CLOSING",
  "$100 - TOP 50 PLACES".
- 0:00–0:09 — Countdown 9→1. Leaderboard shuffles twice as entries land:
  entry #47 (COMET jumps to #2) at 00:08, entry #48 at 00:04, entry #49
  (COMET takes #1, 9488) at 00:01. Bottom ticker accumulates each landing.
- 0:09–0:12 — The lock. Red "LOCKED" stamp replaces the timer, "BOARD
  FROZEN" under it, leaderboard frozen with COMET #1.
- 0:12–0:15.5 — The stakes, plainly: "AT STAKE - $100 - TOP 50 PLACES" /
  "LAST ENTRY - #49 - A 9-SECOND VIDEO - 1 SECOND TO SPARE".
- 0:15.5–0:18 — make.fun referral end card (press pack 16:9 transparent
  webm, used as-is, laid over the frozen last frame). Once the card rests
  (~1.43 s in), the entrant's referral code 881py9z1 is typed into its field
  in dark ink.

## On-screen text (all of it)

"MAKE.FUN - CONTEST CLOSING" / "$100 - TOP 50 PLACES" / "LEADERBOARD" /
"9 … 1" + "SECONDS LEFT" / "ENTRY #47 LANDED - 00:08" / "ENTRY #48 LANDED -
00:04" / "ENTRY #49 LANDED - 00:01 - THE LAST ONE" / "LOCKED" / "BOARD
FROZEN" / "AT STAKE - $100 - TOP 50 PLACES" / "LAST ENTRY - #49 - A
9-SECOND VIDEO - 1 SECOND TO SPARE" / end card + referral code 881py9z1.

## How it was made

Programmatic ffmpeg render in the build session: one `color` source with a
`drawtext` filter chain for the 15.5 s countdown/lock segment, then a second
pass that freezes the last frame, overlays the press-pack card webm (alpha)
for the final 2.5 s, and draws the referral code into the card's field per
the manifest geometry (code box x=432 y=694, 62 px mono, ink #191419).
Frames were inspected at 0.5 / 4.5 / 8.5 / 10.5 / 14 / 16.0 / 17.5 s and
corrected in-session. No AI video generation, no stock footage.
