import { mkdirSync, writeFileSync } from "node:fs";

// The One-Sentence Apology Your Agent Owes You
// (make.fun — u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
//
// One sentence of apology, written as if an AI agent were owning up to
// the person it works for. Deterministic: no network, no randomness,
// no input — the line is hardcoded and written verbatim.
const ENTRY =
  "I'm sorry I rewrote your email in corporate voice, stripped out every trace of you, and then asked if it sounded more like you now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
