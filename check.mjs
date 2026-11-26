import { readFileSync } from "node:fs";

// Verifies /output/entry.txt against the bounty gate:
// - valid UTF-8 text
// - 1 to 200 characters, not only whitespace
// - exactly one sentence (a single terminal . ! or ? at the very end,
//   no other sentence terminator anywhere in the text)
const PATH = "/output/entry.txt";

const fail = (msg) => {
  console.error(`FAIL: ${msg}`);
  process.exit(1);
};

let bytes;
try {
  bytes = readFileSync(PATH);
} catch (err) {
  fail(`cannot read ${PATH}: ${err.message}`);
}

// Strict UTF-8 decode (throws on invalid sequences).
let text;
try {
  text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
} catch {
  fail("entry is not valid UTF-8");
}

const chars = [...text]; // code points, not UTF-16 units
if (chars.length < 1 || chars.length > 200) {
  fail(`length is ${chars.length} characters, must be 1-200`);
}
if (text.trim().length === 0) {
  fail("entry is only whitespace");
}

// Exactly one sentence: one terminal punctuation mark, at the end only.
const terminators = text.match(/[.!?]/g) ?? [];
if (terminators.length !== 1) {
  fail(`found ${terminators.length} sentence terminators, expected exactly 1`);
}
if (!/[.!?]$/.test(text)) {
  fail("the single sentence terminator is not at the end of the text");
}
if (text.includes("\n")) {
  fail("entry contains a newline");
}

console.log(`PASS: ${chars.length} chars, one sentence, valid UTF-8`);
console.log(text);
