// Busca offline em todos os livros (roda em segundo plano).
const HEB = /[א-ת]/;
function normMap(s, he){
  let out = "", map = [];
  for (let i = 0; i < s.length; i++) {
    const c = s[i], code = c.charCodeAt(0);
    if (he) {
      if ((code >= 0x0591 && code <= 0x05BD) || code === 0x05BF || code === 0x05C1 || code === 0x05C2 || code === 0x05C4 || code === 0x05C5 || code === 0x05C7 || code === 0x200F || code === 0x200E) continue;
      if (code === 0x05BE || code === 0x05C3) { out += " "; map.push(i); continue; }
      out += c; map.push(i);
    } else {
      const n = c.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      for (const ch of n) { out += ch; map.push(i); }
    }
  }
  return [out, map];
}
const quick = (s, he) => normMap(s, he)[0];

onmessage = async e => {
  const {q, books, perBook, countAll, lang} = e.data;
  const he = HEB.test(q); const useEn = lang === "en";
  const nq = quick(q.trim(), he);
  let hits = 0, done = 0; const LIMIT = countAll ? 1e9 : 300;
  for (const b of books) {
    if (!he && !useEn && !b.pt) { done++; continue; }
    let d;
    try { d = await (await fetch("lib/" + b.id + ".json")).json(); } catch (err) { done++; continue; }
    const groups = he ? d.h : useEn ? d.e : d.p; let inBook = 0;
    if (groups) {
      for (let k = 0; k < groups.length && hits < LIMIT; k++) {
        const segs = groups[k] || [];
        let chIdx = k, label = d.lab ? (d.lab[k] || String(k + 1)) : String(k + 1);
        if (d.pfull) { if (he) { chIdx = (+d.lab[k] || 1) - 1; } else { label = String(k + 1); } }
        if (!he && !d.h) label = String(k + 1);
        for (let s = 0; s < segs.length && hits < LIMIT; s++) {
          const t = segs[s]; if (!t) continue;
          const [n, map] = normMap(t, he);
          const p = n.indexOf(nq); if (p < 0) continue;
          inBook++;
          if (countAll && inBook > (perBook || 3)) { continue; }
          const a = map[p], z = map[Math.min(p + nq.length - 1, map.length - 1)] + 1;
          const from = Math.max(0, a - 60), to = Math.min(t.length, z + 80);
          postMessage({type: "hit", id: b.id, ch: chIdx, seg: s, label, lang: he ? "he" : useEn ? "en" : "pt",
            pre: (from > 0 ? "…" : "") + t.slice(from, a), mid: t.slice(a, z), post: t.slice(z, to) + (to < t.length ? "…" : "")});
          hits++;
        }
      }
    }
    if (countAll) postMessage({type: "count", id: b.id, n: inBook});
    done++;
    if (done % 3 === 0 || done === books.length) postMessage({type: "prog", done, total: books.length});
    if (hits >= LIMIT) break;
  }
  postMessage({type: "done", capped: hits >= LIMIT});
};
