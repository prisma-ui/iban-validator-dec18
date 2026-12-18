import { readFileSync, writeFileSync, readdirSync } from "node:fs";

// One pass over the raw bytes. Spaces are skipped and a-z upper-cased
// as they come; the rearranged number (characters from the fifth on,
// then the first four) is accumulated in a plain number and reduced
// mod 97 only when it grows large, so no BigInt and no per-line
// string work. Answers are written into a preallocated buffer.
const name = readdirSync("/input")[0];
const data = readFileSync("/input/" + name);
let out = Buffer.alloc(Math.max(1024, data.length));
let o = 0;

let pos = 0; // index among non-space characters of the current line
let c0 = 88; // country letters, default 'X'
let c1 = 88;
let f0 = 0; // first four character codes, replayed at line end
let f1 = 0;
let f2 = 0;
let f3 = 0;
let valid = true;
let skip = false; // first two characters are not both letters: XX
let acc = 0; // running value of the rearranged number, mod 97 pending
let pending = false; // any byte seen since the last newline

function feed(code: number): void {
  // Accumulate one character (digit or letter) into acc.
  if (acc > 1e13) acc %= 97;
  if (code <= 57) acc = acc * 10 + (code - 48);
  else acc = acc * 100 + (code - 55); // A=10 .. Z=35
}

function finishLine(): void {
  let ok = false;
  if (!skip && valid && pos >= 15 && pos <= 34) {
    feed(f0);
    feed(f1);
    feed(f2);
    feed(f3);
    ok = acc % 97 === 1;
  }
  if (o + 11 > out.length) {
    const bigger = Buffer.alloc(out.length * 2);
    out.copy(bigger);
    out = bigger;
  }
  out[o++] = skip || pos < 2 ? 88 : c0;
  out[o++] = skip || pos < 2 ? 88 : c1;
  out[o++] = 32;
  if (ok) {
    out[o++] = 86; // V
    out[o++] = 65; // A
    out[o++] = 76; // L
    out[o++] = 73; // I
    out[o++] = 68; // D
  } else {
    out[o++] = 73; // I
    out[o++] = 78; // N
    out[o++] = 86; // V
    out[o++] = 65; // A
    out[o++] = 76; // L
    out[o++] = 73; // I
    out[o++] = 68; // D
  }
  out[o++] = 10;
  pos = 0;
  valid = true;
  skip = false;
  acc = 0;
  pending = false;
}

for (let i = 0; i < data.length; i++) {
  let code = data[i];
  if (code === 10) {
    finishLine();
    continue;
  }
  pending = true;
  if (code === 32 || skip) continue;
  if (code >= 97 && code <= 122) code -= 32;
  const isLetter = code >= 65 && code <= 90;
  const isDigit = code >= 48 && code <= 57;
  if (pos === 0) {
    if (!isLetter) skip = true;
    else {
      c0 = code;
      f0 = code;
    }
  } else if (pos === 1) {
    if (!isLetter) skip = true;
    else {
      c1 = code;
      f1 = code;
    }
  } else if (pos === 2) {
    f2 = code;
    if (!isDigit) valid = false;
  } else if (pos === 3) {
    f3 = code;
    if (!isDigit) valid = false;
  } else if (isDigit || isLetter) {
    // feed() inlined: this is the hot path, millions of characters.
    if (acc > 1e13) acc %= 97;
    acc = isDigit ? acc * 10 + (code - 48) : acc * 100 + (code - 55);
  } else {
    valid = false;
  }
  pos++;
}
if (pending) finishLine();

writeFileSync("/output/" + name.slice(0, -3) + ".out", out.subarray(0, o));
