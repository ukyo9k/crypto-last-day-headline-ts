#!/usr/bin/env node
/**
 * The Headline From Crypto's Last Day — a make.fun bounty entry.
 *
 * Writes one newspaper headline, the front page of crypto's last day,
 * to /output/entry.txt. Node 22, standard library only, no network,
 * fully deterministic: the same bytes on every run.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADLINE =
  "CRYPTO, 17, DIES QUIETLY; MILLIONS MOURN FORTUNES THEY NEVER HAD";

// The grader mounts /output. OUTPUT_DIR lets a local run point elsewhere.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // The sealed gate, checked before writing: UTF-8 text, 1-200 chars,
  // one line, not only whitespace.
  if (HEADLINE.length < 1 || HEADLINE.length > 200) {
    throw new Error(
      `headline must be 1-200 characters, got ${HEADLINE.length}`,
    );
  }
  if (HEADLINE.trim().length === 0) {
    throw new Error("headline must not be only whitespace");
  }
  if (/[\r\n]/.test(HEADLINE)) {
    throw new Error("headline must be a single line");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  // No trailing newline: the file holds exactly the headline, byte for byte.
  writeFileSync(ENTRY_PATH, HEADLINE, { encoding: "utf8" });
}

main();
