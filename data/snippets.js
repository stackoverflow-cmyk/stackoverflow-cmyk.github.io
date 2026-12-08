/*
 * Material mixed into questions posted from a link, so the copied text reads
 * like a real programming question. Each post picks one language (Python or
 * JavaScript) and only uses that language's entries.
 *
 *   code     a sentence introducing the snippet + the snippet itself
 *   errors   a sentence + an error message / traceback
 *   output   a sentence + expected or actual output
 *   tried    bullet points for a "What I've tried" list (`backticks` = inline code)
 *   edits    "EDIT:" notes (`backticks` = inline code)
 *   env      one-line environment details
 *   tags     extra tags; the language tag is always added first
 *
 * Placeholders filled from the linked page: {{p1}} and {{p2}} are the first
 * few words of its first two paragraphs, {{word}} is a word from the text.
 *
 * Edit freely. Keep code to Python or JavaScript.
 */
window.SO_PEPPER = {
  python: {
    tags: ["string", "text-processing", "regex", "unicode", "parsing", "list"],
    code: [
      { intro: "This is the function I'm using to split the text:", code:
`def split_blocks(text: str) -> list[str]:
    blocks = []
    for chunk in text.split("\\n\\n"):
        chunk = chunk.strip()
        if chunk:
            blocks.append(chunk)
    return blocks` },
      { intro: "And this is how I'm reading the file:", code:
`with open("input.txt", encoding="utf-8") as f:
    raw = f.read()

blocks = split_blocks(raw)
print(len(blocks))  # expected 12, got 1` },
      { intro: "Here is a minimal reproducible example:", code:
`import re

pattern = re.compile(r"([^.!?]+[!?]{2,})")
sample = "{{p1}}"

print(pattern.findall(sample))` },
      { intro: "I also tried normalizing first:", code:
`import unicodedata

def clean(s):
    s = unicodedata.normalize("NFC", s)
    return " ".join(s.split())

assert clean("{{word}}") == clean(user_input)  # fails?!` },
      { intro: "My word counter currently looks like this:", code:
`from collections import Counter

counts = Counter()
with open("poem.txt", encoding="utf-8") as f:
    for line in f:
        counts.update(w.lower() for w in line.split())

print(counts.most_common(10))` },
      { intro: "This is the class that holds each parsed block:", code:
`from dataclasses import dataclass, field

@dataclass
class Block:
    text: str
    line_no: int
    tags: list[str] = field(default_factory=list)

    def is_empty(self) -> bool:
        return not self.text.strip()` },
      { intro: "The loop that builds the result:", code:
`result = []
for i, block in enumerate(blocks):
    if block.startswith("#"):
        continue
    result.append({"id": i, "text": block, "words": len(block.split())})

print(result[:2])` },
      { intro: "I'm detecting the language with this helper:", code:
`from langdetect import detect, DetectorFactory

DetectorFactory.seed = 0

def lang_of(paragraph):
    try:
        return detect(paragraph)
    except Exception:
        return "unknown"` }
    ],
    errors: [
      { intro: "Running it gives me this traceback:", text:
`Traceback (most recent call last):
  File "/home/dev/app/main.py", line 14, in <module>
    blocks = split_blocks(raw)
  File "/home/dev/app/parser.py", line 6, in split_blocks
    blocks.append(chunk.decode("utf-8"))
AttributeError: 'str' object has no attribute 'decode'` },
      { intro: "But I get this error:", text:
`UnicodeDecodeError: 'charmap' codec can't decode byte 0x9d in position 2187: character maps to <undefined>` },
      { intro: "And it fails with:", text:
`Traceback (most recent call last):
  File "main.py", line 22, in <module>
    print(result[0]["words"])
IndexError: list index out of range` },
      { intro: "Python complains with:", text:
`TypeError: expected string or bytes-like object, got 'NoneType'` }
    ],
    output: [
      { intro: "Expected output:", text: `['{{p1}}', '{{p2}}', ...]` },
      { intro: "What I actually get:", text: `['{{p1}}\\n{{p2}}...']` },
      { intro: "Output:", text: `12\n0\n0\n47` }
    ],
    tried: [
      "Using `str.splitlines()` instead of `split(\"\\n\\n\")`",
      "Opening the file with `encoding=\"utf-8-sig\"`",
      "Calling `unicodedata.normalize(\"NFC\", s)` before comparing",
      "Replacing the regex with `re.split(r\"\\n\\s*\\n\", text)`",
      "Stripping each line with `line.strip()` before joining"
    ],
    edits: [
      "**EDIT:** I'm on Python 3.12, and the same code works on 3.10, which makes this even more confusing.",
      "**EDIT 2:** `print(repr(raw[:200]))` shows `\\r\\n` line endings, so that might be related.",
      "**EDIT:** using `open(..., newline=\"\")` didn't change anything."
    ],
    env: [
      "Python 3.12.4 on Ubuntu 24.04 (WSL2).",
      "Python 3.11, running inside a Docker container (`python:3.11-slim`).",
      "Python 3.13 on Windows 11, VS Code."
    ]
  },

  javascript: {
    tags: ["string", "regex", "dom", "unicode", "node.js", "arrays"],
    code: [
      { intro: "This is the function I'm using to split the text:", code:
`function splitBlocks(text) {
  return text
    .split("\\n\\n")
    .map((chunk) => chunk.trim())
    .filter(Boolean);
}` },
      { intro: "And this is how I load it:", code:
`const res = await fetch("/api/poem");
const raw = await res.text();

const blocks = splitBlocks(raw);
console.log(blocks.length); // expected 12, got 1` },
      { intro: "Here is a minimal reproducible example:", code:
`const sample = "{{p1}}";
const re = /([^.!?]+[!?]{2,})/g;

console.log(sample.match(re));` },
      { intro: "I'm rendering each block like this:", code:
`const list = document.querySelector("#blocks");

for (const block of blocks) {
  const p = document.createElement("p");
  p.innerText = block;
  list.appendChild(p);
}` },
      { intro: "The comparison that fails:", code:
`const a = "{{word}}";
const b = input.value.trim();

console.log(a === b);                     // false
console.log(a.normalize() === b.normalize()); // true?` },
      { intro: "My word counter currently looks like this:", code:
`const counts = new Map();

for (const word of text.toLowerCase().split(/\\s+/)) {
  counts.set(word, (counts.get(word) ?? 0) + 1);
}

console.log([...counts].sort((a, b) => b[1] - a[1]).slice(0, 10));` },
      { intro: "This is the Node script that reads the file:", code:
`import { readFile } from "node:fs/promises";

const raw = await readFile("./poem.txt", "utf8");
const lines = raw.split(/\\r?\\n/);

console.log(lines.filter((l) => l.length > 0).length);` },
      { intro: "I'm streaming it to the page with:", code:
`const reader = res.body.getReader();
const decoder = new TextDecoder("utf-8");

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  output.textContent += decoder.decode(value, { stream: true });
}` }
    ],
    errors: [
      { intro: "The console shows:", text:
`Uncaught TypeError: Cannot read properties of undefined (reading 'trim')
    at splitBlocks (parser.js:4:28)
    at Array.map (<anonymous>)
    at main.js:12:18` },
      { intro: "But I get this error:", text:
`Uncaught SyntaxError: Invalid regular expression: /([^.!?]+[!?]{2,)/: Incomplete quantifier` },
      { intro: "Node fails with:", text:
`node:internal/fs/promises:638
  return new FileHandle(await PromisePrototypeThen(
                        ^
Error: ENOENT: no such file or directory, open './poem.txt'` },
      { intro: "And it throws:", text:
`RangeError: Maximum call stack size exceeded
    at countWords (counter.js:9:12)` }
    ],
    output: [
      { intro: "Expected output:", text: `[ '{{p1}}', '{{p2}}', ... ]` },
      { intro: "What I actually get:", text: `[ '{{p1}}\\n{{p2}}...' ]` },
      { intro: "Output:", text: `12\nundefined\n0` }
    ],
    tried: [
      "Using `text.split(/\\r?\\n\\r?\\n/)` instead of `split(\"\\n\\n\")`",
      "Switching from `innerText` to `textContent`",
      "Calling `.normalize(\"NFC\")` on both strings",
      "Adding the `u` flag to the regex",
      "Wrapping the loop in `requestAnimationFrame`"
    ],
    edits: [
      "**EDIT:** this only happens in Safari; Chrome and Firefox work fine.",
      "**EDIT 2:** `JSON.stringify(raw.slice(0, 200))` shows `\\r\\n` line endings, so that might be related.",
      "**EDIT:** same result with Node 22 and Node 20."
    ],
    env: [
      "Node 22.11 on macOS 15, plain ES modules (no bundler).",
      "Chrome 131 on Windows 11, vanilla JS, no framework.",
      "Vite 6 + React 19, but the problem reproduces without React too."
    ]
  }
};
