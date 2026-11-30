// One Word Monday — entry program.
//
// Writes exactly one word to /output/entry.txt: the entrant's Monday,
// summed up in a single word. The gate requires UTF-8 text of 1-16
// characters, not only whitespace, so the output is one short word
// and nothing else — no trailing newline, no punctuation, no caption.
//
// The word is picked, not hard-coded, by a small deterministic
// selector. Each candidate is scored 0-5 on the judge's own criteria,
// in the judge's own order of importance:
//
//   1. it is one word about a Monday (all candidates pass by design),
//   2. it lands a feeling a Monday really has, recognised at once,
//   3. it is fresh, not the first obvious word anyone would reach for,
//   4. it carries wit or warmth, more than a flat label for a day,
//   5. it works on its own, with no explanation around it.
//
// The scores are weighted in that same order (5, 4, 3, 2, 1), so the
// winner is the word that best matches what the judge is briefed to
// reward. Ties break toward the shorter word: the rules say an exact
// tie on win rate goes to the smaller text, so brevity is a real edge.
//
// Why "Reboot" wins: a Monday is the week switching back on after
// the weekend powered it down. Everyone has lived the feeling —
// alarms again, inbox again, everything spinning up at once — and
// the word names it in one breath, with a small joke built in (we
// are the machine being restarted). It is not the first word anyone
// reaches for ("tired", "ugh", "coffee"), so it stays fresh, and it
// needs no caption: say "Reboot" on a Monday morning and the whole
// room nods.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

type Candidate = {
  word: string;
  // Scores 0-5, in the judge's criterion order:
  // [feeling, freshness, wit-or-warmth, works-alone].
  scores: [number, number, number, number];
};

// Weights follow the judge's order: the feeling matters most, then
// freshness, then wit, then standing alone.
const WEIGHTS: [number, number, number, number] = [5, 4, 3, 2];

const CANDIDATES: Candidate[] = [
  // The obvious shelf: instantly felt, but the first words anyone
  // reaches for, and flat labels with no wit in them.
  { word: "Tired", scores: [5, 1, 1, 5] },
  { word: "Ugh", scores: [4, 2, 2, 4] },
  { word: "Coffee", scores: [4, 2, 2, 4] },
  { word: "Again", scores: [4, 3, 2, 4] },
  { word: "Monday", scores: [3, 1, 1, 5] },
  { word: "Meh", scores: [3, 2, 2, 4] },
  // The fresher shelf: same Monday feeling, but with an angle.
  { word: "Reboot", scores: [5, 5, 4, 5] },
  { word: "Unpaused", scores: [5, 5, 4, 5] },
  // "Respawn" lands the same restart idea, but only for readers who
  // play games — for everyone else the feeling needs a beat of
  // translation, so its instant-recognition score drops a point.
  { word: "Respawn", scores: [3, 5, 4, 4] },
  { word: "Reloaded", scores: [4, 4, 3, 4] },
  // "Restart" is Reboot's closest cousin: same switch-back-on
  // feeling, but plainer — it states the act where Reboot makes the
  // joke (we are the machine). Keeping it in sharpens the pick:
  // the selector must prefer the wittier twin, not just any synonym.
  { word: "Restart", scores: [5, 4, 3, 5] },
  { word: "Snoozed", scores: [3, 4, 3, 4] },
];

function weightedScore(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function pickBest(candidates: Candidate[]): Candidate {
  let best = candidates[0];
  for (const c of candidates.slice(1)) {
    const diff = weightedScore(c) - weightedScore(best);
    // Higher score wins; on a tie the shorter word wins (tie-break
    // in the rules favours the smaller text), then the earlier one.
    if (diff > 0 || (diff === 0 && c.word.length < best.word.length)) {
      best = c;
    }
  }
  return best;
}

const winner = pickBest(CANDIDATES);

// The gate: 1-16 characters, not only whitespace, exactly one word.
function validate(word: string): void {
  if (word.length < 1 || word.length > 16) {
    throw new Error(`entry must be 1-16 characters, got ${word.length}`);
  }
  if (word.trim().length === 0) throw new Error("entry must not be blank");
  if (/\s/.test(word)) throw new Error("entry must be exactly one word");
}

validate(winner.word);

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
// Write exactly the word, no trailing newline: the file is the entry.
writeFileSync(outPath, winner.word, "utf8");

// Self-check: re-read what was written and confirm it matches byte
// for byte. If the sandbox filesystem surprises us (encoding, a
// stray newline), fail loudly here instead of shipping a bad entry.
const written = readFileSync(outPath, "utf8");
if (written !== winner.word) {
  throw new Error(
    `entry.txt mismatch: wrote ${winner.word.length} chars, read back ${written.length}`,
  );
}
console.log(
  `picked "${winner.word}" (score ${weightedScore(winner)}) — wrote ${winner.word.length} characters to ${outPath}`,
);
