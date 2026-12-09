{
// Biblioteca offline: catálogo, leitor (hebraico + português) e busca.
// Funciona em várias abas (Bíblia e Biblioteca), cada uma com o seu conjunto de coleções.
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store = {get(k){try{return localStorage.getItem(k)}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let CAT = null; const cache = new Map();
async function getJSON(u){ const r = await fetch(u); if (!r.ok) throw new Error(r.status); return r.json(); }
async function book(id){
  if (cache.has(id)) return cache.get(id);
  const d = await getJSON("lib/" + id + ".json");
  cache.set(id, d); if (cache.size > 8) cache.delete(cache.keys().next().value);
  return d;
}
const catP = getJSON("lib/catalog.json").then(c => (CAT = c)).catch(() => null);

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
let mode = store.get("rdmode2") || "he+pt";
const LANGN = {he:"Hebraico", pt:"Português", en:"Inglês"};
let fs = +(store.get("rdfs") || 17);

function nchap(d){ return Math.max(d.h ? d.h.length : 0, d.p ? d.p.length : 0, d.pfull && d.e ? d.e.length : 0); }
function labelOf(d, i){ return d.pfull ? String(i + 1) : (d.lab[i] || String(i + 1)); }
function heOf(d, i){ if (!d.h) return null; if (d.pfull) { const k = d.lab.indexOf(String(i + 1)); return k >= 0 ? d.h[k] : null; } return d.h[i]; }
function ptOf(d, i){ return d.p ? (d.p[i] || null) : null; }
function enOf(d, i){ return d.e ? (d.e[i] && d.e[i].length ? d.e[i] : null) : null; }
function avail(d){ return ["he","pt","en"].filter(l => l === "he" ? d.h : l === "pt" ? d.p : d.e); }
function modes(d){
  const a = avail(d), out = [];
  for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) out.push(a[i] + "+" + a[j]);
  return out.concat(a);
}

const instances = [];
function makeLib(root){
  const cols = root.dataset.cols === "*" ? null : root.dataset.cols.split("|");
  const isBible = !!cols && root.dataset.practice !== "1";
  const practice = root.dataset.practice === "1";
  const q = s => root.querySelector(s);
  let cur = null, curBook = null, scope = isBible ? "pt" : "all", worker = null;
  root.innerHTML = `
    <div class="card">
      <h2>${esc(root.dataset.title)}</h2>
      <p class="mut" data-r="sum">Carregando o catálogo…</p>
      <div class="row" style="margin-top:6px"><input data-r="sq" placeholder="${isBible ? "Buscar na Bíblia (português ou hebraico)" : "Buscar em todos os livros (português ou hebraico)"}" aria-label="Buscar"></div>
      ${isBible ? "" : `<div class="chips" data-r="scope" style="margin-top:8px"></div>`}
      <div class="row"><button class="btn" data-r="go">Buscar</button><button class="btn ghost" data-r="stop" hidden>Parar</button></div>
      <div data-r="res" hidden></div>
    </div>
    <div data-r="nav"></div>
    <div data-r="reader" hidden></div>
    ${isBible ? "" : `<div class="card"><h3>Créditos e licenças</h3><div class="mut" data-r="credits"></div></div>`}`;
  const R = n => q(`[data-r="${n}"]`);
  const books = () => CAT.books.filter(b => (!cols || cols.includes(b.col)) && (!practice || b.en_ok));

  async function init(){
    await catP;
    if (!CAT) { R("sum").textContent = "A biblioteca não está incluída nesta versão (só no aplicativo Android)."; R("go").disabled = true; return; }
    const bs = books(), npt = bs.filter(b => b.pt).length;
    R("sum").textContent = (isBible || practice) ? (root.dataset.info || "") : `${bs.length} livros, todos disponíveis sem internet: ${npt} com texto em português e ${bs.length - npt} só no original hebraico/aramaico.`;
    if (isBible || practice) renderCol(null); else renderCols();
    renderScope();
    if (R("credits")) R("credits").innerHTML = `<p>Português (Tanakh e Brit Chadashá): Bíblia Livre (BLIVRE), Copyright © Diego Santos, Mario Sérgio e Marco Teles, licença Creative Commons Atribuição 4.0 Brasil.</p>
      <p>Pirkei Avot e Mishná Berakhot em português: traduções fiéis do hebraico feitas para este app.</p>
      <p>Inglês: World English Bible (domínio público); Mishná em inglês das edições Open Mishnah (CC BY-SA), Mishnah Yomit de Joshua Kulp (CC BY), Sefaria Community Translation (CC0), Eighteen Treatises from the Mishna (domínio público) e outras de licença livre.</p>
      <p>Textos hebraicos e aramaicos: edições digitais disponibilizadas pela Sefaria (Tanakh com te’amim, Mishná ed. Romm Vilna 1913, Wikisource, Torat Emet, Daat). Textos do Wikisource sob licença CC BY-SA; os demais em domínio público.</p>`;
  }

  function renderCols(){
    R("reader").hidden = true;
    R("nav").innerHTML = `<div class="colgrid">${CAT.cols.map(c => {
      const bs = CAT.books.filter(b => b.col === c); const pt = bs.filter(b => b.pt).length;
      return `<button class="colc" data-col="${esc(c)}"><b>${esc(c)}</b><span>${bs.length} livros · ${pt ? (pt === bs.length ? "em português" : pt + " em português") : "original hebraico"}</span></button>`;
    }).join("")}</div>`;
  }

  function renderCol(c){
    R("reader").hidden = true;
    const list = c ? [c] : cols;
    R("nav").innerHTML = list.map(cc => {
      const bs = CAT.books.filter(b => b.col === cc && (!practice || b.en_ok));
      const subs = [...new Set(bs.map(b => b.sub || ""))];
      return `<div class="card">${c && !isBible && !practice ? `<div class="crumb"><button data-home>${esc(root.dataset.title)}</button> › <span>${esc(cc)}</span></div>` : ""}
      <h2 style="margin-top:6px">${esc(cc)}</h2><p class="mut">${esc(COLINFO[cc] || "")}</p>
      ${subs.map(s => `${s ? `<h3 style="margin-top:14px">${esc(s)}</h3>` : ""}<div class="blist">${bs.filter(b => (b.sub || "") === s).map(b =>
        `<button class="bitem" data-book="${b.id}"><span>${esc(b.t)} <span class="tag ${b.pt ? "pt" : "or"}">${practice ? (b.pt ? "inglês + português" : "inglês + hebraico") : b.ptonly ? "português" + (b.en_ok ? " · inglês" : "") : b.pt ? "hebraico + português" + (b.en_ok ? " · inglês" : "") : "só original" + (b.en_ok ? " · inglês" : "")}</span></span><span class="he">${esc(b.he)}</span></button>`).join("")}</div>`).join("")}
      </div>`;
    }).join("");
    if (c) R("nav").scrollIntoView();
  }

  async function openBook(id, ch = 0, hit = -1){
    await catP;
    const meta = CAT.books.find(b => b.id === id);
    R("reader").hidden = false; R("nav").innerHTML = "";
    R("reader").innerHTML = `<div class="card"><p><span class="spin"></span>Abrindo ${esc(meta.t)}…</p></div>`;
    const d = await book(id); cur = d; curBook = meta;
    const N = nchap(d); if (ch >= N || ch < 0) ch = 0;
    const secName = meta.col === "Talmud Bavli" ? "Folha" : meta.col === "Sidur" ? "Seção" : "Capítulo";
    R("reader").innerHTML = `<div class="card">
      <div class="rdhead">
        <div class="crumb"><button data-home>${esc(root.dataset.title)}</button>${(isBible || practice) ? "" : ` › <button data-col="${esc(meta.col)}">${esc(meta.col)}</button>`}</div>
        <h2>${esc(meta.t)} ${meta.he ? `<span class="he" style="font-size:.8em;color:var(--mut)">${esc(meta.he)}</span>` : ""}</h2>
        <div class="rdbar">
          <button class="btn ghost" data-r="prv" aria-label="Anterior">‹</button>
          <select data-r="chs" aria-label="${secName}">${Array.from({length: N}, (_, i) => `<option value="${i}"${i === ch ? " selected" : ""}>${secName} ${esc(labelOf(d, i))}</option>`).join("")}</select>
          <button class="btn ghost" data-r="nxt" aria-label="Próximo">›</button>
          ${!practice && modes(d).length > 1 ? `<select data-r="mode" aria-label="Idioma">${modes(d).map(m => `<option value="${m}">${m.includes("+") ? m.split("+").map(x => LANGN[x]).join(" + ") : "Só " + LANGN[m].toLowerCase()}</option>`).join("")}</select>` : ""}
          <button class="btn ghost" data-r="fsm" aria-label="Diminuir letra">A−</button><button class="btn ghost" data-r="fsp" aria-label="Aumentar letra">A+</button>
        </div>
      </div>
      <div data-r="body"></div>
      <p class="mut" style="margin-top:12px">${meta.h !== "" && meta.src ? `Fonte do original: ${esc(meta.src)} (${esc(meta.lic || "")})` : ""}${meta.ptsrc ? `<br>Português: ${esc(meta.ptsrc)}` : ""}${meta.ensrc ? `<br>Inglês: ${esc(meta.ensrc)}` : ""}</p>
    </div>`;
    if (R("mode")) { const ms = modes(d); R("mode").value = ms.includes(mode) ? mode : ms[0]; R("mode").onchange = e => { mode = e.target.value; store.set("rdmode2", mode); drawCh(+R("chs").value); }; }
    R("chs").onchange = e => drawCh(+e.target.value);
    R("prv").onclick = () => { const v = Math.max(0, +R("chs").value - 1); R("chs").value = v; drawCh(v); };
    R("nxt").onclick = () => { const v = Math.min(N - 1, +R("chs").value + 1); R("chs").value = v; drawCh(v); };
    R("fsm").onclick = () => { fs = Math.max(13, fs - 1); store.set("rdfs", fs); applyFs(); };
    R("fsp").onclick = () => { fs = Math.min(28, fs + 1); store.set("rdfs", fs); applyFs(); };
    applyFs(); drawCh(ch, hit);
  }
  function applyFs(){ R("reader").style.setProperty("--fs", fs + "px"); }

  function drawCh(i, hit = -1){
    const d = cur;
    const get = {he: heOf(d, i), pt: ptOf(d, i), en: enOf(d, i)};
    const cls = {he: "hetx", pt: "pttx", en: "pttx"};
    let html = "";
    if (practice) {
      const en = get.en, tr = get.pt || get.he, trl = get.pt ? "pt" : "he";
      if (!en) html = `<p class="mut">Este trecho não tem texto em inglês.</p>`;
      else html = `<div class="note">Leia em inglês e tente entender. Toque em “ver tradução” só depois de tentar.</div>` + en.map((t, k) => `<div class="seg one${k === hit ? " hit" : ""}" data-s="${k}"><div class="pttx" lang="en"><span class="n">${k+1}</span>${esc(t)}</div>${tr && tr[k] != null ? `<details class="trd"><summary>ver tradução</summary><div class="${cls[trl]}" ${trl === "he" ? 'lang="he"' : ""}>${esc(tr[k])}</div></details>` : ""}</div>`).join("");
    } else {
      const ms = modes(d); const m = ms.includes(mode) ? mode : ms[0];
      const langs = m.split("+").filter(l => get[l]);
      if (!langs.length) { const l = ["pt","he","en"].find(x => get[x]); if (l) langs.push(l); }
      const arrs = langs.map(l => get[l]);
      if (langs.length === 2 && arrs[0].length !== arrs[1].length) {
        html += `<div class="note">A numeração dos versículos é diferente entre as duas versões neste capítulo (por exemplo, quando o título do salmo conta como versículo no hebraico). Por isso os textos aparecem em blocos separados.</div>`;
        langs.forEach((l, j) => { html += `<h3 class="blockh">${LANGN[l]}</h3>` + arrs[j].map((t, k) => `<div class="seg one${j === 0 && k === hit ? " hit" : ""}" ${j === 0 ? `data-s="${k}"` : ""}><div class="${cls[l]}" ${l === "he" ? 'lang="he"' : l === "en" ? 'lang="en"' : ""}><span class="n">${k+1}</span>${esc(t)}</div></div>`).join(""); });
      } else {
        const n = Math.max(0, ...arrs.map(a => a.length));
        for (let k = 0; k < n; k++) {
          html += `<div class="seg${langs.length > 1 ? "" : " one"}${k === hit ? " hit" : ""}" data-s="${k}">` + langs.map((l, j) => `<div class="${cls[l]}" ${l === "he" ? 'lang="he"' : l === "en" ? 'lang="en"' : ""}><span class="n">${k+1}</span>${arrs[j][k] == null ? `<i class="mut">(sem correspondente)</i>` : esc(arrs[j][k])}</div>`).join("") + `</div>`;
        }
      }
      if (!arrs.length) html = `<p class="mut">Esta seção está vazia no texto-fonte.</p>`;
      if (curBook && !curBook.pt && !(langs.includes("en"))) html = `<div class="note">Texto original em hebraico/aramaico. Ainda sem tradução para o português.</div>` + html;
    }
    R("body").innerHTML = html;
    const el = hit >= 0 ? R("body").querySelector(`[data-s="${hit}"]`) : null;
    if (el) setTimeout(() => el.scrollIntoView({block:"center"}), 60);
    else R("reader").querySelector(".rdhead").scrollIntoView();
  }

  function renderScope(){
    if (isBible) return;
    R("scope").innerHTML = [["all","Tudo"],["pt","Só português"],["he","Só hebraico"],["bible","Só Bíblia"]].map(([k,l]) => `<button class="chip${k === scope ? " on" : ""}" data-sc="${k}">${l}</button>`).join("");
  }
  function runSearch(qv, bookFilter, out, onDone){
    if (worker) worker.terminate();
    out.hidden = false;
    out.innerHTML = `<div class="prog"><i></i></div><p class="mut" data-r2="st">Buscando…</p><div data-r2="list"></div>`;
    const bar = out.querySelector(".prog i"), st = out.querySelector('[data-r2="st"]'), list = out.querySelector('[data-r2="list"]');
    const bs = CAT.books.filter(bookFilter);
    worker = new Worker("search.js"); let count = 0;
    worker.onmessage = ev => {
      const m = ev.data;
      if (m.type === "hit") {
        count++; const b = CAT.books.find(x => x.id === m.id);
        list.insertAdjacentHTML("beforeend", `<div class="res" data-res="${m.id}|${m.ch}|${m.seg}"><b>${esc(b.t)} · ${esc(m.label)}:${m.seg + 1}</b><p class="${m.lang === "he" ? "hetx" : ""}" ${m.lang === "he" ? 'lang="he"' : ""}>${esc(m.pre)}<mark>${esc(m.mid)}</mark>${esc(m.post)}</p></div>`);
      } else if (m.type === "prog") {
        bar.style.width = Math.round(100 * m.done / m.total) + "%";
        st.textContent = `Buscando… ${m.done} de ${m.total} livros · ${count} resultados`;
      } else if (m.type === "done") {
        bar.style.width = "100%";
        st.textContent = count ? `${count}${m.capped ? "+" : ""} resultados${m.capped ? " (mostrando os primeiros 300)" : ""}` : "Nenhum resultado. No hebraico, tente sem vogais (nikud).";
        worker.terminate(); worker = null; onDone && onDone();
      }
    };
    worker.postMessage({q: qv, books: bs.map(b => ({id: b.id, pt: b.pt, en: b.en_ok})), lang: practice ? "en" : null});
  }

  if (R("scope")) R("scope").addEventListener("click", e => { const b = e.target.closest("[data-sc]"); if (b) { scope = b.dataset.sc; renderScope(); } });
  R("sq").addEventListener("keydown", e => { if (e.key === "Enter") R("go").click(); });
  R("stop").addEventListener("click", () => { if (worker) { worker.terminate(); worker = null; } R("stop").hidden = true; R("go").disabled = false; });
  R("go").addEventListener("click", () => {
    const qv = R("sq").value.trim(); if (qv.length < 2 || !CAT) return;
    R("go").disabled = true; R("stop").hidden = false;
    const f = practice ? (b => cols.includes(b.col) && b.en_ok) : isBible ? (b => cols.includes(b.col)) : (b => scope === "all" || (scope === "bible" ? (b.col === "Tanakh" || b.col === "Brit Chadashá") : scope === "pt" ? b.pt : !b.ptonly));
    runSearch(qv, f, R("res"), () => { R("go").disabled = false; R("stop").hidden = true; });
  });
  root.addEventListener("click", e => {
    const t = e.target.closest("[data-home],[data-col],[data-book],[data-res]"); if (!t) return;
    if (t.hasAttribute("data-home")) { (isBible || practice) ? renderCol(null) : renderCols(); }
    else if (t.dataset.col) renderCol(t.dataset.col);
    else if (t.dataset.book) openBook(t.dataset.book);
    else if (t.dataset.res) { const [id, c, s] = t.dataset.res.split("|"); openBook(id, +c, +s); }
  });
  init();
  return {openBook, isBible, practice};
}

document.querySelectorAll(".libroot").forEach(r => instances.push(makeLib(r)));

// Abre uma referência: Bíblia na aba Bíblia, demais livros na Biblioteca
async function openRef({en, pt, ch, vs, label}){
  await catP; if (!CAT) return;
  let b = null;
  if (en) b = CAT.books.find(x => x.en === en && x.col === "Tanakh") || CAT.books.find(x => x.en === en);
  else if (pt) b = CAT.books.find(x => x.t === pt && (x.col === "Brit Chadashá" || x.col === "Tanakh"));
  if (!b) return;
  const bibleBook = b.col === "Tanakh" || b.col === "Brit Chadashá";
  const inst = instances.find(i => !i.practice && i.isBible === bibleBook) || instances[0];
  window.TVshow(bibleBook ? "bible" : "biblia");
  let chIdx = Math.max(0, (+ch || 1) - 1);
  if (label != null && label !== "") { const d = await book(b.id); chIdx = Math.max(0, d.lab.indexOf(String(label))); }
  inst.openBook(b.id, chIdx, vs ? Math.max(0, +vs - 1) : -1);
}
async function openId(id, ch, seg){
  await catP; const b = CAT.books.find(x => x.id === id); if (!b) return;
  const bibleBook = b.col === "Tanakh" || b.col === "Brit Chadashá";
  const inst = instances.find(i => !i.practice && i.isBible === bibleBook) || instances[0];
  window.TVshow(bibleBook ? "bible" : "biblia");
  inst.openBook(id, +ch || 0, seg == null ? -1 : +seg);
}
window.TVLIB = {openRef, openId, catP, book, getCat: () => CAT};
}
