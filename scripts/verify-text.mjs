// Proves the built pages carry the manual's words unchanged.
// It reads the source file on its own (not through the site's parser), strips the Markdown,
// and compares it word for word with the text found in each built page.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const src = readFileSync(join(root, 'source/Spiritual_Practices.md'), 'utf8').replace(/\r\n/g, '\n').split('\n');

const SECTIONS = [
  ['Devi Kavach', 'text/devi-kavach', 'id="reading"'],
  ['Daily Mantras to Chant', 'mantras', '<article class="mantra'],
  ['Shri Ganesh Sankat Nashan Stotram', 'text/ganesh-sankat-nashan', 'id="reading"'],
  ['Devi Argala', 'text/devi-argala', 'id="reading"'],
  ['Vishnu Sahasranamam', 'text/vishnu-sahasranamam', 'id="reading"'],
  ['Sri Suktam', 'text/sri-suktam', 'id="reading"'],
  ['Shiv Tandav Stotram', 'text/shiv-tandav', 'id="reading"'],
  ['Shri Devi Atharv Sheersham', 'text/devi-atharv-sheersham', 'id="reading"'],
  ['Durga Ashtottara Sata Namavali', 'text/durga-ashtottara', 'id="reading"'],
  ['Misc', 'rules', '<ul class="rules'],
];

const bare = (l) => l.replace(/^[#>\s*]+/, '').replace(/\*+/g, '').trim();
const starts = SECTIONS.map(([m]) => src.findIndex((l) => bare(l) === m));

function sourceWords(i) {
  const lines = src.slice(starts[i] + 1, i + 1 < starts.length ? starts[i + 1] : src.length);
  return lines
    .filter((l) => !/^\s*-{3,}\s*$/.test(l) && !/^\s*!\[\]\[image\d+\]/.test(l))
    .map((l) => l.replace(/^\s*#+\s*/, '').replace(/^\s*>\s*/, '').replace(/^\s*\*\s+/, '').replace(/^\s*\*\s*$/, '')
      .replace(/\\\|\\\|/g, '॥').replace(/\\\|/g, '।').replace(/\\-/g, '-').replace(/\*+/g, ''))
    .join(' ').split(/\s+/).filter(Boolean);
}

function pageWords(path, startMark, slug) {
  let html = readFileSync(join(dist, path, 'index.html'), 'utf8');
  const a = html.indexOf(startMark), b = html.indexOf('<span data-v-end');
  if (a < 0 || b < 0) throw new Error(`${path}: text region not found`);
  html = html.slice(html.indexOf('>', a) + 1, b);
  if (slug === 'mantras') html = html.replace(/<div class="mantra-foot">[\s\S]*?<\/div>/g, ' ');
  return html.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<\/(span|p|h2|li|div|article)>/g, ' ').replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ')
    .split(/\s+/).filter(Boolean);
}

let failed = false;
const fail = (m) => { failed = true; console.error('  ✗ ' + m); };

SECTIONS.forEach(([marker, path, mark], i) => {
  const s = sourceWords(i), p = pageWords(path, mark, path);
  let k = 0; while (k < s.length && k < p.length && s[k] === p[k]) k++;
  if (k === s.length && k === p.length) console.log(`  ✓ ${marker}: ${s.length} words identical`);
  else fail(`${marker}: differs at word ${k + 1}. Source "${s.slice(k, k + 6).join(' ')}" / page "${p.slice(k, k + 6).join(' ')}"`);
});

// Counts the brief names explicitly.
const vs = readFileSync(join(dist, 'text/vishnu-sahasranamam/index.html'), 'utf8');
const nums = [...vs.matchAll(/class="unit verse" id="u\d+" data-n="(\d+)"/g)].map((m) => +m[1]);
if (nums.length === 120 && nums.every((n, i) => n === i + 1)) console.log('  ✓ Vishnu Sahasranamam: shlokas 1 to 120, in order');
else fail(`Vishnu Sahasranamam: found ${nums.length} numbered shlokas`);
const du = readFileSync(join(dist, 'text/durga-ashtottara/index.html'), 'utf8');
const names = (du.match(/<span class="line"[^>]*>Om /g) || []).length;
names === 108 ? console.log('  ✓ Durga Ashtottara: 108 names') : fail(`Durga Ashtottara: ${names} names`);
const mantraCount = (readFileSync(join(dist, 'mantras/index.html'), 'utf8').match(/<article class="mantra/g) || []).length;
const srcMantras = src.slice(starts[1], starts[2]).filter((l) => /^\*\s/.test(l.trim())).length;
mantraCount === srcMantras ? console.log(`  ✓ Daily mantras: ${mantraCount}`) : fail(`Daily mantras: ${mantraCount} built, ${srcMantras} in source`);

// The Consultation must not be readable anywhere in the built site.
const priv = join(root, 'private/consultation.md');
if (existsSync(priv)) {
  const publicTextEarly = src.join('\n');
  const phrases = readFileSync(priv, 'utf8').split('\n').map((l) => l.replace(/^[\s*#>-]+/, '').trim()).filter((l) => l.length >= 14 && !publicTextEarly.includes(l));
  const all = [];
  const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : /\.(html|js|json|css|webmanifest)$/.test(p) && all.push(readFileSync(p, 'utf8')); } };
  walk(dist);
  const blob = all.join('\n');
  const leaked = phrases.filter((p) => blob.includes(p));
  leaked.length ? fail(`Consultation text found in the build: "${leaked[0]}"`) : console.log(`  ✓ Consultation: none of its ${phrases.length} lines appears in the build`);
}

if (failed) { console.error('\nText check failed.'); process.exit(1); }
console.log('\nEvery section matches the source.');
