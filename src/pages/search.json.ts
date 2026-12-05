import { texts, mantras, misc, chapters, href } from '../lib/content';

// One row per mantra, verse, heading or rule, in the order of the contents.
//   s  the text it belongs to      c  that text's chapter code
//   u  where it is                 n  the number it carries in the book, if it has one
//   x  the words themselves
export function GET() {
  const rows: { s: string; c: string; u: string; x: string; n?: number }[] = [];
  for (const ch of chapters) {
    if (ch.slug === 'mantras') {
      mantras.forEach((m, i) => rows.push({ s: ch.title, c: ch.code, u: `${ch.url}#${m.id}`, n: i + 1, x: [m.note, ...m.deva, ...m.latin].join(' ') }));
      continue;
    }
    const t = texts.find((x) => x.slug === ch.slug)!;
    for (const b of t.blocks) {
      if (b.kind === 'verse') rows.push({ s: ch.title, c: ch.code, u: `${ch.url}#${b.id}`, n: b.n || undefined, x: b.lines.join(' ') });
      else if (b.kind !== 'rule') rows.push({ s: ch.title, c: ch.code, u: `${ch.url}#${b.id}`, x: b.text });
    }
  }
  misc.forEach((m, i) => rows.push({ s: 'Misc', c: 'A', u: `${href('/rules/')}#r${i + 1}`, n: i + 1, x: [m.text, ...m.children].join(' ') }));
  return new Response(JSON.stringify(rows), { headers: { 'Content-Type': 'application/json' } });
}
