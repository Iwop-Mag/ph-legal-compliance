// Opens every web link in the Markdown files and lists the ones that fail.
// Run it before a release:  node tests/check-links.mjs
// Some government sites block scripts, so open a failing link in a browser before you change it.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = fs.readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith('.md') && !/^\.|node_modules|fixtures/.test(f));
const links = new Map();
for (const file of files) {
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  for (const [, url] of text.matchAll(/\](?:\(|: )(https?:\/\/[^)\s]+)/g)) links.set(url, file);
}

async function status(url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(20_000), headers: { 'user-agent': 'Mozilla/5.0 (link check)' } });
    await response.body?.cancel();
    return response.ok ? null : `HTTP ${response.status}`;
  } catch (error) {
    return error.cause?.code ?? error.name;
  }
}

let failed = 0;
const queue = [...links];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let next = queue.shift(); next; next = queue.shift()) {
    const problem = await status(next[0]);
    if (!problem) continue;
    failed++;
    console.log(`${problem}  ${next[0]}  (${next[1]})`);
  }
}));
console.log(`${links.size} links checked, ${failed} to look at.`);
process.exitCode = failed ? 1 : 0;
