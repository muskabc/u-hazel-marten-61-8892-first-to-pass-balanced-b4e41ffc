// Balanced brackets checker.
//
// Reads the single /input/<id>.in file and writes /output/<id>.out with
// one lowercase "true" or "false" line per input line.
//
// The scan works on raw bytes. The six bracket characters and LF are
// ASCII, and UTF-8 encodes every non-ASCII character using only bytes
// of 0x80 and above, so no byte of a multi-byte character can be
// mistaken for a bracket or a line ending. That makes look-alike
// Unicode brackets, separator characters, control characters, quotes
// and backslashes automatically ordinary content, exactly as required:
// only ( ) [ ] { } count, and a line ends only at LF.

const fs = require("node:fs");
const path = require("node:path");

// The grader mounts the case at /input and /output and also names those
// directories in MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR; the local
// process driver mounts nothing and passes its own directories through
// the same variables. Honour the variables, falling back to the
// mounted paths when they are unset, so both drivers run the same code.
const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || "/input";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const LF = 10;
const OPEN_PAREN = 40; // (
const CLOSE_PAREN = 41; // )
const OPEN_BRACKET = 91; // [
const CLOSE_BRACKET = 93; // ]
const OPEN_BRACE = 123; // {
const CLOSE_BRACE = 125; // }

function main() {
  // The brief puts exactly one .in file in the input directory.
  // Sorting keeps the choice deterministic (the same bytes on both
  // graded runs) even if anything else ever sits beside it, since
  // directory order itself is not guaranteed.
  const names = fs.readdirSync(INPUT_DIR).sort();
  let inputName = null;
  for (const name of names) {
    if (name.endsWith(".in")) {
      inputName = name;
      break;
    }
  }
  if (inputName === null) {
    // No input file: nothing to judge. Still exit cleanly.
    return;
  }

  const data = fs.readFileSync(path.join(INPUT_DIR, inputName));

  // Stack of currently open brackets for the line being scanned.
  // A line holds at most 40,000 brackets, so this never needs to grow,
  // but grow defensively rather than ever overflow.
  let stack = new Uint8Array(65536);
  let depth = 0;
  let lineOk = true;

  const answers = [];

  for (let i = 0; i < data.length; i++) {
    const byte = data[i];

    if (byte === LF) {
      answers.push(lineOk && depth === 0 ? "true\n" : "false\n");
      depth = 0;
      lineOk = true;
      continue;
    }

    if (!lineOk) {
      // This line is already unbalanced; only its LF still matters.
      continue;
    }

    if (byte === OPEN_PAREN || byte === OPEN_BRACKET || byte === OPEN_BRACE) {
      if (depth === stack.length) {
        const bigger = new Uint8Array(stack.length * 2);
        bigger.set(stack);
        stack = bigger;
      }
      stack[depth] = byte;
      depth++;
    } else if (
      byte === CLOSE_PAREN ||
      byte === CLOSE_BRACKET ||
      byte === CLOSE_BRACE
    ) {
      if (depth === 0) {
        lineOk = false;
        continue;
      }
      const opener = stack[depth - 1];
      const matches =
        (opener === OPEN_PAREN && byte === CLOSE_PAREN) ||
        (opener === OPEN_BRACKET && byte === CLOSE_BRACKET) ||
        (opener === OPEN_BRACE && byte === CLOSE_BRACE);
      if (!matches) {
        lineOk = false;
        continue;
      }
      depth--;
    }
    // Every other byte is ignored.
  }

  // The brief promises a trailing LF, so every line is answered inside
  // the loop. If a file ever lacked it, the final partial line would
  // otherwise be dropped silently; answer it too. An empty file has
  // no lines and a file ending in LF has no partial line, so neither
  // gains an answer here.
  if (data.length > 0 && data[data.length - 1] !== LF) {
    answers.push(lineOk && depth === 0 ? "true\n" : "false\n");
  }

  const outputName = inputName.slice(0, -".in".length) + ".out";
  fs.writeFileSync(path.join(OUTPUT_DIR, outputName), answers.join(""));
}

main();
