import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { contrast, scan } from '../skills/ph-legal-compliance/scripts/scan.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const skill = 'skills/ph-legal-compliance';
const fixture = (name) => path.join(root, 'tests', 'fixtures', name);
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

/** Scans one made-up file and returns the leads. */
function scanText(name, text) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'scan-'));
  try {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), text);
    return scan(dir).leads;
  } finally {
    fs.rmSync(dir, { recursive: true });
  }
}
const checks = (name, text) => scanText(name, text).map((lead) => lead.check);

test('finds every planted problem in the sample shop', () => {
  const result = scan(fixture('sample-shop'));
  const found = new Set(result.leads.map((lead) => lead.check));
  for (const id of ['TRK-01', 'TRK-02', 'TRK-03', 'TRK-06', 'DAT-03', 'SEC-06', 'PAY-01', 'PAY-03',
    'CON-01', 'CON-02', 'CON-03', 'CON-04', 'ACC-01', 'ACC-02', 'ACC-03', 'ACC-04', 'ACC-05', 'ACC-06', 'ACC-08', 'CTR-02', 'CTR-07']) {
    assert.ok(found.has(id), `${id} was not found`);
  }
  assert.deepEqual(result.missing.map((page) => page.check).sort(), ['DAT-04', 'DOC-01', 'DOC-03', 'DOC-04', 'MSG-02', 'PAY-04']);
});

test('reports nothing on the clean site', () => {
  const result = scan(fixture('clean-site'));
  assert.deepEqual(result.leads, []);
  assert.deepEqual(result.missing, []);
});

test('gives the right line', () => {
  const lead = scan(fixture('sample-shop')).leads.find((l) => l.title === 'Clickable element that a keyboard cannot reach');
  assert.equal(`${lead.file}:${lead.line}`, 'public/index.html:18');
});

test('fonts: remote ones are found, self-hosted ones are not', () => {
  assert.deepEqual(checks('a.css', "@import url('https://fonts.googleapis.com/css2?family=Inter');"), ['TRK-02']);
  assert.deepEqual(checks('a.css', "@font-face { font-family: Inter; src: url('fonts/inter.woff2'); }"), []);
  assert.deepEqual(checks('a.tsx', "import { Inter } from 'next/font/google';"), []);
  assert.deepEqual(checks('main.js', "import '@fontsource/inter/400.css';"), []);
});

test('reads JSX tags that contain ">"', () => {
  assert.deepEqual(checks('a.jsx', '<img src="/a.png" onError={() => hide()} alt="A cup" />'), []);
  assert.deepEqual(checks('a.jsx', '<img src="/a.png" onError={() => hide()} />'), ['ACC-01']);
});

test('contract rules look only at legal pages', () => {
  assert.deepEqual(checks('terms.md', 'You waive your right to a jury trial.'), ['CTR-07']);
  assert.deepEqual(checks('notes.md', 'You waive your right to a jury trial.'), []);
  assert.deepEqual(checks('LICENSE', 'THE SOFTWARE IS PROVIDED "AS IS"'), []);
});

test('hides secrets in its output', () => {
  // Built from parts so that secret scanners do not flag this file.
  const key = ['sk', 'live', 'a1b2c3d4e5f6g7h8i9j0'].join('_');
  const [lead] = scanText('config.js', `const stripe = '${key}';`);
  assert.equal(lead.check, 'SEC-01');
  assert.ok(!lead.text.includes('a1b2c3d4'));
});

test('hides every value in an environment file', () => {
  const leads = scanText('.env', 'DB_PASSWORD="abc12"\nAPI_KEY="short123"\nMAPS=https://maps.googleapis.com/?key=tiny1');
  assert.ok(leads.length > 1);
  for (const lead of leads) assert.doesNotMatch(lead.text, /abc12|short123|tiny1/);
});

test('finds weak password hashes', () => {
  assert.deepEqual(checks('a.php', '<?php $hash = md5($value);'), ['SEC-03']);
  assert.deepEqual(checks('a.php', '<?php $hash = password_hash($value, PASSWORD_DEFAULT);'), []);
});

test('ignores plain words in log messages', () => {
  assert.deepEqual(checks('a.php', "<?php error_log('New user registered');"), []);
  assert.deepEqual(checks('a.php', '<?php error_log(print_r($_POST, true));'), ['SEC-06']);
});

test('buttons and links need a name that says something', () => {
  for (const good of ['<button>Save order</button>', '<button aria-label="Close menu"><svg></svg></button>', '<button><img src="/x.png" alt="Search"></button>',
    '<button><span class="sr-only">Close menu</span><i class="fa fa-x"></i></button>', '<button>{label}</button>', '<button {...props}><XIcon /></button>',
    '<button><Trans id="save" /></button>', '<button onClick={() => a > b}>Buy</button>', '<button><?= $label ?></button>', '<a id="top"></a>', '<Button title="Pay" />',
    '<Button :label="name"><XIcon /></Button>', '<a href="/a"><span v-safe-html="title" /></a>', '<p>Click <a href="/a">here</a> to see the list.</p>']) {
    assert.ok(!checks('a.jsx', good).includes('ACC-10'), good);
  }
  for (const bad of ['<button></button>', '<button>Button</button>', '<button aria-label="button"><XIcon /></button>', '<button><TrashIcon /></button>',
    '<button><i class="fa fa-x"></i></button>', '<a href="/more">Click here</a>', '<button>&times;</button>']) {
    assert.ok(checks('a.jsx', bad).includes('ACC-10'), bad);
  }
});

test('Meta Pixel: loading it and sending personal details are two leads', () => {
  assert.deepEqual(checks('a.js', "fbq('init', '123');"), ['TRK-09']);
  assert.deepEqual(checks('a.js', "fbq('init', '123', { em: user.email });"), ['TRK-09', 'TRK-09']);
});

test('finds faces, cameras and recordings', () => {
  assert.deepEqual(checks('a.js', "import * as faceapi from 'face-api.js';"), ['DAT-11']);
  assert.deepEqual(checks('a.js', 'const s = await navigator.mediaDevices.getUserMedia({ video: true });'), ['DAT-12']);
  assert.deepEqual(checks('a.js', "twiml.dial({ record: 'record-from-answer' });"), ['DAT-13']);
  assert.deepEqual(checks('a.ts', 'const record: Partial<Record<string, Row>> = {}; saveRecord(record);'), []);
});

test('finds passwords and emails that reach others', () => {
  assert.deepEqual(checks('a.js', 'res.json({ name: user.name, password: user.password });'), ['SEC-07']);
  assert.deepEqual(checks('a.js', "res.json({ message: 'Wrong password' });"), []);
  assert.deepEqual(checks('a.js', 'const link = `/login?password=${pass}`;'), ['SEC-07']);
  assert.deepEqual(checks('a.js', 'send({ to: customers.map((c) => c.email) });'), ['SEC-07']);
});

test('text messages need something that handles STOP', () => {
  const missing = (text) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'scan-'));
    try {
      fs.writeFileSync(path.join(dir, 'sms.js'), text);
      return scan(dir).missing.map((page) => page.check);
    } finally {
      fs.rmSync(dir, { recursive: true });
    }
  };
  assert.ok(missing("import twilio from 'twilio';").includes('MSG-05'));
  assert.ok(!missing("import twilio from 'twilio';\nif (body === 'stop') optOut(from);").includes('MSG-05'));
  assert.ok(missing("import twilio from 'twilio';\nplayer.on('stop', save);").includes('MSG-05'));
  assert.ok(!missing("import twilio from 'twilio';\nconst words = ['STOP', 'UNSUBSCRIBE'];").includes('MSG-05'));
  assert.ok(!missing('export const a = 1;').includes('MSG-05'));
});

test('an installed copy of the skill is not part of the project', () => {
  for (const place of ['.agents/skills', '.claude/skills', '.cursor/skills', 'tools']) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'scan-'));
    try {
      fs.writeFileSync(path.join(dir, 'package.json'), '{"dependencies":{"nodemailer":"7.0.0","react-ga4":"2.1.0"}}');
      fs.cpSync(path.join(root, skill), path.join(dir, place, 'ph-legal-compliance'), { recursive: true });
      const result = scan(dir);
      assert.equal(result.filesRead, 1, place);
      assert.deepEqual(result.present, [], place);
      assert.ok(result.missing.some((page) => page.check === 'MSG-02'), place);
    } finally {
      fs.rmSync(dir, { recursive: true });
    }
  }
});

test('every check has its law in citations.md', () => {
  const ids = (file, re) => new Set([...read(`${skill}/references/${file}`).matchAll(re)].map((m) => m[1]));
  const row = /^\| \*\*([A-Z]{3}-\d{2})\*\*/gm;
  assert.deepEqual([...ids('citations.md', row)].sort(), [...ids('checks.md', row)].sort());
  const text = read(`${skill}/references/citations.md`);
  const defined = new Set([...text.matchAll(/^\[([\w-]+)\]: https:/gm)].map((m) => m[1]));
  for (const [, source] of text.matchAll(/\]\[([\w-]+)\]/g)) assert.ok(defined.has(source), `[${source}] has no link`);
});

test('contrast matches the WCAG formula', () => {
  assert.equal(contrast('#000', '#fff'), 21);
  assert.ok(contrast('#767676', 'white') >= 4.5);
  assert.ok(contrast('#777777', 'white') < 4.5);
  assert.equal(contrast('var(--ink)', '#fff'), null);
});

test('command line works', () => {
  const run = (...args) => execFileSync(process.execPath, [path.join(root, skill, 'scripts', 'scan.mjs'), ...args], { encoding: 'utf8' });
  assert.match(run(fixture('sample-shop')), /^# Scan leads/);
  assert.equal(JSON.parse(run(fixture('clean-site'), '--json')).filesRead, 4);
});

test('every check ID used anywhere is defined in checks.md', () => {
  const defined = new Set([...read(`${skill}/references/checks.md`).matchAll(/^\| \*\*([A-Z]{3}-\d{2})\*\*/gm)].map((m) => m[1]));
  const files = [`${skill}/SKILL.md`, 'README.md', `${skill}/scripts/scan.mjs`, ...[`${skill}/references`, 'examples'].flatMap((dir) =>
    fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith('.md')).map((f) => `${dir}/${f}`))];
  for (const file of files) {
    for (const [id] of read(file).matchAll(/\b(TRK|DAT|SEC|DOC|AGE|PAY|CON|ACC|MSG|CTR)-\d{2}\b/g)) {
      assert.ok(defined.has(id), `${file} uses ${id}, which is not in checks.md`);
    }
  }
});

test('every local link in the Markdown files works', () => {
  const slug = (heading) => heading.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s/g, '-');
  const files = fs.readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith('.md') && !f.includes('node_modules'));
  for (const file of files) {
    for (const [, target] of read(file).matchAll(/\]\((?!https?:|mailto:)([^)\s]+)\)/g)) {
      const [to, anchor] = target.split('#');
      const full = to ? path.join(root, path.dirname(file), to) : path.join(root, file);
      assert.ok(fs.existsSync(full), `${file} links to ${target}, which does not exist`);
      if (!anchor) continue;
      const anchors = [...fs.readFileSync(full, 'utf8').matchAll(/^#+ (.+)$/gm)].map((m) => slug(m[1]));
      assert.ok(anchors.includes(anchor), `${file} links to ${target}, but that heading does not exist`);
    }
  }
});

test('the installed folder is complete and holds only the skill', () => {
  const folder = path.join(root, skill);
  assert.deepEqual(fs.readdirSync(folder).sort(), ['LICENSE', 'SKILL.md', 'assets', 'references', 'scripts']);
  assert.equal(read(`${skill}/LICENSE`), read('LICENSE'));
  const files = fs.readdirSync(folder, { recursive: true }).map(String).filter((f) => f.endsWith('.md'));
  for (const file of files) {
    for (const [, target] of read(path.join(skill, file)).matchAll(/\]\((?!https?:|mailto:|#)([^)\s]+)\)/g)) {
      const full = path.join(folder, path.dirname(file), target.split('#')[0]);
      assert.ok(!path.relative(folder, full).startsWith('..'), `${file} links to ${target}, which is not installed`);
    }
  }
});

test('the README states the real number of checks', () => {
  const count = [...read(`${skill}/references/checks.md`).matchAll(/^\| \*\*[A-Z]{3}-\d{2}\*\*/gm)].length;
  assert.ok(read('README.md').includes(`${count} checks`), `checks.md has ${count} checks`);
});
