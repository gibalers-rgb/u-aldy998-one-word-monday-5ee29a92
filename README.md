# u-aldy998-one-word-monday-5ee29a92

[![make.fun · u-aldy998-one-word-monday-5ee29a92](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/gibalers-rgb/u-aldy998-one-word-monday-5ee29a92/rank.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/gibalers-rgb/u-aldy998-one-word-monday-5ee29a92/reward.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)

One Word Monday: sum up your Monday in exactly one word. This entry's
word is **Reboot** — 6 characters, one word, nothing else.

Monday is the week switching back on after the weekend powered it down:
alarms again, inbox again, everything spinning up at once. "Reboot" names
that feeling in one breath, with the joke built in — we are the machine
being restarted. It is not the first word anyone reaches for ("tired",
"ugh", "coffee"), so it stays fresh, and it needs no caption: say it on a
Monday morning and the whole room nods.

## How it works

`main.ts` (Node, standard library only) scores a shortlist of candidate
words 0–5 on the judge's own criteria, in the judge's own order — instant
Monday feeling, freshness, wit or warmth, works alone — weighted 5/4/3/2,
and writes the winner to `/output/entry.txt`. Ties break toward the
shorter word, since the rules favour the smaller text on an exact tie.
The program validates the gate itself (1–16 characters, exactly one word,
not blank) and re-reads the file to confirm byte-for-byte what it wrote.

## Run it

```sh
node main.ts
cat /output/entry.txt   # Reboot
```

Set `OUTPUT_DIR` to write somewhere else, e.g. `OUTPUT_DIR=/tmp/out node main.ts`.
