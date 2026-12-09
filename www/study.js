{
// Aba Estudo: porção do dia e pesquisa de temas e personagens (offline).
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const L = window.TVLIB;
const PTN = {"Genesis":"Gênesis","Exodus":"Êxodo","Leviticus":"Levítico","Numbers":"Números","Deuteronomy":"Deuteronômio"};
let TOP = null;

const today = new Date(); today.setHours(12, 0, 0, 0);
const doy = Math.floor((today - new Date(today.getFullYear(), 0, 1)) / 864e5);
const dayNum = Math.floor(today / 864e5);

async function bookBy(pred){ await L.catP; const C = L.getCat(); if (!C) return [null, null]; const b = C.books.find(pred); return b ? [b, await L.book(b.id)] : [null, null]; }

function versesHTML(he, pt, from, to){
  // he/pt: arrays de versículos do mesmo capítulo; índices 0-based inclusivos
  let h = "";
  for (let k = from; k <= to; k++) {
    h += `<div class="vv">${he && he[k] != null ? `<div class="hetx" lang="he"><span class="n">${k+1}</span>${esc(he[k])}</div>` : ""}${pt && pt[k] != null ? `<div class="pttx"><span class="n">${k+1}</span>${esc(pt[k])}</div>` : ""}</div>`;
  }
  return h;
}
function chapterOf(d, c){ const k = d.lab.indexOf(String(c)); return [k >= 0 ? d.h[k] : null, d.p ? d.p[c - 1] : null]; }

async function daily(){
  const box = $("#daily");
  let html = `<h2>Porção do dia</h2><p class="mut">${esc(today.toLocaleDateString("pt-BR", {weekday:"long", day:"numeric", month:"long", year:"numeric"}))}${typeof HC !== "undefined" ? " · " + esc(new HC.HDate(today).render("he-x-NoNikud")) : ""}</p>`;

  // 1. Torá do dia: a aliyá da parashá da semana correspondente ao dia
  try {
    const sat = new Date(today); sat.setDate(sat.getDate() + ((6 - sat.getDay() + 7) % 7));
    const ley = HC.getLeyningOnDate(new HC.HDate(sat), false);
    const n = String(today.getDay() + 1);
    const al = ley && ley.fullkriyah && ley.fullkriyah[n];
    if (al) {
      const [b, d] = await bookBy(x => x.en === al.k && x.col === "Tanakh");
      const [c1, v1] = al.b.split(":").map(Number), [c2, v2] = al.e.split(":").map(Number);
      let body = "", mismatch = false;
      for (let c = c1; c <= c2; c++) {
        const [he, pt] = chapterOf(d, c);
        if (!he || !pt || he.length !== pt.length) mismatch = true;
        const a = c === c1 ? v1 - 1 : 0, z = c === c2 ? v2 - 1 : (he ? he.length - 1 : 0);
        body += (c1 !== c2 ? `<div class="lbl" style="margin-top:8px">Capítulo ${c}</div>` : "") + versesHTML(he, mismatch ? null : pt, a, z);
      }
      const nm = (ley.parsha || [ley.name.en]).join("-");
      html += `<div class="dsec"><div class="lbl">TORÁ DO DIA · ${n}ª ALIYÁ DE ${esc(nm.toUpperCase())}</div><h3><a href="#" data-open-en="${esc(al.k)}" data-ch="${c1}" data-vs="${v1}">${esc((PTN[al.k] || al.k) + " " + al.b + "–" + al.e)}</a></h3>
        ${mismatch ? `<p class="note">A numeração em português difere neste trecho; toque na referência para ler o português no capítulo.</p>` : ""}${body}</div>`;
    }
  } catch (e) {}

  // 2. Salmo do dia
  try {
    const ps = (doy % 150) + 1;
    const [b, d] = await bookBy(x => x.en === "Psalms");
    const [he, pt] = chapterOf(d, ps);
    const same = he && pt && he.length === pt.length;
    html += `<div class="dsec"><div class="lbl">SALMO DO DIA</div><h3><a href="#" data-open-en="Psalms" data-ch="${ps}">Salmo ${ps}</a></h3>
      <details><summary>Ler o salmo</summary>${same ? versesHTML(he, pt, 0, he.length - 1) : `<p class="note">A numeração dos versículos difere entre o hebraico e o português neste salmo (o título conta como versículo no hebraico).</p><h4>Hebraico</h4>${versesHTML(he, null, 0, he.length - 1)}<h4>Português</h4>${versesHTML(null, pt, 0, pt.length - 1)}`}</details></div>`;
  } catch (e) {}

  // 3. Brit Chadashá do dia (260 capítulos ao longo do ano)
  try {
    await L.catP; const C = L.getCat();
    const nt = C.books.filter(b => b.col === "Brit Chadashá");
    const all = []; for (const b of nt) { const d = await L.book(b.id); d.p.forEach((_, i) => all.push([b, i])); }
    const [b, i] = all[doy % all.length]; const d = await L.book(b.id); const pt = d.p[i];
    html += `<div class="dsec"><div class="lbl">BRIT CHADASHÁ DO DIA</div><h3><a href="#" data-open-pt="${esc(b.t)}" data-ch="${i+1}">${esc(b.t)} ${i+1}</a></h3>
      ${versesHTML(null, pt, 0, Math.min(4, pt.length - 1))}${pt.length > 5 ? `<p><a href="#" data-open-pt="${esc(b.t)}" data-ch="${i+1}" data-vs="6">Continuar lendo o capítulo ›</a></p>` : ""}</div>`;
  } catch (e) {}

  // 4. Sabedoria dos sábios: uma mishná traduzida
  try {
    await L.catP; const C = L.getCat();
    const tr = C.books.filter(b => b.pt && !b.ptonly && b.col === "Mishná");
    const items = [];
    for (const b of tr) { const d = await L.book(b.id); d.h.forEach((ch, ci) => ch.forEach((_, si) => { if (d.p && d.p[ci] && d.p[ci][si]) items.push([b, d, ci, si]); })); }
    if (items.length) {
      const [b, d, ci, si] = items[dayNum % items.length];
      html += `<div class="dsec"><div class="lbl">SABEDORIA DOS SÁBIOS</div><h3><a href="#" data-open-en="${esc(b.en)}" data-lab="${esc(d.lab[ci])}" data-vs="${si+1}">${esc(b.t)} ${esc(d.lab[ci])}:${si+1}</a></h3>
        <div class="vv"><div class="hetx" lang="he">${esc(d.h[ci][si])}</div><div class="pttx">${esc(d.p[ci][si])}</div></div></div>`;
    }
  } catch (e) {}

  // 5. Perguntas para reflexão
  if (TOP) {
    const r = TOP.reflexao, k = dayNum % r.length;
    html += `<div class="dsec"><div class="lbl">PARA REFLETIR</div><ul class="refs">${[r[k], r[(k + 3) % r.length], r[(k + 6) % r.length]].map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
  }
  box.innerHTML = html;
}

// ---------- temas e personagens ----------
function listTopics(qv){
  const nq = norm(qv.trim());
  const ts = TOP.temas.filter(t => !nq || norm(t.t + " " + t.alias.join(" ") + " " + t.tipo).includes(nq));
  const groups = ["Personagem", "Tema"];
  $("#tlist").innerHTML = ts.length ? groups.map(g => {
    const gs = ts.filter(t => t.tipo === g); if (!gs.length) return "";
    return `<div class="lbl" style="margin-top:6px">${g === "Personagem" ? "PERSONAGENS" : "TEMAS"}</div>` + gs.map(t => `<button class="titem" data-topic="${t.id}"><b>${esc(t.t)}</b><span>${esc(t.resumo.slice(0, 110))}${t.resumo.length > 110 ? "…" : ""}</span></button>`).join("");
  }).join("") : `<p class="mut">Nenhum tema pronto com esse nome. Toque abaixo para procurar a palavra em toda a biblioteca.</p><button class="btn ghost" data-free="${esc(qv)}">Procurar “${esc(qv)}” em todos os livros</button>`;
}

function topicHTML(t){
  const li = (arr, f) => arr.length ? `<ul class="refs">${arr.map(f).join("")}</ul>` : `<p class="mut">—</p>`;
  return `<div class="lbl">${esc(t.tipo.toUpperCase())}</div><h2>${esc(t.t)} ${t.he ? `<span class="he" style="font-size:.7em;color:var(--mut)">${esc(t.he)}</span>` : ""}</h2>
    <p>${esc(t.resumo)}</p>
    <h3 style="margin-top:12px">No Tanakh</h3>${li(t.tanakh, r => `<li><a href="#" data-open-en="${esc(r[0])}" data-ch="${r[1]}" data-vs="${r[2]}">${esc(r[3])}</a></li>`)}
    <h3 style="margin-top:12px">Na Brit Chadashá</h3>${li(t.nt, r => `<li><a href="#" data-open-pt="${esc(r[0])}" data-ch="${r[1]}" data-vs="${r[2]}">${esc(r[3])}</a></li>`)}
    <h3 style="margin-top:12px">Nos escritos judaicos</h3>${li(t.jud, r => `<li><a href="#" data-open-en="${esc(r[0])}" data-lab="${esc(r[1])}" ${r[2] ? `data-vs="${r[2]}"` : ""}>${esc(r[3])}</a></li>`)}
    <div class="corr"><div class="lbl">CORRELAÇÃO</div><p style="margin:6px 0 0">${esc(t.corr)}</p></div>
    <h3 style="margin-top:14px">Onde aparece na biblioteca</h3>
    <p class="mut">Procura ${t.pt ? `“${esc(t.pt)}” na Bíblia em português` : ""}${t.pt && t.he ? " e " : ""}${t.he ? `“${esc(t.he)}” nos textos hebraicos` : ""}.</p>
    <button class="btn ghost" data-occ="${t.id}">Mostrar ocorrências</button><div data-occout></div>
    <p class="mut" style="margin-top:10px">Resumo e correlação escritos para o app. Referências do Tanakh na numeração hebraica.</p>`;
}

let worker = null;
function occurrences(terms, out){
  // terms: [{q, filter}] — roda as buscas em sequência e agrupa por coleção
  if (worker) worker.terminate();
  const C = L.getCat(); const counts = {}; const hits = [];
  out.innerHTML = `<div class="prog"><i></i></div><p class="mut" data-st>Procurando…</p>`;
  const bar = out.querySelector(".prog i"), st = out.querySelector("[data-st]");
  let ti = 0;
  const next = () => {
    if (ti >= terms.length) {
      const cols = Object.keys(counts);
      const sample = cols.map(c => { const hs = hits.filter(h => h.col === c); return `<div class="lbl" style="margin-top:12px">${esc(c.toUpperCase())} · ${counts[c]} ocorrência${counts[c] === 1 ? "" : "s"}</div>` + hs.slice(0, 6).map(h => `<div class="res" data-oid="${h.id}|${h.ch}|${h.seg}"><b>${esc(h.t)} · ${esc(h.label)}:${h.seg + 1}</b><p class="${h.lang === "he" ? "hetx" : ""}">${esc(h.pre)}<mark>${esc(h.mid)}</mark>${esc(h.post)}</p></div>`).join(""); }).join("");
      out.innerHTML = cols.length ? `<div class="occ">${cols.map(c => `<div class="row2"><span>${esc(c)}</span><b>${counts[c]}</b></div>`).join("")}</div>${sample}`
        : `<p class="mut">Nenhuma ocorrência encontrada.</p>`;
      return;
    }
    const {q, filter} = terms[ti++];
    const heQ = /[\u05D0-\u05EA]/.test(q);
    const key = col => col === "Tanakh" ? (heQ ? "Tanakh (hebraico)" : "Tanakh (português)") : col;
    const bs = C.books.filter(filter);
    worker = new Worker("search.js");
    worker.onmessage = ev => {
      const m = ev.data;
      if (m.type === "hit") { const b = C.books.find(x => x.id === m.id); hits.push({...m, t: b.t, col: key(b.col)}); }
      else if (m.type === "count") { if (m.n) { const b = C.books.find(x => x.id === m.id); counts[key(b.col)] = (counts[key(b.col)] || 0) + m.n; } }
      else if (m.type === "prog") { bar.style.width = Math.round(100 * (ti - 1 + m.done / m.total) / terms.length) + "%"; st.textContent = `Procurando “${q}”… ${m.done} de ${m.total} livros`; }
      else if (m.type === "done") { worker.terminate(); worker = null; next(); }
    };
    worker.postMessage({q, books: bs.map(b => ({id: b.id, pt: b.pt})), countAll: true, perBook: 2});
  };
  next();
}

document.addEventListener("click", e => {
  const tb = e.target.closest("[data-topic]");
  if (tb) { const t = TOP.temas.find(x => x.id === tb.dataset.topic); $("#tdet").hidden = false; $("#tdet").innerHTML = topicHTML(t); $("#tdet").scrollIntoView(); return; }
  const ob = e.target.closest("[data-occ]");
  if (ob) {
    const t = TOP.temas.find(x => x.id === ob.dataset.occ); const terms = [];
    if (t.pt) terms.push({q: t.pt, filter: b => b.col === "Tanakh" || b.col === "Brit Chadashá"});
    if (t.he) terms.push({q: t.he, filter: b => !b.ptonly && b.col !== "Tanakh"});
    if (t.he) terms.push({q: t.he, filter: b => b.col === "Tanakh"});
    occurrences(terms, ob.nextElementSibling); return;
  }
  const fb = e.target.closest("[data-free]");
  if (fb) {
    const q = fb.dataset.free; $("#tdet").hidden = false;
    $("#tdet").innerHTML = `<h3>Ocorrências de “${esc(q)}”</h3><div data-fo></div>`;
    occurrences([{q, filter: b => /[א-ת]/.test(q) ? !b.ptonly : b.pt}], $("#tdet [data-fo]")); return;
  }
  const r = e.target.closest("[data-oid]");
  if (r) { const [id, c, s] = r.dataset.oid.split("|"); L.openId(id, +c, +s); }
});
$("#tq").addEventListener("input", e => listTopics(e.target.value));

fetch("topics.json").then(r => r.json()).then(t => { TOP = t; listTopics(""); daily(); }).catch(() => { $("#tlist").innerHTML = `<p class="mut">Temas indisponíveis.</p>`; daily(); });
}
