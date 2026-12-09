import json, urllib.request, urllib.parse, os, sys, concurrent.futures as cf
R="https://raw.githubusercontent.com/edamboritz/Sefaria-Export/master/json/"
books=json.load(open('/home/claude/books.json'))['books']
heb={}
for x in books:
    if x['language']=='Hebrew': heb.setdefault(x['title'],x['categories'])
def want(t,c):
    c0=c[0]
    if c0=='Tanakh' and len(c)==2 and c[1] in('Torah','Prophets','Writings'): return 'tanakh'
    if c0=='Mishnah' and len(c)==2 and c[1].startswith('Seder'): return 'mishna'
    if c[:2]==['Talmud','Bavli'] and len(c)==3 and c[2].startswith('Seder'): return 'bavli'
    if c[:2]==['Talmud','Yerushalmi'] and len(c)==3 and c[2].startswith('Seder'): return 'yerushalmi'
    if c[:3]==['Midrash','Aggadic Midrash','Midrash Rabbah'] and len(c)==3: return 'rabba'
    if c[:2]==['Halakhah','Mishneh Torah'] and len(c)==3 and c[2].startswith('Sefer'): return 'rambam'
    if c[:2]==['Halakhah','Shulchan Arukh'] and len(c)==2: return 'shulchan'
    if t in('Zohar','Sefer Yetzirah','Tanya','Siddur Ashkenaz'): return 'mistica'
    return None
jobs=[(t,c,want(t,c)) for t,c in heb.items() if want(t,c)]
print(len(jobs))
def fetch(j):
    t,c,g=j
    path=R+"/".join(urllib.parse.quote(p) for p in c+[t,'Hebrew','merged.json'])
    out=f"raw/{g}__{t.replace('/','_')}.json"
    if os.path.exists(out): return (t,g,'ok-cached',os.path.getsize(out))
    try:
        b=urllib.request.urlopen(path,timeout=120).read(); open(out,'wb').write(b); return (t,g,'ok',len(b))
    except Exception as e: return (t,g,'ERR '+str(e)[:30],0)
res=list(cf.ThreadPoolExecutor(8).map(fetch,jobs))
import collections
ok=collections.Counter(g for t,g,s,n in res if s.startswith('ok')); bad=collections.defaultdict(list)
for t,g,s,n in res:
    if not s.startswith('ok'): bad[g].append(t)
print("OK",dict(ok)); print("MB",sum(n for *_,n in res)/1e6)
for g,l in bad.items(): print("FALTA",g,len(l),l[:12])
