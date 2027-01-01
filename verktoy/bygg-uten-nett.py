"""Bygger alt som lages av index.html:

  uten-nett/UrticaOpenSashiko-uten-nett.html  – én fil som virker uten nett
  uten-nett/UrticaOpenSashiko-uten-nett.zip   – samme fil, pakket for nedlasting
  p5js/                                                – p5.js-prosjektet, også uten nett

Bruk: python3 verktoy/bygg-uten-nett.py      (kjør på nytt hver gang index.html er endret)
"""
import os,re,shutil,zipfile
V=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(V)
les=lambda *p:open(os.path.join(*p),encoding='utf-8').read()
def skriv(t,*p):
    os.makedirs(os.path.dirname(os.path.join(*p)),exist_ok=True)
    open(os.path.join(*p),'w',encoding='utf-8',newline='\n').write(t)
def bytt(h,a,b):
    assert h.count(a)==1,f'fant {h.count(a)} av: {a[:80]}'
    return h.replace(a,b)

h=les(R,'index.html'); font=les(V,'skrift','zen-kaku-gothic-new.css').strip(); p5=les(V,'p5','p5.min.js')
assert '</script' not in p5
P5='<script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.4/p5.min.js"></script>'
# skriften bygges inn i stedet for å hentes fra Google Fonts
h=re.sub(r'<link rel="preconnect"[^>]*>\n','',h)
# ikonfilene ligger bare på nettsiden; faneikonet er innebygd og blir med
h=re.sub(r'<link rel="(?:apple-touch-icon|manifest)"[^>]*>\n','',h)
m=re.findall(r'<link href="https://fonts\.googleapis\.com[^>]*>\n',h); assert len(m)==1
h=bytt(h,m[0],'<style>\n'+font+'\n</style>\n')
h=bytt(h,'<html lang="no">','<html lang="no" data-uten-nett>')

en=bytt(h,P5,'<script>'+p5+'</script>')
assert not re.search(r'(?:src|href)="https?://[^"]*\.(?:js|css)|fonts\.g(?:oogleapis|static)|cdnjs',en),'noe hentes fortsatt fra nettet'
N='UrticaOpenSashiko-uten-nett'
skriv(en,R,'uten-nett',N+'.html')
with zipfile.ZipFile(os.path.join(R,'uten-nett',N+'.zip'),'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
    # fast tidsstempel, så zip-filen bare endres når innholdet gjør det
    z.writestr(zipfile.ZipInfo(N+'.html',(2026,1,1,0,0,0)),en.encode(),zipfile.ZIP_DEFLATED,9)

css='\n'.join(re.findall(r'<style>\n?(.*?)</style>\n?',h,re.S))
ih=re.sub(r'<style>\n?.*?</style>\n?','',h,flags=re.S)
ih=bytt(ih,'</head>','<link rel="stylesheet" href="style.css">\n</head>')
ih=bytt(ih,P5,'<script src="p5.min.js"></script>')
i=ih.rindex('<script>'); j=ih.rindex('</script>')
sk='// UrticaOpenSashiko – Urtica design\n// p5.js-prosjekt: index.html + sketch.js + style.css\n'+ih[i+8:j].lstrip('\n')
for n,t in (('index.html',ih[:i]+'<script src="sketch.js">'+ih[j:]),('style.css',css),('sketch.js',sk)): skriv(t,R,'p5js',n)
shutil.copyfile(os.path.join(V,'p5','p5.min.js'),os.path.join(R,'p5js','p5.min.js'))
print('ferdig:',N,len(en)//1024,'kB')
