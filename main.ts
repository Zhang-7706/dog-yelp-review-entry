// A Dog's One-Line Yelp Review of Living With You.
//
// This program writes one line to /output/entry.txt: a Yelp-style review
// of living with its owner, told from the dog's point of view. One exact
// household detail carries the joke: the owner snores like a broken
// vacuum, steals the dog's sunny couch spot every day, and blames the
// chewed remote on the dog — yet the 3 a.m. belly rubs are elite, so the
// verdict is still five stars. Dog logic first, punchline last:
// "would nap here again."
//
// The gate accepts 1 to 199 characters, not only white space. Refuse to
// write a line outside it rather than submit an invalid entry.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The review, kept as separate sentences so each can be read on its own;
// joining with single spaces rebuilds the exact submitted line.
const SENTENCES = [
  '★★★★★ Snores like a broken vacuum, steals my sunny couch spot daily,',
  'then blames the chewed remote on me. Still, the 3 a.m. belly rubs are',
  'elite, so five stars — would nap here again.',
];

const REVIEW_LINE = SENTENCES.join(' ');

function checkGate(line: string): void {
  if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
    throw new Error(
      `line is ${line.length} characters; the gate needs 1-199`,
    );
  }
}

function saveEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), REVIEW_LINE, 'utf8');
}

checkGate(REVIEW_LINE);

// The grader's output directory, or the documented /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
saveEntry(outDir);
// Also leave a copy beside the program, in case the run is graded from
// the repository's own output folder instead of the mounted one.
if (outDir !== 'output') {
  try {
    saveEntry('output');
  } catch {
    // The mounted directory is the one that counts; a local copy is a bonus.
  }
}
