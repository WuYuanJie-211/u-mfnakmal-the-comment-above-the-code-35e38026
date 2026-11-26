import * as fs from "node:fs";

const LINE =
  "// Yes, the sort is backwards. Fixing it breaks 14,000 invoices. The invoices are correct. Do not ask.";

const OUT = "/output/entry.txt";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Failing the gate means never judged.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry length ${chars} chars is outside the 1..200 gate`);
}

// Direct write to the destination path: no tempfile, no rename.
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(OUT, LINE, "utf8");

// Re-read and byte-verify what was written.
const back = fs.readFileSync(OUT, "utf8");
if (back !== LINE) {
  throw new Error("verify failed: /output/entry.txt does not match the entry");
}
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error("verify failed: byte length mismatch");
}

// Gate the text as it sits on disk, not just the in-memory string:
// a stray newline or encoding slip here would fail judging.
const diskChars = [...back].length;
if (diskChars < 1 || diskChars > 200 || back.trim().length === 0) {
  throw new Error(`on-disk entry length ${diskChars} chars is outside the 1..200 gate`);
}
if (back.endsWith("\n")) {
  throw new Error("verify failed: entry must not end with a newline");
}

// Fixed mode 0644, then self-check the mode on disk.
fs.chmodSync(OUT, 0o644);
const mode = fs.statSync(OUT).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`mode self-check failed: ${mode.toString(8)} != 644`);
}

console.log(`wrote ${chars} chars to ${OUT}, mode 644, verified`);
