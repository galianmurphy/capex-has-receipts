// Capex Has Receipts — one committed call, AI stocks over Bitcoin,
// a year out, in a single line.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const call =
  'AI stocks beat Bitcoin this year: earnings compound, capex already signed the purchase orders, and Bitcoin is still waiting on a greater fool.';

const size = [...call].length;
if (size > 180) {
  throw new Error(`the call runs ${size} characters, over the 180 cap`);
}
if (call.includes('\n')) {
  throw new Error('one line, one call');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), call + '\n', 'utf8');
console.log(`capex committed in ${size} characters`);
