{
// Endereço do servidor de IA (Cloudflare Worker). Pode ficar vazio e ser colado no app, na aba Festas.
const DEFAULT_AI_URL = "";

const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const store = {get(k){try{return localStorage.getItem(k)}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

// ---------- abas ----------
function show(v){
  document.querySelectorAll(".view").forEach(x => x.classList.toggle("on", x.id === "v-" + v));
  document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.v === v));
  $("#hero").style.display = v === "parasha" ? "" : "none";
  window.scrollTo(0, 0);
}
$("#tabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(b.dataset.v); });

// ---------- livros ----------
const BYSEF = {}, ALLB = [];
DATA.BOOKS.forEach(([g, list]) => list.forEach(b => { ALLB.push({g, pt:b[0], ab:b[1], sef:b[2], he:b[3], ch:b[4]}); if (b[2]) BYSEF[b[2]] = ALLB[ALLB.length-1]; }));
const ptLink = (ab, ch) => `https://www.bibliaonline.com.br/acf/${ab}/${ch}`;
const sefLink = (sef, b, e) => `https://www.sefaria.org/${sef.replace(/ /g,"_")}.${b.replace(":",".")}${e ? "-" + e.replace(":",".") : ""}?lang=bi`;
function refHTML(p){ // p = {k,b,e}
  const bk = BYSEF[p.k]; const name = bk ? bk.pt : p.k;
  const lab = `${name} ${p.b}${p.e ? "–" + p.e : ""}`;
  if (!bk) return esc(lab);
  return `<a href="${ptLink(bk.ab, p.b.split(":")[0])}">${esc(lab)}</a><small><a href="${sefLink(bk.sef, p.b, p.e)}">hebraico na Sefaria</a></small>`;
}
function ntHTML(ref){
  const m = /^(.+?) (\d+):/.exec(ref || ""); const bk = m && ALLB.find(x => x.pt === m[1]);
  return bk ? `<a href="${ptLink(bk.ab, m[2])}">${esc(ref)}</a><small>sugestão de leitura messiânica</small>` : esc(ref || "");
}

// ---------- datas ----------
const today = new Date(); today.setHours(12,0,0,0);
const HCok = typeof HC !== "undefined";
const fmt = d => d.toLocaleDateString("pt-BR", {weekday:"short", day:"numeric", month:"short"});
const heName = n => { try { return HC.Locale.gettext(n, "he-x-NoNikud"); } catch(e) { return n; } };

if (HCok) {
  const hd = new HC.HDate(today);
  $("#hdate").innerHTML = `<span class="he" style="font-size:17px">${esc(hd.render("he-x-NoNikud"))}</span><br>${esc(hd.getDate() + " de " + hd.getMonthName() + ", " + hd.getFullYear())}`;
  // festa de hoje
  const evToday = HC.HebrewCalendar.calendar({start:today, end:today, noMinorFast:true, noModern:true, noRoshChodesh:true, noSpecialShabbat:true});
  const f = evToday.map(e => e.basename()).find(b => DATA.FEAST[b]);
  if (f) {
    let extra = "";
    if (f === "Chanukah") {
      const t = evToday.map(e => e.render("en")).join(" ");
      const m = /(\d+) Candle/.exec(t);
      extra = m ? ` — acenda ${m[1]} velas ao anoitecer` : (/8th Day/.test(t) ? " — 8º dia" : "");
    }
    $("#feast").hidden = false; $("#feast").textContent = "Hoje: " + DATA.FEAST[f] + extra;
  }
}

// ---------- parashá ----------
const ptReason = s => String(s).replace("Chanukah","Chanucá").replace(/Day (\d+)/,"dia $1").replace("(on Shabbat)","no Shabat").replace("Shabbat","Shabat").replace("Rosh Chodesh","Rosh Chodesh (lua nova)").replace("Erev","véspera de");
function renderParsha(ley, when){
  const names = ley.parsha || [];
  const isP = names.length > 0;
  const he = isP ? names.map(heName).join("־") : heName(ley.name.en);
  $("#svgHe").textContent = he;
  $("#svgHe").setAttribute("font-size", he.length > 9 ? 50 : 78);
  $("#pName").textContent = isP ? names.join("-") : ley.name.en;
  $("#pMeta").textContent = (isP ? names.map(n => (DATA.PAR[n]||[""])[0]).join(" · ") + " — " : "") + when;
  $("#pTitle").textContent = isP ? "Parashá " + names.join("-") : "Leitura especial: " + ley.name.en;
  $("#pSum").textContent = isP ? names.map(n => (DATA.PAR[n]||["",""])[1]).join(" ") : "Neste Shabat a leitura é a da festa.";
  const parts = ley.summaryParts || [];
  const haft = [].concat(ley.haft || []);
  const rows = [
    ["TORÁ", parts.map(refHTML).join("<br>")],
    ["HAFTARÁ", haft.map(refHTML).join("<br>") + (ley.reason && ley.reason.haftara ? `<small>${esc("leitura especial: " + ptReason(ley.reason.haftara))}</small>` : "")],
  ];
  if (isP) rows.push(["BRIT CHADASHÁ", names.map(n => ntHTML((DATA.PAR[n]||[])[2])).join("<br>")]);
  $("#pReads").innerHTML = rows.filter(r => r[1]).map(r => `<div class="rd"><b>${r[0]}</b><div>${r[1]}</div></div>`).join("");
  const fk = ley.fullkriyah || {};
  $("#pAli").innerHTML = ["1","2","3","4","5","6","7","M"].filter(k => fk[k]).map(k => `<li>${k === "M" ? "Maftir: " : ""}${refHTML(fk[k])}</li>`).join("");
}

if (HCok) {
  const sat = new Date(today); sat.setDate(sat.getDate() + ((6 - sat.getDay() + 7) % 7));
  const ley = HC.getLeyningOnDate(new HC.HDate(sat), false);
  renderParsha(ley, "Shabat, " + sat.toLocaleDateString("pt-BR", {day:"numeric", month:"long"}));
  // lista completa
  const groups = [["Bereshit — Gênesis",0,12],["Shemot — Êxodo",12,23],["Vayikra — Levítico",23,33],["Bamidbar — Números",33,43],["Devarim — Deuteronômio",43,54]];
  $("#plist").innerHTML = groups.map(([t,a,b]) => `<div class="book"><h3>${t}</h3><div class="chips">${HC.parshiot.slice(a,b).map(p => `<button class="chip" data-p="${esc(p)}">${esc(p)}</button>`).join("")}</div></div>`).join("");
  $("#plist").addEventListener("click", e => {
    const b = e.target.closest("[data-p]"); if (!b) return;
    document.querySelectorAll("#plist .chip").forEach(c => c.classList.toggle("on", c === b));
    renderParsha(HC.getLeyningForParsha(b.dataset.p), "porção nº " + (HC.parshiot.indexOf(b.dataset.p) + 1) + " de 54");
    $("#v-parasha .card").scrollIntoView({behavior:"smooth"});
  });
} else {
  $("#pName").textContent = "Calendário indisponível";
}

// ---------- bíblia ----------
function renderBooks(q){
  const nq = norm(q || "");
  $("#bgroups").innerHTML = DATA.BOOKS.map(([g]) => {
    const list = ALLB.filter(b => b.g === g && (!nq || norm(b.pt + " " + b.he + " " + b.sef).includes(nq)));
    if (!list.length) return "";
    return `<div class="card"><h3>${esc(g)}</h3><div class="chips" style="margin-top:10px">${list.map(b => `<button class="chip bk" data-b="${esc(b.pt)}">${esc(b.pt)}${b.he ? ` <span class="he">${esc(b.he)}</span>` : ""}</button>`).join("")}</div></div>`;
  }).join("") || `<div class="card mut">Nenhum livro encontrado.</div>`;
}
renderBooks("");
$("#bq").addEventListener("input", e => renderBooks(e.target.value));
$("#bgroups").addEventListener("click", e => {
  const b = e.target.closest("[data-b]"); if (!b) return;
  const bk = ALLB.find(x => x.pt === b.dataset.b);
  $("#bsel").hidden = false;
  $("#bselT").textContent = bk.pt; $("#bselH").textContent = bk.he ? "Em hebraico: " + bk.he : "";
  $("#bselS").hidden = !bk.sef; if (bk.sef) $("#bselS").href = sefLink(bk.sef, "1", "");
  $("#bselS").parentElement.hidden = !bk.sef;
  $("#bchap").innerHTML = Array.from({length: bk.ch}, (_, i) => `<a href="${ptLink(bk.ab, i+1)}">${i+1}</a>`).join("");
  $("#bsel").scrollIntoView({behavior:"smooth"});
});

// ---------- sabedoria ----------
const dayIdx = Math.floor(today / 864e5) % DATA.Q.length;
let qi = dayIdx;
function showQ(){ $("#qd").textContent = "“" + DATA.Q[qi][0] + "”"; $("#qds").textContent = DATA.Q[qi][1]; }
showQ();
$("#qnext").addEventListener("click", () => { qi = (qi + 1) % DATA.Q.length; showQ(); });
$("#qcopy").addEventListener("click", () => {
  const t = `“${DATA.Q[qi][0]}” — ${DATA.Q[qi][1]}`;
  navigator.clipboard.writeText(t).then(() => $("#qcopy").textContent = "Copiado", () => $("#qcopy").textContent = "Não deu para copiar");
});
let qf = "Todas";
function renderQ(){
  $("#qf").innerHTML = ["Todas","Avot","Talmud"].map(f => `<button class="chip${f===qf?" on":""}" data-f="${f}">${f === "Avot" ? "Pirkei Avot" : f}</button>`).join("");
  $("#ql").innerHTML = DATA.Q.filter(q => qf === "Todas" || q[2] === qf).map(q => `<div class="q"><p>“${esc(q[0])}”</p><div class="mut">${esc(q[1])}</div></div>`).join("");
}
renderQ();
$("#qf").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (b) { qf = b.dataset.f; renderQ(); } });

// ---------- festas ----------
if (HCok) {
  const end = new Date(today); end.setFullYear(end.getFullYear() + 1);
  const evs = HC.HebrewCalendar.calendar({start:today, end, noMinorFast:true, noModern:true, noRoshChodesh:true, noSpecialShabbat:true});
  const seen = new Set();
  const list = evs.filter(e => { const b = e.basename(); if (!DATA.FEAST[b] || seen.has(b)) return false; seen.add(b); return true; });
  $("#evs").innerHTML = list.map(e => `<div class="ev"><div class="d">${esc(fmt(e.getDate().greg()))}</div><div><div class="n">${esc(DATA.FEAST[e.basename()])}</div><div class="mut">${esc(e.getDate().render("he-x-NoNikud"))}</div></div></div>`).join("");
}
$("#gl").innerHTML = DATA.GLOSS.map(([t,d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join("");

// ---------- configuração da IA ----------
$("#cfgUrl").value = store.get("aiUrl") || DEFAULT_AI_URL;
$("#cfgSave").addEventListener("click", () => {
  const v = $("#cfgUrl").value.trim();
  if (v && !/^https:\/\//.test(v)) { $("#cfgMsg").textContent = "O endereço precisa começar com https://"; return; }
  store.set("aiUrl", v); $("#cfgMsg").textContent = v ? "Salvo." : "Removido; usando o dicionário offline.";
});

// ---------- sonhos ----------
$("#dsages").innerHTML = DATA.SAGES.map(([t,s]) => `<div class="sym"><p style="margin:0">“${esc(t)}”</p><div class="src">${esc(s)}</div></div>`).join("");
$("#dex").addEventListener("click", () => { $("#dq").value = "No meu sonho apareceu um gato e um esgoto"; });

function findSymbols(text){
  const words = new Set(norm(text).split(/[^a-z0-9]+/).filter(Boolean));
  return DATA.SYM.filter(s => s[0].some(k => words.has(k)));
}
function symHTML(s){
  return `<div class="sym"><h4>${esc(s[1])}</h4><div class="src">${esc(s[2])} · sefirá ${esc(s[3])} (${esc(DATA.SEF[s[3]] || "")})</div><p>${esc(s[4])}</p></div>`;
}
function localReading(text, found){
  if (!found.length) return `<h3>Nenhum símbolo do dicionário encontrado</h3><p>Tente descrever com outras palavras os elementos principais do sonho: animais, lugares, cores, pessoas, água, luz. Lembre o ensino de Berakhot 55b: a pessoa vê em sonho os pensamentos do seu coração. Ore e pergunte o que esse sonho revela sobre o que você está vivendo.</p>`;
  const sefs = [...new Set(found.map(s => s[3]))];
  let link = "";
  if (found.length > 1) link = `<h3>Relacionando os símbolos</h3><p>O sonho junta ${found.map(s => s[1].toLowerCase()).join(" e ")}. Na leitura cabalística isso toca ${sefs.map(x => x + " (" + DATA.SEF[x] + ")").join(", ")}. Quando um elemento de luz ou de vida aparece ao lado de algo impuro ou escuro, a tradição costuma ler como um chamado ao tikun: há algo bom em você ou na sua situação que precisa ser separado do que o prende. Pergunte-se o que no sonho causava medo e o que trazia paz.</p>`;
  return `<h3>Símbolos encontrados</h3>${found.map(symHTML).join("")}${link}`;
}

const PROMPT = (dream, hints) => `Você é um estudioso da tradição judaica e da fé judaico-messiânica (que crê em Yeshua como Messias), escrevendo em português do Brasil para o app "Torá Viva". Faça uma leitura reflexiva do sonho abaixo, usando:
- O tratado dos sonhos do Talmud (Berakhot 55a–57b) quando houver ensino real sobre o símbolo;
- Textos do Tanakh e da Brit Chadashá;
- Ideias da cabalá (sefirot, tikun, kelipot, centelhas) como reflexão simbólica.
Regras: cite apenas fontes de que tenha certeza (livro, capítulo e versículo, ou folha do Talmud); se não existir ensino clássico sobre um símbolo, diga isso. Não preveja o futuro nem afirme o que vai acontecer; ofereça reflexões e perguntas. Tom acolhedor e respeitoso. Se o sonho indicar sofrimento intenso, sugira com carinho conversar com alguém de confiança.
Símbolos que o dicionário do app já encontrou (use se fizer sentido): ${hints || "nenhum"}.
Responda SOMENTE com JSON válido neste formato:
{"resumo":"1 frase","simbolos":[{"nome":"","fontes":"","significado":"2 a 4 frases"}],"correlacao":"3 a 5 frases ligando os símbolos numa leitura única","sefirot":"1 a 2 frases","versiculo":{"texto":"","ref":""},"perguntas":["","",""],"oracao":"1 a 2 frases"}
Sonho: """${dream}"""`;

let samplerP = null;
try { if (window.claude && window.claude.use) samplerP = window.claude.use("sample"); } catch(e) {}

function parseJSON(t){ if (typeof t !== "string") return t; const m = t.match(/\{[\s\S]*\}/); return JSON.parse(m ? m[0] : t); }

async function askAI(dream, hints){
  const url = store.get("aiUrl") || DEFAULT_AI_URL;
  if (url) {
    const r = await fetch(url, {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({dream, hints})});
    if (!r.ok) throw new Error("servidor respondeu " + r.status);
    const j = await r.json(); return parseJSON(j.text || j);
  }
  if (samplerP) {
    const sample = await samplerP;
    if (sample) { const r = await sample(PROMPT(dream, hints), {modelTier:"default"}); return parseJSON(r.text); }
  }
  return null;
}

function aiHTML(a){
  const s = (a.simbolos || []).map(x => `<div class="sym"><h4>${esc(x.nome)}</h4>${x.fontes ? `<div class="src">${esc(x.fontes)}</div>` : ""}<p>${esc(x.significado)}</p></div>`).join("");
  const v = a.versiculo && a.versiculo.texto ? `<div class="card" style="margin:12px 0;background:var(--bg)"><p class="qday" style="font-size:19px">“${esc(a.versiculo.texto)}”</p><div class="src">${esc(a.versiculo.ref)}</div></div>` : "";
  const q = (a.perguntas || []).filter(Boolean).map(x => `<li>${esc(x)}</li>`).join("");
  return `<div class="aiout"><h3>Leitura do sonho</h3><p><b>${esc(a.resumo)}</b></p>${s}<h3>Relacionando tudo</h3><p>${esc(a.correlacao)}</p>${a.sefirot ? `<p class="mut">${esc(a.sefirot)}</p>` : ""}${v}${q ? `<h3>Para refletir</h3><ul>${q}</ul>` : ""}${a.oracao ? `<p><i>${esc(a.oracao)}</i></p>` : ""}</div>`;
}

const WARN = `<p class="warn">Leitura reflexiva baseada na tradição, não uma profecia. Como ensina a Escritura, examine tudo à luz da Palavra (1 Tessalonicenses 5:21).</p>`;

$("#dgo").addEventListener("click", async () => {
  const text = $("#dq").value.trim();
  const out = $("#dres");
  if (text.length < 5) { out.hidden = false; out.innerHTML = `<p>Escreva um pouco mais sobre o sonho.</p>`; return; }
  const found = findSymbols(text);
  const hints = found.map(s => `${s[1]} (${s[2]})`).join("; ");
  out.hidden = false;
  out.innerHTML = `<p><span class="spin"></span>Analisando o sonho…</p>`;
  $("#dgo").disabled = true;
  let html = "";
  try {
    const a = await askAI(text.slice(0, 2000), hints);
    html = a ? aiHTML(a) : localReading(text, found) + `<p class="mut">Modo offline: configure o servidor de IA na aba Festas para leituras completas.</p>`;
  } catch (e) {
    html = `<p class="mut">A IA não respondeu agora (${esc(e.message || "erro")}). Leitura pelo dicionário:</p>` + localReading(text, found);
  }
  out.innerHTML = html + WARN;
  $("#dgo").disabled = false;
  out.scrollIntoView({behavior:"smooth"});
});
}
