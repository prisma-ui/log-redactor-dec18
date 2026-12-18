import { readFileSync, writeFileSync, readdirSync } from "node:fs";

// The three patterns are pure ASCII, so the log is handled as latin1:
// every byte maps to one character, non-ASCII bytes stay non-word
// characters exactly as their UTF-8 decoding would, and the output
// bytes are the input bytes outside the three replacements. That
// skips a UTF-8 decode/encode round trip over megabytes of log.
// The replacements run in the brief's order, each over the whole
// text, so a key inside an email is masked before the email pass
// sees it, just as the specification's three replace calls do. A
// pass is skipped only when its trigger character is absent, which
// the native includes scan settles faster than the regex would.
const name = readdirSync("/input")[0];
let text = readFileSync("/input/" + name, "latin1");

if (text.includes("_")) {
  text = text.replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]");
}
if (text.includes("@")) {
  text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]");
}
text = text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, "[CARD]");

writeFileSync("/output/" + name.slice(0, -3) + ".out", text, "latin1");
