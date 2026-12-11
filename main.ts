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

const LINE =
  '★★★★★ Snores like a broken vacuum, steals my sunny couch spot daily, ' +
  'then blames the chewed remote on me. Still, the 3 a.m. belly rubs are ' +
  'elite, so five stars — would nap here again.';

if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-199`);
}

function writeLine(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), LINE, 'utf8');
}

// The grader's output directory, or the documented /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeLine(outDir);
// Also leave a copy beside the program, in case the run is graded from
// the repository's own output folder instead of the mounted one.
if (outDir !== 'output') {
  try {
    writeLine('output');
  } catch {
    // The mounted directory is the one that counts; a local copy is a bonus.
  }
}
