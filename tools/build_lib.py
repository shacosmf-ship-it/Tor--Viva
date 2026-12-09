# Converte os textos baixados para o formato do app (um JSON por livro + catálogo).
import json, glob, re, os, html, sys
OUT = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/torah-viva/www/lib"
os.makedirs(OUT, exist_ok=True)
for f in glob.glob(OUT + "/*.json"): os.remove(f)

TAG = re.compile(r"<[^>]+>")
def clean(s):
    s = s.replace("<br>", " ").replace("<br/>", " ")
    s = TAG.sub("", s)
    return re.sub(r"\s+", " ", html.unescape(s)).strip()

def sections(text, kind):
    """Devolve lista de (rótulo, [segmentos])."""
    out = []
    def walk(x, path):
        if isinstance(x, dict):
            for k, v in x.items():
                if k == "": walk(v, path)
                else: walk(v, path + [k])
            return
        if isinstance(x, list) and x and all(isinstance(y, str) for y in x):
            out.append((path, [clean(y) for y in x]))
            return
        if isinstance(x, list):
            for i, y in enumerate(x):
                if isinstance(y, str):
                    if y.strip(): out.append((path + [i], [clean(y)]))
                else: walk(y, path + [i])
    if isinstance(text, list) and all(isinstance(y, list) and all(isinstance(z, str) for z in y) for y in text):
        for i, segs in enumerate(text): out.append(([i], [clean(s) for s in segs]))
    else:
        walk(text, [])
    res = []
    for path, segs in out:
        if not any(segs): continue
        lab = []
        for j, p in enumerate(path):
            if isinstance(p, int):
                if kind == "bavli" and j == len(path) - 1 and len(path) == 1:
                    lab.append(f"{p//2+1}{'ab'[p%2]}")
                else: lab.append(str(p + 1))
            else: lab.append(str(p))
        res.append((" · ".join(lab) or "1", segs))
    return res

TANAKH_PT = {"Genesis":("Gênesis","Gen"),"Exodus":("Êxodo","Exod"),"Leviticus":("Levítico","Lev"),"Numbers":("Números","Num"),"Deuteronomy":("Deuteronômio","Deut"),
"Joshua":("Josué","Josh"),"Judges":("Juízes","Judg"),"I Samuel":("1 Samuel","1Sam"),"II Samuel":("2 Samuel","2Sam"),"I Kings":("1 Reis","1Kgs"),"II Kings":("2 Reis","2Kgs"),
"Isaiah":("Isaías","Isa"),"Jeremiah":("Jeremias","Jer"),"Ezekiel":("Ezequiel","Ezek"),"Hosea":("Oseias","Hos"),"Joel":("Joel","Joel"),"Amos":("Amós","Amos"),"Obadiah":("Obadias","Obad"),
"Jonah":("Jonas","Jonah"),"Micah":("Miqueias","Mic"),"Nahum":("Naum","Nah"),"Habakkuk":("Habacuque","Hab"),"Zephaniah":("Sofonias","Zeph"),"Haggai":("Ageu","Hag"),"Zechariah":("Zacarias","Zech"),"Malachi":("Malaquias","Mal"),
"Psalms":("Salmos","Ps"),"Proverbs":("Provérbios","Prov"),"Job":("Jó","Job"),"Song of Songs":("Cântico dos Cânticos","Song"),"Ruth":("Rute","Ruth"),"Lamentations":("Lamentações","Lam"),
"Ecclesiastes":("Eclesiastes","Eccl"),"Esther":("Ester","Esth"),"Daniel":("Daniel","Dan"),"Ezra":("Esdras","Ezra"),"Nehemiah":("Neemias","Neh"),"I Chronicles":("1 Crônicas","1Chr"),"II Chronicles":("2 Crônicas","2Chr")}
TANAKH_ORDER = list(TANAKH_PT)
NT_PT = {"Matt":"Mateus","Mark":"Marcos","Luke":"Lucas","John":"João","Acts":"Atos","Rom":"Romanos","1Cor":"1 Coríntios","2Cor":"2 Coríntios","Gal":"Gálatas","Eph":"Efésios","Phil":"Filipenses","Col":"Colossenses","1Thess":"1 Tessalonicenses","2Thess":"2 Tessalonicenses","1Tim":"1 Timóteo","2Tim":"2 Timóteo","Titus":"Tito","Phlm":"Filemom","Heb":"Hebreus","Jas":"Tiago","1Pet":"1 Pedro","2Pet":"2 Pedro","1John":"1 João","2John":"2 João","3John":"3 João","Jude":"Judas","Rev":"Apocalipse"}
RABBA_PT = {"Bereishit Rabbah":"Bereshit Rabá (Gênesis)","Shemot Rabbah":"Shemot Rabá (Êxodo)","Vayikra Rabbah":"Vayikrá Rabá (Levítico)","Bemidbar Rabbah":"Bamidbar Rabá (Números)","Devarim Rabbah":"Devarim Rabá (Deuteronômio)","Shir HaShirim Rabbah":"Shir HaShirim Rabá (Cântico)","Ruth Rabbah":"Rute Rabá","Eichah Rabbah":"Eichá Rabá (Lamentações)","Kohelet Rabbah":"Kohelet Rabá (Eclesiastes)","Esther Rabbah":"Ester Rabá"}
SHUL_PT = {"Shulchan Arukh, Yoreh De'ah":"Shulchan Aruch — Yorê Deá","Shulchan Arukh, Even HaEzer":"Shulchan Aruch — Even HaEzer","Shulchan Arukh, Choshen Mishpat":"Shulchan Aruch — Choshen Mishpat"}
RAMBAM_PT = {"Admission into the Sanctuary":"Entrada no Santuário","Agents and Partners":"Agentes e Sócios","Appraisals and Devoted Property":"Avaliações e Bens Consagrados","Blessings":"Bênçãos","Borrowing and Deposit":"Empréstimo e Depósito","Circumcision":"Circuncisão","Creditor and Debtor":"Credor e Devedor","Daily Offerings and Additional Offerings":"Ofertas Diárias e Adicionais","Damages to Property":"Danos à Propriedade","Defilement by Leprosy":"Impureza da Tsaraat","Defilement by a Corpse":"Impureza por Cadáver","Defilement of Foods":"Impureza dos Alimentos","Diverse Species":"Misturas de Espécies","Divorce":"Divórcio","Eruvin":"Eruvin","Fasts":"Jejuns","Festival Offering":"Oferta das Festas","First Fruits and other Gifts to Priests Outside the Sanctuary":"Primícias e Outras Dádivas aos Sacerdotes","Firstlings":"Primogênitos","Forbidden Foods":"Alimentos Proibidos","Forbidden Intercourse":"Relações Proibidas","Foreign Worship and Customs of the Nations":"Idolatria e Costumes das Nações","Foundations of the Torah":"Fundamentos da Torá","Fringes":"Tsitsit","Gifts to the Poor":"Dádivas aos Pobres","Heave Offerings":"Terumot","Hiring":"Contratação","Human Dispositions":"Disposições do Caráter","Immersion Pools":"Mikvaot","Inheritances":"Heranças","Kings and Wars":"Reis e Guerras","Leavened and Unleavened Bread":"Chamets e Matsá","Levirate Marriage and Release":"Levirato e Chalitsá","Marriage":"Casamento","Mourning":"Luto","Murderer and the Preservation of Life":"Homicida e Preservação da Vida","Nazariteship":"Nazirato","Neighbors":"Vizinhos","Oaths":"Juramentos","Offerings for Those with Incomplete Atonement":"Ofertas dos que Têm Expiação Incompleta","Offerings for Unintentional Transgressions":"Ofertas por Transgressões Involuntárias","One Who Injures a Person or Property":"Quem Fere uma Pessoa ou Bens","Other Sources of Defilement":"Outras Fontes de Impureza","Ownerless Property and Gifts":"Bens sem Dono e Doações","Paschal Offering":"Oferta de Pessach","Plaintiff and Defendant":"Autor e Réu","Prayer and the Priestly Blessing":"Oração e Bênção Sacerdotal","Reading the Shema":"Leitura do Shemá","Rebels":"Rebeldes","Red Heifer":"Novilha Vermelha","Repentance":"Teshuvá (Arrependimento)","Rest on a Holiday":"Descanso nas Festas","Rest on the Tenth of Tishrei":"Descanso no Dia 10 de Tishrei","Ritual Slaughter":"Abate Ritual","Robbery and Lost Property":"Roubo e Objetos Perdidos","Sabbath":"Shabat","Sabbatical Year and the Jubilee":"Ano Sabático e Jubileu","Sacrifices Rendered Unfit":"Sacrifícios Invalidados","Sacrificial Procedure":"Procedimento dos Sacrifícios","Sales":"Vendas","Sanctification of the New Month":"Santificação da Lua Nova","Scroll of Esther and Hanukkah":"Meguilat Ester e Chanucá","Second Tithes and Fourth Year's Fruit":"Segundo Dízimo e Fruto do Quarto Ano","Service on the Day of Atonement":"Serviço de Yom Kipur","Sheqel Dues":"Shekalim","Shofar, Sukkah and Lulav":"Shofar, Sucá e Lulav","Slaves":"Servos","Substitution":"Substituição (Temurá)","Tefillin, Mezuzah and the Torah Scroll":"Tefilin, Mezuzá e Rolo da Torá","Testimony":"Testemunho","The Chosen Temple":"O Templo Escolhido","The Order of Prayer":"A Ordem das Orações","The Sanhedrin and the Penalties within Their Jurisdiction":"O Sinédrio e suas Penas","Theft":"Furto","Those Who Defile Bed or Seat":"Os que Tornam Impuros Leito ou Assento","Tithes":"Dízimos","Torah Study":"Estudo da Torá","Trespass":"Uso Indevido do Sagrado (Meilá)","Vessels of the Sanctuary and Those Who Serve Therein":"Utensílios do Santuário e seus Servidores","Vessels":"Utensílios","Virgin Maiden":"Donzela","Vows":"Votos","Woman Suspected of Infidelity":"Mulher Suspeita de Infidelidade (Sotá)"}
SEDER_PT = {"Seder Zeraim":"Zeraim (Sementes)","Seder Moed":"Moed (Tempos)","Seder Nashim":"Nashim (Mulheres)","Seder Nezikin":"Nezikin (Danos)","Seder Kodashim":"Kodashim (Coisas Santas)","Seder Tahorot":"Tahorot (Purezas)"}
LIC = {"Tanach with Ta'amei Hamikra":"Domínio público","Wikisource Talmud Bavli":"CC BY-SA (Wikisource)","Mishnah, ed. Romm, Vilna 1913":"Domínio público","Wikisource Mishna":"CC BY-SA (Wikisource)","Torat Emet 363":"Domínio público","Wikisource Mishneh Torah":"CC BY-SA (Wikisource)","Torat Emet 357":"Domínio público","Torat Emet Freeware Shulchan Aruch":"Domínio público","Wikisource Shulchan Aruch":"CC BY-SA (Wikisource)","Daat Siddur Ashkenaz":"Domínio público"}

bl = json.load(open("/home/claude/bl.json"))
BL = {b["book"]: [[v["text"] for v in c["verses"]] for c in b["chapters"]] for b in bl["books"]}
WEB = {b["book"]: [[v["text"] for v in c["verses"]] for c in b["chapters"]] for b in json.load(open("/home/claude/en/web.json"))["books"]}
EN_DIR = "/home/claude/en/raw"
EN_OK = {"Open Mishnah","Sefaria Community Translation","Mishnah Yomit by Dr. Joshua Kulp","Mishna Yomit","Mishnah Yomit, Joshua Kulp","Eighteen Treatises from the Mishna","Eighteen Treatises from the Mishnah","Wikisource Mishna","The Mishna with Obadiah Bartenura by Rabbi Shraga Silverstein","Rodkinson"}
def english(g, base, labels):
    if g != "mishna": return None, None
    f = os.path.join(EN_DIR, base)
    if not os.path.exists(f): return None, None
    d = json.load(open(f)); vs = [v[0].strip() for v in d.get("versions", [])]
    if not all(any(v.startswith(o) for o in EN_OK) for v in vs): return None, None
    m = dict(sections(d["text"], g))
    return [m.get(l, []) for l in labels], "; ".join(sorted(set(vs)))
TRAD_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "trad")
def trad(t):
    f = os.path.join(TRAD_DIR, t + ".json")
    return json.load(open(f)) if os.path.exists(f) else None

EXCLUDE = ("yerushalmi__", "mistica__Zohar", "mistica__Tanya", "mistica__Sefer Yetzirah")
catalog = []; total_pt = 0; total_he = 0
def write(entry, data):
    fn = OUT + "/" + entry["id"] + ".json"
    json.dump(data, open(fn, "w"), ensure_ascii=False, separators=(",", ":"))
    entry["kb"] = round(os.path.getsize(fn) / 1024)
    catalog.append(entry)

idn = 0
def nid():
    global idn; idn += 1; return f"b{idn:03d}"

for f in sorted(glob.glob("/home/claude/lib/raw/*.json")):
    base = os.path.basename(f)
    if base.startswith(EXCLUDE): continue
    g = base.split("__")[0]
    d = json.load(open(f))
    t = d["title"]; cats = d.get("categories", [])
    secs = sections(d["text"], g)
    vers = [v[0].strip() for v in d.get("versions", [])]
    lic = sorted(set(LIC.get(v, "Domínio público" if v.startswith("Daat ") else "?") for v in vers))
    src = "; ".join(sorted(set(vers)))
    e = {"id": nid(), "en": t, "he": d.get("heTitle", ""), "src": src, "lic": ", ".join(lic)}
    pt = None
    if g == "tanakh":
        name, osis = TANAKH_PT[t]
        e.update(col="Tanakh", sub={"Torah":"Torá","Prophets":"Neviim (Profetas)","Writings":"Ketuvim (Escritos)"}[cats[1]], t=name, ord=TANAKH_ORDER.index(t))
        pt = BL[osis]
        e["ptsrc"] = "Bíblia Livre (BLIVRE) — CC BY 4.0 BR"
    elif g == "mishna":
        nm = t.replace("Mishnah ", "")
        e.update(col="Mishná", sub=SEDER_PT.get(cats[1], cats[1]), t=nm)
        if t == "Pirkei Avot": e["t"] = "Pirkei Avot (Ética dos Pais)"
    elif g == "bavli":
        e.update(col="Talmud Bavli", sub=SEDER_PT.get(cats[2], cats[2]), t=t)
    elif g == "rabba":
        e.update(col="Midrash Rabá", sub="", t=RABBA_PT.get(t, t))
    elif g == "rambam":
        k = t.replace("Mishneh Torah, ", "")
        e.update(col="Mishné Torá (Rambam)", sub=cats[2].replace("Sefer ", "Sêfer ") if len(cats) > 2 else "", t=RAMBAM_PT.get(k, k))
    elif g == "shulchan":
        e.update(col="Shulchan Aruch", sub="", t=SHUL_PT.get(t, t))
    elif g == "mistica":
        e.update(col="Sidur", sub="", t="Sidur Ashkenaz")
    tr = trad(t) if g != "tanakh" else None
    if tr: pt = tr["chapters"]; e["ptsrc"] = tr["credit"]
    labels = [s[0] for s in secs]; he = [s[1] for s in secs]
    data = {"id": e["id"], "t": e["t"], "he": e["he"], "lab": labels, "h": he}
    if g == "tanakh":
        data["e"] = WEB[TANAKH_PT[t][1]]; e["en_ok"] = True; e["ensrc"] = "World English Bible (domínio público)"
    else:
        en, ensrc = english(g, base, labels)
        if en and any(en): data["e"] = en; e["en_ok"] = True; e["ensrc"] = ensrc + " (Sefaria; licenças livres)"
    if pt:
        if g == "tanakh":
            # alinha por capítulo; o rótulo do hebraico é o número do capítulo
            data["p"] = pt; data["pfull"] = 1
        else:
            data["p"] = [pt.get(l, []) if isinstance(pt, dict) else [] for l in labels]
        e["pt"] = True; total_pt += 1
    else:
        e["pt"] = False; total_he += 1
    write(e, data)

# Brit Chadashá (só português)
for osis, name in NT_PT.items():
    ch = BL[osis]
    e = {"id": nid(), "col": "Brit Chadashá", "sub": "", "t": name, "en": osis, "he": "", "pt": True, "ptonly": True,
         "src": "Bíblia Livre (BLIVRE)", "lic": "CC BY 4.0 BR", "ptsrc": "Bíblia Livre (BLIVRE) — CC BY 4.0 BR"}
    e["en_ok"] = True; e["ensrc"] = "World English Bible (domínio público)"
    write(e, {"id": e["id"], "t": name, "he": "", "lab": [str(i + 1) for i in range(len(ch))], "h": None, "p": ch, "e": WEB[osis]})
    total_pt += 1

COLS = ["Tanakh", "Brit Chadashá", "Mishná", "Talmud Bavli", "Midrash Rabá", "Mishné Torá (Rambam)", "Shulchan Aruch", "Sidur"]
catalog.sort(key=lambda e: (COLS.index(e["col"]), e.get("ord", 0) if e["col"] == "Tanakh" else 0, e["id"] if e["col"] == "Brit Chadashá" else e["t"]))
json.dump({"cols": COLS, "books": catalog}, open(OUT + "/catalog.json", "w"), ensure_ascii=False, separators=(",", ":"))
tot = sum(os.path.getsize(f) for f in glob.glob(OUT + "/*.json"))
print("livros:", len(catalog), "com português:", total_pt, "só original:", total_he, "MB:", round(tot / 1e6, 1))
import collections; print(collections.Counter(e["col"] for e in catalog))
