{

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

// ---------- referências (abrem na Biblioteca, offline) ----------
const PTN = {"Genesis":"Gênesis","Exodus":"Êxodo","Leviticus":"Levítico","Numbers":"Números","Deuteronomy":"Deuteronômio","Joshua":"Josué","Judges":"Juízes","I Samuel":"1 Samuel","II Samuel":"2 Samuel","I Kings":"1 Reis","II Kings":"2 Reis","Isaiah":"Isaías","Jeremiah":"Jeremias","Ezekiel":"Ezequiel","Hosea":"Oseias","Joel":"Joel","Amos":"Amós","Obadiah":"Obadias","Jonah":"Jonas","Micah":"Miqueias","Nahum":"Naum","Habakkuk":"Habacuque","Zephaniah":"Sofonias","Haggai":"Ageu","Zechariah":"Zacarias","Malachi":"Malaquias"};
function refHTML(p){ // p = {k,b,e}
  const name = PTN[p.k] || p.k;
  const lab = `${name} ${p.b}${p.e ? "–" + p.e : ""}`;
  const [c, v] = p.b.split(":");
  return `<a href="#" data-open-en="${esc(p.k)}" data-ch="${esc(c)}" data-vs="${esc(v)}">${esc(lab)}</a>`;
}
function ntHTML(ref){
  const m = /^(.+?) (\d+):(\d+)/.exec(ref || "");
  return m ? `<a href="#" data-open-pt="${esc(m[1])}" data-ch="${m[2]}" data-vs="${m[3]}">${esc(ref)}</a><small>sugestão de leitura messiânica</small>` : esc(ref || "");
}
document.addEventListener("click", e => {
  const a = e.target.closest("[data-open-en],[data-open-pt]"); if (!a) return;
  e.preventDefault();
  window.TVLIB && window.TVLIB.openRef({en: a.dataset.openEn, pt: a.dataset.openPt, ch: a.dataset.ch, vs: a.dataset.vs, label: a.dataset.lab});
});
window.TVshow = v => show(v);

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

window.TVesc = esc;
}
