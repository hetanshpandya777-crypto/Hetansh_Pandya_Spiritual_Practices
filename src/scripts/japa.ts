// Today's japa tallies, kept on this device only.
const KEY = 'sp:japa';
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };

export function tallies(): Record<string, number> {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    return s && s.date === today() ? s.counts : {};
  } catch { return {}; }
}
export function setTally(id: string, n: number) {
  const counts = tallies();
  counts[id] = n;
  try { localStorage.setItem(KEY, JSON.stringify({ date: today(), counts })); } catch {}
}
export function describe(n: number, target: number | null): string {
  if (!n) return target ? `${target} times` : 'No count given in the manual';
  if (!target) return `${n} today`;
  const rounds = Math.floor(n / target);
  return n < target ? `${n} of ${target} today` : `${n} today, ${rounds} ${rounds === 1 ? 'round' : 'rounds'} of ${target} complete`;
}
