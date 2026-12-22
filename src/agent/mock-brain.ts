import { Hit, terms } from './bm25';

export interface AnswerCall {
  answerable: boolean;
  answer: string;
  citations: { chunkId: string; quote: string }[];
  abstain_reason?: string;
}

function sentences(t: string) {
  return t.split(/(?<=[.!?])(?<!\b[A-Z]\.)\s+(?=[A-Z0-9])/).map((s) => s.trim()).filter(Boolean);
}

/** Extractive stand-in for the model: returns the best-matching sentences verbatim, each cited. */
export function mockAnswer(question: string, hits: Hit[], summarise: boolean): AnswerCall {
  if (summarise) {
    const cites = hits.slice(0, 6).map((h) => ({ chunkId: h.chunk.id, quote: sentences(h.chunk.text)[0] }));
    return { answerable: true, answer: cites.map((c) => `${c.quote} [${c.chunkId}]`).join(' '), citations: cites };
  }
  const q = new Set(terms(question));
  if (/\b(trend|history|over time|changed?|timeline|progress|last \d+ months?|since|decisions?)\b/i.test(question)) {
    // Time-based question: one best sentence per passage, oldest to newest (hits arrive date-sorted).
    const cites: { chunkId: string; quote: string }[] = [];
    for (const h of hits.slice(0, 8)) {
      const best = sentences(h.chunk.text).map((s) => ({ s, n: new Set(terms(s).filter((t) => q.has(t))).size })).sort((a, b) => b.n - a.n)[0];
      if (best && best.n) cites.push({ chunkId: h.chunk.id, quote: best.s });
    }
    if (cites.length) return { answerable: true, answer: cites.map((c) => `${c.quote} [${c.chunkId}]`).join(' '), citations: cites };
  }
  const scored: { chunkId: string; s: string; n: number }[] = [];
  for (const h of hits.slice(0, 3))
    for (const s of sentences(h.chunk.text)) {
      const n = new Set(terms(s).filter((t) => q.has(t))).size;
      if (n) scored.push({ chunkId: h.chunk.id, s, n });
    }
  scored.sort((a, b) => b.n - a.n);
  const best = scored.slice(0, 2);
  if (!best.length || best[0].n / Math.max(q.size, 1) < 0.34)
    return { answerable: false, answer: '', citations: [], abstain_reason: 'No passage answers the question.' };
  return {
    answerable: true,
    answer: best.map((b) => `${b.s} [${b.chunkId}]`).join(' '),
    citations: best.map((b) => ({ chunkId: b.chunkId, quote: b.s })),
  };
}
