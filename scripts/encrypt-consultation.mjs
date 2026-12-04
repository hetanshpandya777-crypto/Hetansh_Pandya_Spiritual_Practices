// Encrypts private/consultation.md into src/data/consultation.enc.json.
// The plaintext stays in private/ (git-ignored). Only the ciphertext is committed and published.
//
//   npm run encrypt            asks for the passphrase
//   $env:CONSULTATION_PASSPHRASE="..."; npm run encrypt     (PowerShell, no prompt)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';
import { createInterface } from 'node:readline';

const SRC = new URL('../private/consultation.md', import.meta.url);
const OUT = new URL('../src/data/consultation.enc.json', import.meta.url);
const ITERATIONS = 600_000;

if (!existsSync(SRC)) {
  console.error('private/consultation.md is missing. Put the Consultation section there and run again.');
  process.exit(1);
}

const clean = (l) => l.replace(/\\-/g, '-').replace(/\*\*/g, '').trim();

// Split on the manual's own rules: each part is one remedy, its first line is its heading.
function parse(md) {
  const groups = [];
  let cur = [];
  const push = () => { if (cur.length) groups.push(cur); cur = []; };
  for (const line of md.replace(/\r\n/g, '\n').split('\n')) {
    const t = line.trim();
    if (!t || /^#+\s*$/.test(t)) continue;
    if (/^-{3,}$/.test(t)) { push(); continue; }
    if (/^#\s/.test(t)) continue; // the section's own title
    if (/^#{2,}\s/.test(t)) cur.push({ kind: 'sub', text: clean(t.replace(/^#+\s*/, '')) });
    else if (/^\*\s/.test(t)) cur.push({ kind: line.match(/^\s*/)[0].length >= 2 ? 'li2' : 'li', text: clean(t.replace(/^\*\s+/, '')) });
    else cur.push({ kind: 'p', text: clean(t) });
  }
  push();
  return groups.map((g) => ({ title: g[0].text, blocks: g.slice(1) }));
}

function weekdays(groups) {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const out = {};
  for (const g of groups) for (const b of g.blocks) {
    for (const s of b.text.split(/(?<=\.)\s+/)) {
      days.forEach((d, i) => { if (s.includes(d)) (out[i] ??= []).push(s.trim()); });
    }
  }
  return out;
}

async function ask() {
  if (process.env.CONSULTATION_PASSPHRASE) return process.env.CONSULTATION_PASSPHRASE;
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await new Promise((r) => rl.question('Passphrase for the Consultation section: ', r));
  rl.close();
  return answer;
}

const pass = (await ask()).trim();
if (pass.length < 8) { console.error('Use a passphrase of at least 8 characters.'); process.exit(1); }

const groups = parse(readFileSync(SRC, 'utf8'));
const payload = new TextEncoder().encode(JSON.stringify({ groups, weekdays: weekdays(groups) }));
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey(
  { name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' },
  material, { name: 'AES-GCM', length: 256 }, false, ['encrypt'],
);
const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, payload));
const b64 = (u) => Buffer.from(u).toString('base64');
writeFileSync(OUT, JSON.stringify({ v: 1, kdf: 'PBKDF2-SHA256', iterations: ITERATIONS, salt: b64(salt), iv: b64(iv), ct: b64(ct) }) + '\n');
console.log(`Encrypted ${groups.length} remedies into src/data/consultation.enc.json`);
