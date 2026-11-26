import * as fs from "fs";

const line =
  "I texted my grandma 'I love you, see you Sunday' and autocorrect sent 'I love you, see you someday' — she replied 'Someday? I'm 94, hurry up.'";

const outPath = "/output/entry.txt";

// Gate check: the entry must be a single line under 200 characters.
if (line.length >= 200 || line.includes("\n")) {
  throw new Error(`entry violates the gate: ${line.length} chars`);
}

fs.writeFileSync(outPath, line + "\n", { encoding: "utf8", mode: 0o644 });
fs.chmodSync(outPath, 0o644);
