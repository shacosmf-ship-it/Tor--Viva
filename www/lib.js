{
// Biblioteca offline: catálogo, leitor (hebraico + português) e busca.
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store = {get(k){try{return localStorage.getItem(k)}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let CAT = null, cur = null, curBook = null;
const cache = new Map();

async function getJSON(u){ const r = await fetch(u); if (!r.ok) throw new Error(r.status); return r.json(); }
async function book(id){
  if (cache.has(id)) return cache.get(id);
  const d = await getJSON("lib/" + id + ".json");
  cache.set(id, d); if (cache.size > 6) cache.delete(cache.keys().next().value);
  return d;
}

const COLINFO = {
  "Tanakh":"A Bíblia hebraica: Torá, Profetas e Escritos. Hebraico com a tradução em português lado a lado.",
  "Brit Chadashá":"A Nova Aliança, em português.",
  "Mishná":"A lei oral compilada por volta de 200 d.C., em hebraico. Os tratados já traduzidos aparecem marcados “hebraico + português”.",
  "Talmud Bavli":"O Talmud Babilônico: Mishná e Guemará, em hebraico e aramaico.",
  "Midrash Rabá":"Comentários dos sábios sobre a Torá e as Cinco Meguilot, em hebraico.",
  "Mishné Torá (Rambam)":"O código de leis de Maimônides, em hebraico.",
  "Shulchan Aruch":"O código de leis de Yossef Caro, em hebraico.",
  "Sidur":"O livro de orações (rito Ashkenaz), em hebraico."
};

async function init(){
  try { CAT = await getJSON("lib/catalog.json"); }
  catch(e){ $("#libsum").textContent = "A biblioteca não está incluída nesta versão (só no aplicativo Android)."; $("#sgo").disabled = true; return; }
  const n = CAT.books.length, npt = CAT.books.filter(b => b.pt).length;
  $("#libsum").textContent = `${n} livros, todos disponíveis sem internet: ${npt} com texto em português e ${n - npt} só no original hebraico/aramaico.`;
  renderCols();
  renderCredits();
  renderScope();
}

function renderCols(){
  $("#reader").hidden = true;
  $("#libnav").innerHTML = `<div class="colgrid">${CAT.cols.map(c => {
    const bs = CAT.books.filter(b => b.col === c); const pt = bs.filter(b => b.pt).length;
    return `<button class="colc" data-col="${esc(c)}"><b>${esc(c)}</b><span>${bs.length} livros · ${pt ? (pt === bs.length ? "em português" : pt + " em português") : "original hebraico"}</span></button>`;
  }).join("")}</div>`;
}

function renderCol(c){
  $("#reader").hidden = true;
  const bs = CAT.books.filter(b => b.col === c);
  const subs = [...new Set(bs.map(b => b.sub || ""))];
  $("#libnav").innerHTML = `<div class="card"><div class="crumb"><button data-home>Biblioteca</button> › <span>${esc(c)}</span></div>
    <h2 style="margin-top:6px">${esc(c)}</h2><p class="mut">${esc(COLINFO[c] || "")}</p>
    ${subs.map(s => `${s ? `<h3 style="margin-top:14px">${esc(s)}</h3>` : ""}<div class="blist">${bs.filter(b => (b.sub || "") === s).map(b =>
      `<button class="bitem" data-book="${b.id}"><span>${esc(b.t)} <span class="tag ${b.pt ? "pt" : "or"}">${b.ptonly ? "português" : b.pt ? "hebraico + português" : "só original"}</span></span><span class="he">${esc(b.he)}</span></button>`).join("")}</div>`).join("")}
  </div>`;
  $("#libnav").scrollIntoView();
}

function nchap(d){ return Math.max(d.h ? d.h.length : 0, d.pfull ? d.p.length : (d.p ? d.p.length : 0)); }
function labelOf(d, i){ return d.pfull ? String(i + 1) : (d.lab[i] || String(i + 1)); }
function heOf(d, i){
  if (!d.h) return null;
  if (d.pfull) { const k = d.lab.indexOf(String(i + 1)); return k >= 0 ? d.h[k] : null; }
  return d.h[i];
}
function ptOf(d, i){ return d.p ? (d.p[i] || null) : null; }

let mode = store.get("rdmode") || "both";
let fs = +(store.get("rdfs") || 17);

async function openBook(id, ch = 0, hit = -1){
  const meta = CAT.books.find(b => b.id === id);
  $("#reader").hidden = false; $("#libnav").innerHTML = "";
  $("#reader").innerHTML = `<div class="card"><p><span class="spin"></span>Abrindo ${esc(meta.t)}…</p></div>`;
  const d = await book(id); cur = d; curBook = meta;
  const N = nchap(d);
  if (ch >= N) ch = 0;
  const secName = meta.col === "Talmud Bavli" ? "Folha" : meta.col === "Sidur" ? "Seção" : "Capítulo";
  $("#reader").innerHTML = `<div class="card">
    <div class="rdhead">
      <div class="crumb"><button data-home>Biblioteca</button> › <button data-col="${esc(meta.col)}">${esc(meta.col)}</button></div>
      <h2>${esc(meta.t)} ${meta.he ? `<span class="he" style="font-size:.8em;color:var(--mut)">${esc(meta.he)}</span>` : ""}</h2>
      <div class="rdbar">
        <button class="btn ghost" id="prv" aria-label="Anterior">‹</button>
        <select id="chs" aria-label="${secName}">${Array.from({length: N}, (_, i) => `<option value="${i}"${i === ch ? " selected" : ""}>${secName} ${esc(labelOf(d, i))}</option>`).join("")}</select>
        <button class="btn ghost" id="nxt" aria-label="Próximo">›</button>
        ${d.h && d.p ? `<select id="mode" aria-label="Idioma"><option value="both">Hebraico + português</option><option value="he">Só hebraico</option><option value="pt">Só português</option></select>` : ""}
        <button class="btn ghost" id="fsm" aria-label="Diminuir letra">A−</button><button class="btn ghost" id="fsp" aria-label="Aumentar letra">A+</button>
      </div>
    </div>
    <div id="rdbody"></div>
    <p class="mut" style="margin-top:12px">Fonte do original: ${esc(meta.src || "—")} (${esc(meta.lic || "")})${meta.ptsrc ? `<br>Português: ${esc(meta.ptsrc)}` : ""}</p>
  </div>`;
  if ($("#mode")) { $("#mode").value = mode; $("#mode").onchange = e => { mode = e.target.value; store.set("rdmode", mode); drawCh(+$("#chs").value); }; }
  $("#chs").onchange = e => drawCh(+e.target.value);
  $("#prv").onclick = () => { const v = Math.max(0, +$("#chs").value - 1); $("#chs").value = v; drawCh(v); };
  $("#nxt").onclick = () => { const v = Math.min(N - 1, +$("#chs").value + 1); $("#chs").value = v; drawCh(v); };
  $("#fsm").onclick = () => { fs = Math.max(13, fs - 1); store.set("rdfs", fs); applyFs(); };
  $("#fsp").onclick = () => { fs = Math.min(28, fs + 1); store.set("rdfs", fs); applyFs(); };
  applyFs(); drawCh(ch, hit);
  $("#reader").scrollIntoView();
}
function applyFs(){ $("#reader").style.setProperty("--fs", fs + "px"); }

function drawCh(i, hit = -1){
  const d = cur; const he = heOf(d, i), pt = ptOf(d, i);
  const showHe = he && (mode !== "pt" || !pt), showPt = pt && (mode !== "he" || !he);
  let html = "";
  const seg = (n, h, p) => `<div class="seg${showHe && showPt ? "" : " one"}${n - 1 === hit ? " hit" : ""}" id="s${n}">
      ${showHe ? `<div class="hetx" lang="he"><span class="n">${n}</span>${esc(h ?? "")}</div>` : ""}
      ${showPt ? `<div class="pttx"><span class="n">${n}</span>${p == null ? `<i class="mut">(sem correspondente)</i>` : esc(p)}</div>` : ""}</div>`;
  if (showHe && showPt && he.length !== pt.length) {
    html += `<div class="note">A numeração dos versículos no hebraico e na tradução em português é diferente neste capítulo (por exemplo, quando o título do salmo conta como versículo). Por isso os dois textos aparecem em blocos separados.</div>`;
    html += `<h3 class="blockh">Hebraico</h3>` + he.map((h, k) => `<div class="seg one${k === hit ? " hit" : ""}" id="s${k+1}"><div class="hetx" lang="he"><span class="n">${k+1}</span>${esc(h)}</div></div>`).join("");
    html += `<h3 class="blockh">Português</h3>` + pt.map((p, k) => `<div class="seg one"><div class="pttx"><span class="n">${k+1}</span>${esc(p)}</div></div>`).join("");
  } else {
    const n = Math.max(showHe ? he.length : 0, showPt ? pt.length : 0);
    for (let k = 0; k < n; k++) html += seg(k + 1, showHe ? he[k] : null, showPt ? (pt[k] ?? null) : null);
  }
  if (!he && !pt) html = `<p class="mut">Esta seção está vazia no texto-fonte.</p>`;
  if (curBook && !curBook.pt) html = `<div class="note">Texto original em hebraico/aramaico. Ainda sem tradução para o português.</div>` + html;
  $("#rdbody").innerHTML = html;
  if (hit >= 0) { const el = document.getElementById("s" + (hit + 1)); if (el) setTimeout(() => el.scrollIntoView({block:"center"}), 50); }
  else $("#reader .rdhead").scrollIntoView();
}

// referência vinda da parashá
async function openRef({en, pt, ch, vs}){
  if (!CAT) await init();
  if (!CAT) return;
  const b = en ? CAT.books.find(x => x.en === en && x.col === "Tanakh") : CAT.books.find(x => x.t === pt);
  if (!b) return;
  window.TVshow("biblia");
  openBook(b.id, Math.max(0, (+ch || 1) - 1), Math.max(0, (+vs || 1) - 1));
}
window.TVLIB = {openRef};

// navegação
document.addEventListener("click", e => {
  const t = e.target.closest("[data-home],[data-col],[data-book],[data-res]"); if (!t || !$("#v-biblia").contains(t)) return;
  if (t.hasAttribute("data-home")) renderCols();
  else if (t.dataset.col) renderCol(t.dataset.col);
  else if (t.dataset.book) openBook(t.dataset.book);
  else if (t.dataset.res) { const [id, c, s] = t.dataset.res.split("|"); openBook(id, +c, +s); }
});

function renderCredits(){
  $("#credits").innerHTML = `<p>Português (Tanakh e Brit Chadashá): Bíblia Livre (BLIVRE), Copyright © Diego Santos, Mario Sérgio e Marco Teles, licença Creative Commons Atribuição 4.0 Brasil.</p>
  <p>Pirkei Avot em português: tradução fiel do hebraico feita para este app.</p>
  <p>Textos hebraicos e aramaicos: edições digitais disponibilizadas pela Sefaria (Tanakh com te’amim, Mishná ed. Romm Vilna 1913, Wikisource, Torat Emet, Daat). Textos do Wikisource sob licença CC BY-SA; os demais em domínio público.</p>`;
}

// ---------- busca ----------
let scope = "all", worker = null;
function renderScope(){
  $("#sscope").innerHTML = [["all","Tudo"],["pt","Só português"],["he","Só hebraico"],["bible","Só Bíblia"]].map(([k,l]) => `<button class="chip${k === scope ? " on" : ""}" data-sc="${k}">${l}</button>`).join("");
}
$("#sscope").addEventListener("click", e => { const b = e.target.closest("[data-sc]"); if (b) { scope = b.dataset.sc; renderScope(); } });
$("#sq").addEventListener("keydown", e => { if (e.key === "Enter") $("#sgo").click(); });
$("#sstop").addEventListener("click", () => { if (worker) { worker.terminate(); worker = null; } $("#sstop").hidden = true; $("#sgo").disabled = false; });
$("#sgo").addEventListener("click", () => {
  const q = $("#sq").value.trim(); if (q.length < 2 || !CAT) return;
  if (worker) worker.terminate();
  const out = $("#sres"); out.hidden = false;
  out.innerHTML = `<div class="prog"><i id="sp"></i></div><p class="mut" id="sst">Buscando…</p><div id="sl"></div>`;
  $("#sgo").disabled = true; $("#sstop").hidden = false;
  const books = CAT.books.filter(b => scope === "all" || (scope === "bible" ? (b.col === "Tanakh" || b.col === "Brit Chadashá") : scope === "pt" ? b.pt : !b.ptonly));
  worker = new Worker("search.js");
  let count = 0;
  worker.onmessage = ev => {
    const m = ev.data;
    if (m.type === "hit") {
      count++;
      const b = CAT.books.find(x => x.id === m.id);
      $("#sl").insertAdjacentHTML("beforeend", `<div class="res" data-res="${m.id}|${m.ch}|${m.seg}"><b>${esc(b.t)} · ${esc(m.label)}:${m.seg + 1}</b><p class="${m.lang === "he" ? "hetx" : ""}" ${m.lang === "he" ? 'lang="he"' : ""}>${esc(m.pre)}<mark>${esc(m.mid)}</mark>${esc(m.post)}</p></div>`);
    } else if (m.type === "prog") {
      $("#sp").style.width = Math.round(100 * m.done / m.total) + "%";
      $("#sst").textContent = `Buscando… ${m.done} de ${m.total} livros · ${count} resultados`;
    } else if (m.type === "done") {
      $("#sp").style.width = "100%";
      $("#sst").textContent = count ? `${count}${m.capped ? "+" : ""} resultados${m.capped ? " (mostrando os primeiros 300)" : ""}` : "Nenhum resultado. No hebraico, tente sem vogais (nikud).";
      $("#sgo").disabled = false; $("#sstop").hidden = true; worker.terminate(); worker = null;
    }
  };
  worker.postMessage({q, scope, books: books.map(b => ({id: b.id, pt: b.pt}))});
});

init();
}
