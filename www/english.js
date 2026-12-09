{
// Aba Inglês com a Bíblia: prática de leitura e tradução.
const $ = s => document.querySelector(s);
const L = window.TVLIB;
let cur = null;
async function pick(seed){
  await L.catP; const C = L.getCat(); if (!C) { $("#pv").textContent = "Indisponível nesta versão."; return; }
  const bs = C.books.filter(b => (b.col === "Tanakh" || b.col === "Brit Chadashá") && b.en_ok);
  let r = seed;
  const rnd = n => { r = (r * 9301 + 49297) % 233280; return Math.floor(r / 233280 * n); };
  for (let tries = 0; tries < 20; tries++) {
    const b = bs[rnd(bs.length)]; const d = await L.book(b.id);
    const c = rnd(d.p.length); const pt = d.p[c], en = d.e && d.e[c];
    if (!en || !pt || en.length !== pt.length) continue;
    const v = rnd(en.length); if (!en[v] || en[v].length < 30 || en[v].length > 260) continue;
    cur = {b, c, v, en: en[v], pt: pt[v]}; break;
  }
  if (!cur) return;
  $("#pv").textContent = cur.en;
  $("#pref").innerHTML = "";
  const a = document.createElement("a"); a.href = "#"; a.textContent = `${cur.b.t} ${cur.c + 1}:${cur.v + 1}`;
  if (cur.b.col === "Tanakh") a.dataset.openEn = cur.b.en; else a.dataset.openPt = cur.b.t;
  a.dataset.ch = cur.c + 1; a.dataset.vs = cur.v + 1;
  $("#pref").append("Referência: ", a, " (abre na aba Bíblia)");
  $("#ppt").hidden = true; $("#pans").value = "";
}
$("#pshow").addEventListener("click", () => {
  if (!cur) return;
  const box = $("#ppt"); box.hidden = false; box.innerHTML = "";
  const l = document.createElement("div"); l.className = "lbl"; l.textContent = "TRADUÇÃO (BÍBLIA LIVRE)";
  const p = document.createElement("p"); p.style.margin = "6px 0 0"; p.textContent = cur.pt;
  const t = document.createElement("p"); t.className = "mut"; t.style.margin = "8px 0 0";
  t.textContent = $("#pans").value.trim() ? "Compare com o que você escreveu. Não precisa ser palavra por palavra: o importante é entender o sentido." : "Dica: da próxima vez, escreva primeiro o que entendeu e depois compare.";
  box.append(l, p, t);
});
$("#pnext").addEventListener("click", () => pick(Date.now() % 233280));
pick(Math.floor(Date.now() / 864e5) % 233280);
}
