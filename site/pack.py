# Run from this folder: npm i esbuild && npx esbuild site/app.js --bundle --minify --format=iife --outfile=bundle.js && python3 pack.py
import base64,re,os
d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'site','')
b=lambda n:base64.b64encode(open(d+n,'rb').read()).decode()
s=open(d+'index.html',encoding='utf-8').read()
s=s.replace('src="mark.png"','src="data:image/png;base64,'+b('mark.png')+'"')
s=s.replace('type="image/png" href="mark.png"','type="image/png" href="data:image/png;base64,'+b('mark.png')+'"')
s=re.sub(r'url\(([\w-]+\.woff2)\)',lambda m:'url(data:font/woff2;base64,'+b(m[1])+')',s)
for p in('founder.jpg','degree.jpg'): s=s.replace(f'poster="{p}"','poster="data:image/jpeg;base64,'+b(p)+'"')
t='<script type="module" src="app.js"></script>';assert t in s
j=open(os.path.join(d,'..','bundle.js'),encoding='utf-8').read();assert '</script' not in j.lower()
v=''.join(f'<script type="text/plain" id="{i}">'+b(f)+'</script>' for i,f in(('fv64','founder.mp4'),('dv64','degree.mp4')))
open(os.path.join(d,'..','index.html'),'w',encoding='utf-8').write(s.replace(t,v+'<script>'+j+'</script>'))
