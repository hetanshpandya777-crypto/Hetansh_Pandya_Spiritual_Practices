import { texts, mantras, misc, href, textUrl } from '../lib/content';

export function GET() {
  const rows: { s: string; u: string; x: string }[] = [];
  for (const m of mantras) rows.push({ s: 'Daily Mantras to Chant', u: `${href('/mantras/')}#${m.id}`, x: [m.note, ...m.deva, ...m.latin].join(' ') });
  for (const t of texts) for (const b of t.blocks) {
    if (b.kind === 'verse') rows.push({ s: t.title, u: `${textUrl(t.slug)}#${b.id}`, x: b.lines.join(' ') });
    else if (b.kind !== 'rule') rows.push({ s: t.title, u: `${textUrl(t.slug)}#${b.id}`, x: b.text });
  }
  misc.forEach((m, i) => rows.push({ s: 'Misc', u: `${href('/rules/')}#r${i + 1}`, x: [m.text, ...m.children].join(' ') }));
  return new Response(JSON.stringify(rows), { headers: { 'Content-Type': 'application/json' } });
}
