import { Chunk } from '../corpus/types';

const STOP = new Set(
  'a an and are as at be by can did do does for from had has have how i if in into is it its of on or our should that the their them there these they this to was were what when where which who why will with would you your me my about tell us any show trend trends last month months year years history time list give made make summary summarise overview latest recent'.split(' '),
);

export function stem(w: string) {
  if (w.length > 5 && w.endsWith('ing')) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith('ed')) return w.slice(0, -2);
  if (w.length > 4 && w.endsWith('es')) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('s')) return w.slice(0, -1);
  return w;
}

export function terms(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => !STOP.has(w)).map(stem);
}

export interface Hit {
  chunk: Chunk;
  score: number;
  /** Share of distinct question terms found in the chunk (title counts). Used for abstention. */
  coverage: number;
}

/** BM25 over the given chunks only (so access filtering happens before scoring, not after). */
export function search(query: string, pool: Chunk[], k = 5): Hit[] {
  const q = [...new Set(terms(query))];
  if (!q.length || !pool.length) return [];
  const docs = pool.map((c) => terms(`${c.title} ${c.text}`));
  const avg = docs.reduce((s, d) => s + d.length, 0) / docs.length;
  const df = new Map<string, number>();
  for (const d of docs) for (const t of new Set(d)) df.set(t, (df.get(t) ?? 0) + 1);
  const hits: Hit[] = pool.map((chunk, i) => {
    const tf = new Map<string, number>();
    for (const t of docs[i]) tf.set(t, (tf.get(t) ?? 0) + 1);
    let score = 0;
    let matched = 0;
    for (const t of q) {
      const f = tf.get(t) ?? 0;
      if (!f) continue;
      matched++;
      const idf = Math.log(1 + (pool.length - (df.get(t) ?? 0) + 0.5) / ((df.get(t) ?? 0) + 0.5));
      score += (idf * (f * 2.2)) / (f + 1.2 * (0.25 + 0.75 * (docs[i].length / avg)));
    }
    return { chunk, score, coverage: matched / q.length };
  });
  return hits.filter((h) => h.score > 0).sort((a, b) => b.score - a.score).slice(0, k);
}
