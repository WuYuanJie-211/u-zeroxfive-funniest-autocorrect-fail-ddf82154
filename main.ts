import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I texted my mom 'bring the duck for dinner' — autocorrect sent 'bring the duck for divorce,' and Dad's been sleeping on the couch since Tuesday.";

const OUT = "/output/entry.txt";

function fail(message: string): never {
  console.error(`entry gate failed: ${message}`);
  process.exit(1);
}

if (LINE.length === 0 || LINE.length >= 200) fail(`length ${LINE.length} out of range`);
if (LINE.includes("\n")) fail("entry must be a single line");
// The joke only works if the autocorrect swap is visible in the line itself.
const swap = LINE.match(/'bring the duck for (\w+)'[^']*'bring the duck for (\w+),'/);
if (!swap || swap[1] === swap[2]) fail("entry must show the autocorrected word swap");
console.log(`autocorrect swap: ${swap[1]} -> ${swap[2]}`);
const terminators = (LINE.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !LINE.endsWith(".")) fail("entry must be exactly one sentence");

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(OUT, 0o644);

const mode = statSync(OUT).mode & 0o777;
if (mode !== 0o644) fail(`output mode ${mode.toString(8)} is not 644`);
const back = readFileSync(OUT, "utf8");
if (back !== LINE + "\n") fail("read-back content mismatch");

console.log(`wrote ${OUT} (${LINE.length} chars, mode 644)`);
