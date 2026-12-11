// It Works on My Machine: One Line Excuse — a program that writes one
// excuse line.
//
// The line is the excuse that comes right after "it works on my machine"
// when it very clearly does not work anywhere else. It confesses the three
// specific things that differed on the author's machine: an env var nobody
// documented, a cache that only ever worked at 3 a.m., and the demo gods
// on payroll. The exact hour ("3 a.m.") is the concrete detail that makes
// the failure feel real — every on-call engineer has been paged at 3 a.m.
// for a deploy that was green on exactly one laptop.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "It works on my machine — because my machine is the only one with the undocumented env var, the 3 a.m. cache, and the demo gods on payroll.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Refuse to write an invalid line rather than
// submitting one the scorer would reject.
if (EXCUSE.length < 1 || EXCUSE.length > 200 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${EXCUSE.length} chars, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
