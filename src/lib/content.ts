// Parses source/Spiritual_Practices.md into typed data at build time.
// Rule of the house: the words of every mantra, shloka and name are passed through untouched.
// The parser only removes Markdown markup and turns the escaped pipes into dandas.
import { readFileSync } from 'node:fs';

export type Block =
  | { kind: 'heading'; id: string; text: string }
  | { kind: 'note'; id: string; text: string }
  | { kind: 'rule'; id: string }
  | { kind: 'verse'; id: string; lines: string[]; n?: number };

export interface Mantra {
  id: string;
  note: string;
  deva: string[];
  latin: string[];
  count: number | null;
  daily: boolean;
  tithi: boolean;
}

export interface MiscItem { text: string; children: string[] }

export interface TextEntry {
  slug: string;
  title: string;
  step: StepKey;
  /** Heading line in the source file. Absent when the manual has only the title. */
  marker?: string;
  unit?: string;
}

export type StepKey = 'lamp' | 'kavach' | 'names' | 'mantras' | 'stotras' | 'closing';

// The six steps are quoted from the "Order should be as follows" list in the manual.
// `short` and `gu` are interface labels for places too small to hold the full wording.
export const STEPS: { key: StepKey; label: string; short: string; gu: string }[] = [
  { key: 'lamp', label: 'Light lamp', short: 'Lamp', gu: 'દીવો' },
  { key: 'kavach', label: '1 or 2 Kavach - ishtdevta', short: 'Kavach', gu: 'કવચ' },
  { key: 'names', label: '1 or 2 108 names or 1008 - ishtdevta', short: 'Names', gu: 'નામ' },
  { key: 'mantras', label: 'Any number god Mantra', short: 'Mantra', gu: 'મંત્ર' },
  { key: 'stotras', label: 'Any number god Stotra', short: 'Stotra', gu: 'સ્તોત્ર' },
  { key: 'closing', label: 'Devi kshmapan', short: 'Kshmapan', gu: 'ક્ષમાપન' },
];

const GUJ = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];
/** A number in Gujarati numerals. */
export const guj = (n: number | string) => String(n).replace(/\d/g, (d) => GUJ[Number(d)]);

// Which text sits under which step is an editorial grouping (see SOURCE_NOTES.md).
// Titles are the headings used in the manual.
export const TEXTS: TextEntry[] = [
  { slug: 'devi-kavach', title: 'Devi Kavach', step: 'kavach', marker: 'Devi Kavach' },
  { slug: 'siv-kavach', title: 'Siv Kavach', step: 'kavach' },
  { slug: 'mahadev-names', title: '108 names or 1008 - Mahadev', step: 'names' },
  { slug: 'durga-ashtottara', title: 'Durga Ashtottara Sata Namavali', step: 'names', marker: 'Durga Ashtottara Sata Namavali', unit: 'names' },
  { slug: 'vishnu-sahasranamam', title: 'Vishnu Sahasranamam', step: 'names', marker: 'Vishnu Sahasranamam', unit: 'shlokas' },
  { slug: 'ganesh-sankat-nashan', title: 'Shri Ganesh Sankat Nashan Stotram', step: 'stotras', marker: 'Shri Ganesh Sankat Nashan Stotram', unit: 'verses' },
  { slug: 'devi-argala', title: 'Devi Argala', step: 'stotras', marker: 'Devi Argala' },
  { slug: 'devi-keelakam', title: 'Devi Keelakam', step: 'stotras' },
  { slug: 'sri-suktam', title: 'Sri Suktam', step: 'stotras', marker: 'Sri Suktam', unit: 'verses' },
  { slug: 'shiv-tandav', title: 'Shiv Tandav Stotram', step: 'stotras', marker: 'Shiv Tandav Stotram', unit: 'verses' },
  { slug: 'kaal-bhairav-ashtakam', title: 'Kaal Bhairav Ashtakam', step: 'stotras' },
  { slug: 'hanuman-chalisa', title: 'Hanuman Chalisa', step: 'stotras' },
  { slug: 'nakshatra-shanti', title: 'Nakshatra Shanti Stotram', step: 'stotras' },
  { slug: 'devi-atharv-sheersham', title: 'Shri Devi Atharv Sheersham', step: 'stotras', marker: 'Shri Devi Atharv Sheersham', unit: 'verses' },
  { slug: 'devi-kshmapan', title: 'Devi kshmapan', step: 'closing' },
];

const MANTRA_MARKER = 'Daily Mantras to Chant';
const MISC_MARKER = 'Misc';

const raw = readFileSync(new URL('../../source/Spiritual_Practices.md', import.meta.url), 'utf8')
  .replace(/\r\n/g, '\n')
  .split('\n');

/** A line with its Markdown wrapping removed, used only to recognise headings. */
const bare = (l: string) => l.replace(/^[#>\s*]+/, '').replace(/\*+/g, '').trim();

/** Strip Markdown, keep the words. `\|\|` and `\|` are the manual's dandas. */
export function clean(l: string): string {
  return l
    .replace(/\\\|\\\|/g, '॥')
    .replace(/\\\|/g, '।')
    .replace(/\\-/g, '-')
    .replace(/\*\*/g, '')
    .replace(/\s+$/g, '')
    .replace(/^\s+/, '');
}

const markers = [...TEXTS.filter((t) => t.marker).map((t) => t.marker!), MANTRA_MARKER, MISC_MARKER];
const starts = new Map<string, number>();
raw.forEach((l, i) => {
  const b = bare(l);
  if (markers.includes(b) && !starts.has(b)) starts.set(b, i);
});
for (const m of markers) if (!starts.has(m)) throw new Error(`Section "${m}" not found in the source file`);
const order = [...starts.entries()].sort((a, b) => a[1] - b[1]);

function body(marker: string): string[] {
  const i = order.findIndex(([m]) => m === marker);
  const from = order[i][1] + 1;
  const to = i + 1 < order.length ? order[i + 1][1] : raw.length;
  return raw.slice(from, to).filter((l) => !/^!\[\]\[image\d+\]/.test(l.trim()));
}

const isRule = (l: string) => /^-{3,}$/.test(l.trim());
const isEmptyHeading = (l: string) => /^#+\s*$/.test(l.trim());

function parseText(marker: string): Block[] {
  const lines = body(marker);
  const blocks: Block[] = [];
  let para: string[] = [];
  let k = 0;
  const id = () => `u${++k}`;
  const flush = () => {
    if (!para.length) return;
    const lines = para.map(clean).filter(Boolean);
    para = [];
    if (!lines.length) return;
    const last = lines[lines.length - 1];
    const m = last.match(/॥\s*(\d+)\s*॥$/) ?? last.match(/\((\d+)\)$/);
    blocks.push({ kind: 'verse', id: id(), lines, n: m ? Number(m[1]) : undefined });
  };
  for (const l of lines) {
    const t = l.trim();
    if (!t || isEmptyHeading(t)) { flush(); continue; }
    if (isRule(t)) { flush(); blocks.push({ kind: 'rule', id: id() }); continue; }
    if (/^#+\s/.test(t)) { flush(); blocks.push({ kind: 'heading', id: id(), text: clean(t.replace(/^#+\s*/, '')) }); continue; }
    if (/^>\s*\*\s/.test(t)) { flush(); blocks.push({ kind: 'note', id: id(), text: clean(t.replace(/^>\s*\*\s*/, '')) }); continue; }
    if (/^\*[^*].*[^*]\*$/.test(t)) { flush(); blocks.push({ kind: 'note', id: id(), text: t.slice(1, -1) }); continue; }
    para.push(l);
  }
  flush();
  // Rules at the very start or end, or doubled, are layout leftovers from the export.
  while (blocks[0]?.kind === 'rule') blocks.shift();
  while (blocks[blocks.length - 1]?.kind === 'rule') blocks.pop();
  return blocks.filter((b, i) => !(b.kind === 'rule' && blocks[i - 1]?.kind === 'rule'));
}

export interface LoadedText extends TextEntry { blocks: Block[]; pending: boolean; count: number }

export const texts: LoadedText[] = TEXTS.map((t) => {
  const blocks = t.marker ? parseText(t.marker) : [];
  const verses = blocks.filter((b) => b.kind === 'verse');
  // A section holding nothing but its opening salutation still awaits its text.
  const pending = verses.length <= 1 && !blocks.some((b) => b.kind === 'verse' && b.n);
  let count = 0;
  if (t.unit === 'names') count = verses.reduce((s, b) => s + (b.kind === 'verse' ? b.lines.length : 0), 0);
  else if (t.unit) count = Math.max(0, ...verses.map((b) => (b.kind === 'verse' && b.n) || 0));
  return { ...t, blocks, pending, count };
});

export const mantras: Mantra[] = (() => {
  const out: Mantra[] = [];
  let cur: Mantra | null = null;
  for (const l of body(MANTRA_MARKER)) {
    const t = l.trim();
    if (!t || isRule(t) || isEmptyHeading(t)) continue;
    if (/^\*\s/.test(t)) {
      const note = clean(t.replace(/^\*\s+/, ''));
      const c = note.match(/(\d+)\s*times/i);
      cur = {
        id: `m${out.length + 1}`,
        note,
        deva: [],
        latin: [],
        count: c ? Number(c[1]) : null,
        daily: /daily|first thing in the morning/i.test(note),
        tithi: /(Navami|Dwadashi|Amavasya|Poornima|Trayodashi)/.test(note),
      };
      out.push(cur);
      continue;
    }
    if (!cur) continue;
    const line = clean(l);
    (/[ऄ-हॐ]/.test(line) ? cur.deva : cur.latin).push(line);
  }
  return out;
})();

export const misc: MiscItem[] = (() => {
  const out: MiscItem[] = [];
  for (const l of body(MISC_MARKER)) {
    const m = l.match(/^(\s*)\*\s+(.*\S)\s*$/);
    if (!m) continue;
    const text = clean(m[2]);
    if (m[1].length >= 2 && out.length) out[out.length - 1].children.push(text);
    else out.push({ text, children: [] });
  }
  return out;
})();

export const imageRefs = raw.filter((l) => /^!\[\]\[image\d+\]/.test(l.trim())).length;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const href = (p: string) => `${base}${p}`;
export const textUrl = (slug: string) => href(`/text/${slug}/`);

// ---------- The book's structure ----------
// Six parts (the steps of puja), each holding numbered chapters: 2.1, 2.2, 3.1 ...
// Everything that lists, links or orders the texts reads from here.

export interface Chapter { code: string; part: number; slug: string; title: string; url: string; extent: string; pending: boolean }

export const extentOf = (t: LoadedText) => (t.pending ? 'To be added' : t.count ? `${t.count} ${t.unit}` : '');

export const chapters: Chapter[] = STEPS.flatMap((s, p) =>
  s.key === 'mantras'
    ? [{ code: `${p + 1}.1`, part: p, slug: 'mantras', title: 'Daily Mantras to Chant', url: href('/mantras/'), extent: `${mantras.length} mantras`, pending: false }]
    : texts.filter((t) => t.step === s.key).map((t, i) => ({ code: `${p + 1}.${i + 1}`, part: p, slug: t.slug, title: t.title, url: textUrl(t.slug), extent: extentOf(t), pending: t.pending })),
);

export const chapterOf = (slug: string) => chapters.find((c) => c.slug === slug)!;
export const neighbours = (slug: string) => {
  const i = chapters.findIndex((c) => c.slug === slug);
  return { prev: chapters[i - 1], next: chapters[i + 1] };
};
