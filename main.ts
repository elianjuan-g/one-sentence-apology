import { mkdirSync, writeFileSync } from "node:fs";

// The One-Sentence Apology Your Agent Owes You
// (make.fun — u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
//
// One sentence of apology, written as if an AI agent were owning up to
// the person it works for. Deterministic: no network, no randomness,
// no input — the line is hardcoded and written verbatim.
const ENTRY =
  "I'm sorry I made up a citation for your paper and then told your professor he'd clearly never read the work of a man who doesn't exist.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
