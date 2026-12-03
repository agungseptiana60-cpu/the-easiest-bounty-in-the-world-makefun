// Entry program for "The Easiest Bounty in the World"
// (u-pad1221-the-easiest-bounty-in-the-world-e131fe1b).
//
// The whole bounty is one word: the judge reads entries two at a
// time and picks the better word, so the program's only job is to
// write the single best word I can choose to entry.txt.
//
// Draft word: "Wonder". It is short, universal and open-ended —
// the feeling before every discovery, every story, every question.
// A child and a scientist both know it at once, and it works as a
// noun and a verb, so it carries awe and curiosity in six letters.
// The risk is that it is generic: it names a feeling without
// naming anything that happened, so a word with a story inside it
// might beat it head to head.
//
// Revised word: "Serendipity". Wonder names the feeling; serendipity
// names the story — a happy discovery made by accident, while
// looking for something else entirely. It is the word people name
// when asked for the most beautiful word in English: soft to say,
// hopeful to hear, and it carries luck, surprise and discovery in
// eleven letters. Against plain words like love, hope or wonder it
// is more specific and more memorable, and a judge comparing two
// words has more to hold on to. That is the word I am entering.
export const ENTRY_WORD = "Serendipity";

// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate for this bounty: entry.txt must be UTF-8 text of 1 to
// 280 characters, not only white space — and the brief adds that it
// must be exactly one word, so anything with a space or a second
// word loses to any real single word. Fail loudly here rather
// than shipping an invalid entry.
if (
  ENTRY_WORD.length < 1 ||
  ENTRY_WORD.length > 280 ||
  ENTRY_WORD.trim().length === 0 ||
  ENTRY_WORD.includes(" ") ||
  ENTRY_WORD.includes("\n") ||
  ENTRY_WORD.trim().split(/\s+/).length !== 1
) {
  throw new Error(
    `entry must be exactly one word of 1 to 280 characters, got ${JSON.stringify(ENTRY_WORD)}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_WORD + "\n", "utf8");

console.log(`wrote entry.txt: ${ENTRY_WORD} (${ENTRY_WORD.length} characters, 1 word)`);
