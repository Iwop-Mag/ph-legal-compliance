// Opens every source in citations.md and checks that each quotation appears there word for word.
// Run it before a release:  node tests/check-quotes.mjs
// PDF sources need the free tool pdftotext (part of Poppler, included in Git for Windows).

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const text = fs.readFileSync(path.join(root, 'skills/ph-legal-compliance/references/citations.md'), 'utf8');
const urls = new Map([...text.matchAll(/^\[([\w-]+)\]: (\S+)$/gm)].map((m) => [m[1], m[2]]));

// Only letters and digits are compared, so spacing, line breaks and curly quotes do not matter.
const plain = (s) => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const ENTITIES = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', shy: '', auml: 'ä', ouml: 'ö', uuml: 'ü', szlig: 'ß', Auml: 'Ä', Ouml: 'Ö', Uuml: 'Ü', ntilde: 'ñ' };

function htmlToText(buffer) {
  let html = buffer.toString('utf8');
  if (html.includes('\uFFFD')) html = new TextDecoder('windows-1252').decode(buffer);
  return html
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&(\w+);/g, (_, name) => ENTITIES[name] ?? ' ');
}

async function load(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000), headers: { 'user-agent': 'Mozilla/5.0 (quotation check)' } });
  if (response.status !== 200) throw new Error(`HTTP ${response.status}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.subarray(0, 4).toString() !== '%PDF') return plain(htmlToText(buffer));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'quotes-'));
  try {
    const file = path.join(dir, 'source.pdf');
    fs.writeFileSync(file, buffer);
    return plain(execFileSync('pdftotext', ['-enc', 'UTF-8', file, '-'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }));
  } finally {
    fs.rmSync(dir, { recursive: true });
  }
}

const rows = [];
let check = '';
for (const line of text.split(/\r?\n/)) {
  const cells = line.split('|').map((cell) => cell.trim());
  if (cells.length < 6) continue;
  check = /\*\*([A-Z]{3}-\d{2})\*\*/.exec(cells[1])?.[1] ?? (cells[1] || check);
  const quote = /"([^"]+)"/.exec(cells[3])?.[1];
  const source = /\]\[([\w-]+)\]/.exec(cells[4])?.[1];
  if (quote && source) rows.push({ check, quote, source });
}

const pages = new Map();
await Promise.all([...new Set(rows.map((row) => row.source))].map(async (source) => {
  try {
    pages.set(source, await load(urls.get(source)));
  } catch (error) {
    pages.set(source, error.code === 'ENOENT' ? new Error('pdftotext is not installed') : error);
  }
}));

let failed = 0;
for (const { check: id, quote, source } of rows) {
  const page = pages.get(source);
  let problem = page instanceof Error ? `not opened: ${page.message}` : '';
  let from = 0;
  for (const part of problem ? [] : quote.split('…').map(plain)) {
    const at = page.indexOf(part, from);
    if (at < 0) {
      problem = 'words not found';
      break;
    }
    from = at + part.length;
  }
  if (!problem) continue;
  failed++;
  console.log(`${id}  [${source}]  ${problem}\n    "${quote.slice(0, 110)}"`);
}
console.log(`${rows.length} quotations checked, ${failed} to look at.`);
process.exitCode = failed ? 1 : 0;
