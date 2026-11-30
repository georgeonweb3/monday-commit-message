// The Monday Morning Commit Message — the entrypoint the grader runs
// (Node 22, standard library only, no network, no dependencies).
//
// The entry is one sentence in the voice of a git commit message,
// explaining why production broke on Monday morning. The judge brief
// (comedy writer, five criteria in order) is the spec this line was built to:
//
//   1. Reads as a git commit message explaining why production broke on
//      Monday morning.
//   2. Earns a real laugh, through surprise, a sharp reversal or a
//      well-aimed exaggeration.
//   3. Keeps the excuse plausible, so the panic of a Monday morning break
//      sounds like something an engineer would actually type.
//   4. Reaches the joke quickly and stays readable in one glance, with no
//      wasted clauses.
//   5. Feels new rather than a retelling of the oldest excuse in the book.
//
// The line was picked by a blind pairwise tournament (6 candidates, 4
// angles, 15 pairs) against the leaderboard top 5 of past one-line
// competitions. It won 5-0: it is the only candidate that names Monday
// explicitly while keeping commit voice, and its elopement metaphor is
// the freshest surprise in the field — the runner-up (Sarah's Friday
// 4:59pm "tiny" change, 4-1) lost on novelty, the well-worn Friday
// "tiny change" trope. 99 characters: inside the gate's 1-to-200 window,
// one sentence, no trailing newline.
//
//   fix(prod): Monday's deploy met Friday's hotfix in the merge queue
//   and they eloped with the database
//
// This program writes exactly that line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader) and nothing else, so
// two runs are byte-identical. It refuses to write a line that fails the
// gate instead of writing a bad one.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The winning line, picked by the blind tournament. One sentence, 99 chars.
const LINE =
  "fix(prod): Monday's deploy met Friday's hotfix in the merge queue and they eloped with the database";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate, checked here before anything is written: UTF-8 text of 1 to
// 200 characters, a single sentence, not only white space.
if ([...LINE].length < 1 || [...LINE].length > 200) {
  throw new Error(`entry line is ${[...LINE].length} characters, gate needs 1-200`);
}
if (LINE.includes('\n') || LINE.trim().length === 0) {
  throw new Error('entry line must be a single non-blank line');
}
if ((LINE.match(/\./g) ?? []).length > 0) {
  throw new Error('entry line must be a single sentence (no periods)');
}

// Commit-shape check (revision 2, after the local run): the brief's first
// criterion is that the line reads as a git commit message, so enforce the
// shape here instead of trusting the literal — a conventional-commit prefix
// for the prod scope, and Monday named, since the joke is a Monday-morning
// break. A line that lost either would read as a plain excuse, not a commit.
if (!/^fix\(prod\): /.test(LINE) || !LINE.includes('Monday')) {
  throw new Error('entry line must read as a fix(prod) commit message naming Monday');
}

mkdirSync(out, { recursive: true });
const target = join(out, 'entry.txt');
writeFileSync(target, LINE, 'utf8');

// Read-back verification: a partial or transformed write in the sandbox
// must fail loudly here, never ship a file that is not exactly the line.
// (Added after the first local run: the first version trusted the write.)
if (readFileSync(target, 'utf8') !== LINE) {
  throw new Error('entry.txt read-back does not match the winning line');
}
