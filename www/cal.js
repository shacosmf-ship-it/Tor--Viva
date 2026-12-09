{
// Calendário bíblico e judaico, lado a lado com o calendário gregoriano.
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
if (typeof HC === "undefined") { $("#cgrid").innerHTML = "<p class='mut'>Calendário indisponível.</p>"; }
else {
const MESES = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const WD = ["dom","seg","ter","qua","qui","sex","sáb"];
const BIB = {1:"Aviv (Êx 13:4)",2:"Ziv (1Rs 6:1)",7:"Etanim (1Rs 8:2)",8:"Bul (1Rs 6:38)"};
const MPT = {"Nisan":"Nissan","Iyyar":"Iyar","Sivan":"Sivan","Tamuz":"Tamuz","Av":"Av","Elul":"Elul","Tishrei":"Tishrei","Cheshvan":"Cheshvan","Kislev":"Kislev","Tevet":"Tevet","Sh'vat":"Shevat","Adar":"Adar","Adar I":"Adar I","Adar II":"Adar II"};
const today = new Date(); today.setHours(12,0,0,0);
let vy = today.getFullYear(), vm = today.getMonth(), sel = new Date(today);
const MINY = 2026, MAXY = 2050;
if (vy < MINY) { vy = MINY; vm = 0; } if (vy > MAXY) { vy = MAXY; vm = 11; }
let CD = null; fetch("calday.json").then(r => r.json()).then(j => { CD = j; }).catch(() => {});

function gem(n){
  if (n === 15) return "ט״ו"; if (n === 16) return "ט״ז";
  const T = ["","י","כ","ל"], U = ["","א","ב","ג","ד","ה","ו","ז","ח","ט"];
  const s = T[Math.floor(n/10)] + U[n % 10];
  return s.length > 1 ? s.slice(0,-1) + "״" + s.slice(-1) : s + "׳";
}
const mname = hd => MPT[hd.getMonthName()] || hd.getMonthName();
function bibMonth(hd){ const m = hd.getMonth(); return `${m}º mês${BIB[m] ? " — " + BIB[m] : ""}`; }

function evName(e){
  const r = e.render("en"), b = e.basename();
  if (DATA.FEAST[b] && !/^Erev /.test(r)) {
    if (b === "Chanukah") { const m = /(\d+) Candle/.exec(r); return m ? `Chanucá: ${m[1]} vela${m[1] === "1" ? "" : "s"}` : (/8th Day/.test(r) ? "Chanucá: 8º dia" : "Chanucá"); }
    const base = DATA.FEAST[b].split(" — ")[0];
    const roman = /\b(I{1,3}|IV|V|VI|VII|VIII)\b/.exec(r); const chm = /CH''M/.test(r);
    return base + (roman ? ` (${roman[1]})` : "") + (chm ? " — dias intermediários" : "");
  }
  if (/^Erev /.test(r)) { const x = r.replace(/^Erev /, ""); const k = Object.keys(DATA.FEAST).find(k => x.startsWith(k)); return "Véspera de " + (k ? DATA.FEAST[k].split(" — ")[0] : x); }
  if (/^Rosh Chodesh/.test(r)) return "Rosh Chodesh (lua nova) " + (MPT[r.replace("Rosh Chodesh ","")] || r.replace("Rosh Chodesh ",""));
  if (/^Parashat /.test(r)) return "Parashá " + r.replace("Parashat ","");
  const MAP = {"Asara B'Tevet":"Jejum de 10 de Tevet","Ta'anit Esther":"Jejum de Ester","Tzom Gedaliah":"Jejum de Guedalias","Tzom Tammuz":"Jejum de 17 de Tamuz","Ta'anit Bechorot":"Jejum dos primogênitos","Shabbat Shekalim":"Shabat Shekalim","Shabbat Zachor":"Shabat Zachor","Shabbat Parah":"Shabat Pará","Shabbat HaChodesh":"Shabat HaChodesh","Shabbat HaGadol":"Shabat HaGadol","Shabbat Shuva":"Shabat Shuvá","Shabbat Chazon":"Shabat Chazon","Shabbat Nachamu":"Shabat Nachamu","Shabbat Shirah":"Shabat Shirá","Purim Katan":"Purim Katan","Leil Selichot":"Início das Selichot","Chag HaBanot":"Chag HaBanot","Yom Kippur Katan":"Yom Kipur Katan","Rosh Hashana LaBehemot":"Ano novo dos animais (dízimo)","Shushan Purim":"Shushan Purim","Pesach Sheni":"Pessach Sheni"};
  return MAP[r] || r;
}
function isFest(e){ const b = e.basename(); return !!DATA.FEAST[b] || /Rosh Chodesh|Ta'anit|Tzom|Asara/.test(e.render("en")); }

function monthEvents(start, end){
  const evs = HC.HebrewCalendar.calendar({start, end, sedrot: true, noModern: true, noSpecialShabbat: false});
  const by = {};
  for (const e of evs) { const g = e.getDate().greg(); const k = g.toDateString(); (by[k] = by[k] || []).push(e); }
  return by;
}

function draw(){
  const first = new Date(vy, vm, 1, 12), last = new Date(vy, vm + 1, 0, 12);
  const start = new Date(first); start.setDate(1 - first.getDay());
  const end = new Date(last); end.setDate(last.getDate() + (6 - last.getDay()));
  const by = monthEvents(start, end);
  const hs = new HC.HDate(first), he = new HC.HDate(last);
  $("#cgt").textContent = `${MESES[vm][0].toUpperCase() + MESES[vm].slice(1)} de ${vy}`;
  $("#cht").textContent = mname(hs) === mname(he) && hs.getFullYear() === he.getFullYear()
    ? `${mname(hs)} ${hs.getFullYear()} · ${hs.getMonth()}º mês bíblico`
    : `${mname(hs)} – ${mname(he)} ${he.getFullYear()} · ${hs.getMonth()}º e ${he.getMonth()}º meses bíblicos`;
  let h = WD.map(w => `<div class="wd">${w}</div>`).join("");
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const hd = new HC.HDate(d); const evs = by[d.toDateString()] || [];
    const fest = evs.some(isFest); const shab = d.getDay() === 6;
    const lab = evs.filter(e => !/^Parashat /.test(e.render("en"))).map(evName)[0] || (shab ? (evs.map(evName).find(x => x.startsWith("Parashá")) || "") : "");
    h += `<button class="dc${d.getMonth() !== vm ? " out" : ""}${d.toDateString() === today.toDateString() ? " today" : ""}${fest ? " fest" : shab ? " sh" : ""}" data-d="${d.getFullYear()}-${d.getMonth()}-${d.getDate()}" aria-label="${d.getDate()} de ${MESES[d.getMonth()]}, ${hd.getDate()} de ${mname(hd)}">
      <span class="g">${d.getDate()}</span><span class="dot">${esc(lab)}</span><span class="h">${gem(hd.getDate())}</span><span class="hn">${hd.getDate()} ${esc(mname(hd).slice(0,5))}</span></button>`;
  }
  $("#cgrid").innerHTML = h;
  $("#cprev").disabled = vy === MINY && vm === 0;
  $("#cnext").disabled = vy === MAXY && vm === 11;
  info(sel);
}

function info(d){
  const hd = new HC.HDate(d);
  const evs = HC.HebrewCalendar.calendar({start: d, end: d, sedrot: true, noModern: true});
  const names = evs.map(evName);
  $("#dinfo").innerHTML = `<div class="card" style="margin:0;background:var(--bg)">
    <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px">
      <div><div class="lbl">GREGORIANO</div><b>${esc(d.toLocaleDateString("pt-BR", {weekday:"long", day:"numeric", month:"long", year:"numeric"}))}</b></div>
      <div style="text-align:right"><div class="lbl">HEBRAICO / BÍBLICO</div><b class="he" style="font-size:20px">${esc(hd.render("he-x-NoNikud"))}</b><br><span>${hd.getDate()} de ${esc(mname(hd))} de ${hd.getFullYear()}</span><br><span class="mut">Dia ${hd.getDate()} do ${esc(bibMonth(hd))}</span></div>
    </div>
    ${names.length ? `<ul class="refs" style="margin-top:10px">${names.map(n => `<li>${esc(n)}</li>`).join("")}</ul>` : `<p class="mut" style="margin:10px 0 0">Nenhuma festa neste dia.</p>`}
    <p class="mut" style="margin:6px 0 0">O dia judaico começa ao pôr do sol da véspera.</p>
  </div>`;
}

$("#cgrid").addEventListener("click", e => { const b = e.target.closest("[data-d]"); if (!b) return; const [y, m, dd] = b.dataset.d.split("-").map(Number); if (y < MINY || y > MAXY) return; sel = new Date(y, m, dd, 12); if (m !== vm) { vm = m; vy = y; draw(); } else info(sel); openDay(sel); });
$("#cprev").onclick = () => { if (vy === MINY && vm === 0) return; vm--; if (vm < 0) { vm = 11; vy--; } draw(); };
$("#cnext").onclick = () => { if (vy === MAXY && vm === 11) return; vm++; if (vm > 11) { vm = 0; vy++; } draw(); };

// ---------- janela do dia ----------
const modal = document.createElement("div");
modal.id = "dmodal"; modal.hidden = true;
modal.innerHTML = `<div class="mbk" data-close></div><div class="mbox" role="dialog" aria-modal="true" aria-labelledby="mtitle"><button class="mx" data-close aria-label="Fechar">×</button><div id="mbody"></div></div>`;
document.body.appendChild(modal);
modal.addEventListener("click", e => {
  if (e.target.closest("[data-close]")) closeDay();
  if (e.target.closest("[data-open-en],[data-open-pt]")) closeDay();
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeDay(); });
function closeDay(){ modal.hidden = true; document.body.style.overflow = ""; }

function eventsFor(hd){
  if (!CD) return [];
  let m = hd.getMonth();
  const leap = HC.HDate.isLeapYear(hd.getFullYear());
  if (leap && m === 12) return []; // Adar I
  if (m === 13) m = 12;
  return CD.eventos.filter(ev => ev[0] === m && ev[1] === hd.getDate());
}
const refLink = r => /^[A-Z]/.test(r[0]) && !/^[ÁÉ]/.test(r[0]) && !["Mateus","Marcos","Lucas","João","Atos","Romanos","Gálatas","Efésios","Filipenses","Colossenses","Hebreus","Tiago","Judas","Apocalipse","Filemom","Tito"].includes(r[0]) && !/^\d /.test(r[0])
  ? `<a href="#" data-open-en="${esc(r[0])}" data-ch="${r[1]}" data-vs="${r[2]}">${esc(r[3])}</a>`
  : `<a href="#" data-open-pt="${esc(r[0])}" data-ch="${r[1]}" data-vs="${r[2]}">${esc(r[3])}</a>`;
const judLink = r => `<a href="#" data-open-en="${esc(r[0])}" data-lab="${esc(r[1])}" ${r[2] ? `data-vs="${r[2]}"` : ""}>${esc(r[3])}</a>`;

async function verseOf(v){
  const L = window.TVLIB; await L.catP; const C = L.getCat(); if (!C) return null;
  const b = C.books.find(x => (x.en === v[0] && x.col === "Tanakh") || (x.t === v[0] && x.col === "Brit Chadashá"));
  if (!b) return null; const d = await L.book(b.id);
  return {b, pt: d.p[v[1]-1][v[2]-1], en: d.e ? d.e[v[1]-1][v[2]-1] : null};
}

async function openDay(d){
  const hd = new HC.HDate(d);
  const n = Math.floor(d / 864e5);
  const evs = HC.HebrewCalendar.calendar({start: d, end: d, sedrot: true, noModern: true}).map(evName);
  const hist = eventsFor(hd);
  modal.hidden = false; document.body.style.overflow = "hidden";
  const body = $("#mbody");
  let html = `<div class="lbl">${esc(d.toLocaleDateString("pt-BR", {weekday:"long"}).toUpperCase())}</div>
    <h2 id="mtitle">${esc(d.toLocaleDateString("pt-BR", {day:"numeric", month:"long", year:"numeric"}))}</h2>
    <p style="margin:4px 0 0"><bdi class="he" lang="he" style="font-size:20px">${esc(hd.render("he-x-NoNikud"))}</bdi> · ${hd.getDate()} de ${esc(mname(hd))} de ${hd.getFullYear()} · dia ${hd.getDate()} do ${hd.getMonth()}º mês bíblico</p>
    ${evs.length ? `<p class="mut" style="margin:6px 0 0">${evs.map(esc).join(" · ")}</p>` : ""}`;
  html += `<div class="dsec"><div class="lbl">NESTE DIA NA HISTÓRIA BÍBLICA</div>${hist.length
    ? hist.map(ev => `<div class="hev"><p>${esc(ev[2])}</p><p class="mut">${ev[3].map(refLink).join(" · ")}${ev[4] ? " · " + ev[4].map(judLink).join(" · ") : ""}</p></div>`).join("")
    : `<p class="mut">Nenhum acontecimento bíblico tem data registrada para o dia ${hd.getDate()} de ${esc(mname(hd))}. Muitos fatos da Bíblia não trazem dia exato.</p>`}</div>`;
  body.innerHTML = html + `<div class="dsec"><p class="mut"><span class="spin"></span>Carregando o versículo…</p></div>`;
  const pools = CD || {versiculos: [], reflexoes: [""], motivacao: [""], dicas: [""]};
  let vhtml = "";
  if (pools.versiculos.length) {
    const v = pools.versiculos[n % pools.versiculos.length];
    const t = await verseOf(v);
    if (t) vhtml = `<div class="dsec"><div class="lbl">VERSÍCULO PARA HOJE</div><p class="qday" style="font-size:20px">“${esc(t.pt)}”</p>
      ${t.en ? `<p class="mut" lang="en" style="font-style:italic">“${esc(t.en)}”</p>` : ""}
      <p><a href="#" ${t.b.col === "Tanakh" ? `data-open-en="${esc(t.b.en)}"` : `data-open-pt="${esc(t.b.t)}"`} data-ch="${v[1]}" data-vs="${v[2]}">${esc(t.b.t)} ${v[1]}:${v[2]}</a></p></div>`;
  }
  body.innerHTML = html + vhtml +
    `<div class="dsec"><div class="lbl">REFLEXÃO</div><p>${esc(pools.reflexoes[n % pools.reflexoes.length])}</p></div>
     <div class="dsec"><div class="lbl">MOTIVAÇÃO</div><p><b>${esc(pools.motivacao[(n * 7) % pools.motivacao.length])}</b></p></div>
     <div class="dsec"><div class="lbl">DICA PARA O DIA A DIA</div><p>${esc(pools.dicas[(n * 3) % pools.dicas.length])}</p></div>
     <p class="mut" style="margin-top:12px">Versículo na Bíblia Livre (português) e na World English Bible (inglês). Reflexões, motivação e dicas escritas para o app.</p>`;
}
$("#ctoday").onclick = () => { vy = today.getFullYear(); vm = today.getMonth(); sel = new Date(today); draw(); };
draw();

// próximas festas
const end = new Date(today); end.setFullYear(end.getFullYear() + 1);
const evs = HC.HebrewCalendar.calendar({start: today, end, noMinorFast: true, noModern: true, noRoshChodesh: true, noSpecialShabbat: true});
const seen = new Set();
$("#evs").innerHTML = evs.filter(e => { const b = e.basename(); if (!DATA.FEAST[b] || seen.has(b) || /^Erev /.test(e.render("en"))) return false; seen.add(b); return true; })
  .map(e => { const g = e.getDate().greg(); return `<div class="ev"><div class="d">${esc(g.toLocaleDateString("pt-BR", {weekday:"short", day:"numeric", month:"short"}))}</div><div><div class="n">${esc(DATA.FEAST[e.basename()])}</div><div class="mut"><bdi lang="he">${esc(e.getDate().render("he-x-NoNikud"))}</bdi> · ${e.getDate().getDate()} de ${esc(mname(e.getDate()))} (${e.getDate().getMonth()}º mês)</div></div></div>`; }).join("");

// tabela dos meses
const MT = [[1,"Nissan","Aviv — Êxodo 12:2; 13:4","março–abril"],[2,"Iyar","Ziv — 1 Reis 6:1","abril–maio"],[3,"Sivan","Ester 8:9","maio–junho"],[4,"Tamuz","—","junho–julho"],[5,"Av","—","julho–agosto"],[6,"Elul","Neemias 6:15","agosto–setembro"],[7,"Tishrei","Etanim — 1 Reis 8:2","setembro–outubro"],[8,"Cheshvan","Bul — 1 Reis 6:38","outubro–novembro"],[9,"Kislev","Neemias 1:1; Zacarias 7:1","novembro–dezembro"],[10,"Tevet","Ester 2:16","dezembro–janeiro"],[11,"Shevat","Zacarias 1:7","janeiro–fevereiro"],[12,"Adar","Ester 3:7","fevereiro–março"],[13,"Adar II","só nos anos bissextos","março"]];
$("#mtab").innerHTML = `<tr><th>Mês</th><th>Nome</th><th>Na Bíblia</th><th>Aprox.</th></tr>` + MT.map(r => `<tr><td>${r[0]}º</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("");
$("#gl").innerHTML = DATA.GLOSS.map(([t,d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join("");
}
}
