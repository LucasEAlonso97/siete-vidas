# Arma dist/: portada, juegos con enlace a la portada y vistas previas.
import os,re,shutil,glob,sys
from playwright.sync_api import sync_playwright as P
R='/home/claude/siesta';D=R+'/dist';shutil.rmtree(D,ignore_errors=True);os.makedirs(D+'/img')
J={'siesta':R+'/index.html','truco':R+'/truco/index.html','mesada':R+'/mesada/index.html','atun':R+'/atun/index.html','desayuno':R+'/desayuno/index.html','salto':R+'/salto/index.html','puntito':R+'/puntito/index.html'}
# El puntito rojo ocupa el lugar de la mudanza: comparte su contador, sus récords y su gato del álbum.
CUENTA={'puntito':'mudanza'}
CAB='''<link rel="icon" href="/icono.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/img/icono-180.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="Siete vidas">'''
W='https://siete-vidas-tan.vercel.app'
def og(t,d,u):return f'<meta property="og:type" content="website"><meta property="og:site_name" content="Siete vidas"><meta property="og:locale" content="es_AR"><meta property="og:title" content="{t}"><meta property="og:description" content="{d}"><meta property="og:url" content="{W}{u}"><meta property="og:image" content="{W}/img/compartir.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Los siete gatos de Siete vidas"><meta name="twitter:card" content="summary_large_image">'
def fuentes(s):return re.sub(r'<link rel="stylesheet" href="https://fonts.googleapis.com[^"]*">','<link rel="stylesheet" href="/fuentes.css">',s)
TEMA='<script>{let t="";try{t=JSON.parse(localStorage.getItem("siete-vidas-tema"))||""}catch{}const R=document.documentElement;if(t)R.dataset.theme=t;if(t?t==="dark":matchMedia("(prefers-color-scheme:dark)").matches)R.classList.add("osc")}</script>'
LETRA={'siesta':'grandstander-800','truco':None,'mesada':'titan-one-400','atun':'bowlby-one-400','desayuno':'luckiest-guy-400','salto':'paytone-one-400','puntito':'bagel-fat-one-400'}
pre=lambda k:''.join(f'<link rel="preload" as="font" type="font/woff2" crossorigin href="/fuentes/{x}.woff2">' for x in('figtree-500','figtree-700','lilita-one-400',LETRA.get(k)) if x)
VT='<style>@media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto}::view-transition-group(juego){animation-duration:.32s}::view-transition-old(root),::view-transition-new(root){animation-duration:.2s}}</style>'
ESC={'siesta':'id="quilt"','truco':'id="mesa"','mesada':'id="stage"','atun':'id="st"','desayuno':'id="play"','salto':'id="st"','puntito':'id="st"'}
NAV='''<style>.casa{max-width:1180px;margin:auto;padding:6px max(12px,2vw) 0}.casa{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0 16px}.casa span{font-size:15px;margin-right:4px}#v-bot{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;justify-content:flex-end}@media(max-width:560px){.v-n{padding:6px 7px!important;font-size:13px!important}#v-bot{gap:4px 5px!important}.casa a{font-size:15px;gap:5px!important}}.v-n{font-size:15px;min-height:40px;padding:6px 12px;border-radius:12px;border:2px solid currentColor;background:none;color:inherit}main #snd{display:none!important}@media(max-width:560px){.casa{gap:0 8px}#v-bot{flex:1}#partidas{width:100%;order:9;text-align:right;font-size:14px}}.casa a{display:inline-flex;align-items:center;gap:8px;min-height:40px;font-weight:700;color:inherit;text-decoration:none}.casa a:hover{text-decoration:underline}.casa svg{width:24px;height:24px}@media(hover:none) and (max-width:820px){.casa{padding-top:20px}}@media(display-mode:standalone) and (hover:none){.casa{padding-top:34px}}</style><nav class="casa"><a href="/" aria-label="Siete vidas, volver a la portada" title="Volver a la portada"><svg class="v-atr" viewBox="0 0 14 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 3 3 12l8 9"/></svg><svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true"><path d="M8 34 6 6l16 11h20L58 6l-2 28c2 16-10 24-24 24S6 50 8 34Z"/></svg><b>Siete vidas</b></a><div id="v-bot"><span id="partidas"></span></div></nav>'''
for k,p in J.items():
    s=open(p).read();d=re.search(r'<meta name="claude:search" content="([^"]*)">\n?',s);s=s.replace(d[0],'<meta name="description" content="%s">\n'%d[1].split('. ')[0])
    u,k=k,CUENTA.get(k,k.split('/')[0])
    s=s.replace('</head><body>','</head><body>'+NAV+f'<script src="/contador.js" data-juego="{k}"></script><script src="/comun.js" data-juego="{k}"></script><script src="/gatos.js"></script>'+('<script src="/imanes.js"></script>' if k in('mesada','salto') else '')+(f'<script src="/duelo.js" data-juego="{k}"></script><script src="/carrera.js" data-juego="{k}"></script>' if k in('salto','mudanza') else '')+f'<script src="/ayuda.js" data-juego="{u.split("/")[-1]}"></script>',1);k=u
    if k=='mesada':s=s.replace('main{height:100%;','body{display:flex;flex-direction:column}.casa{width:100%;flex:none}main{width:100%;flex:1;',1)
    s=fuentes(s).replace('</title>','</title>\n'+CAB+'\n'+og(re.search('<title>(.*?)</title>',s)[1],d[1].split('. ')[0].replace(' en español','')+'.',f'/{k}/'),1);os.makedirs(D+'/'+k);open(D+'/'+k+'/index.html','w').write(s)
x=fuentes(open(R+'/sitio/index.html').read());open(D+'/index.html','w').write(x.replace('</title>','</title>\n'+og('Siete vidas, juegos de gatos','Siete gatos, siete juegos, siete vidas. Gratis, en el navegador y sin registrarse.','/'),1));shutil.copy(R+'/sitio/contador.js',D+'/contador.js')
for f in('icono.svg','manifest.webmanifest','comun.js','ayuda.js','gatos.js','imanes.js','duelo.js','carrera.js','pistas.json'):shutil.copy(R+'/sitio/'+f,D+'/'+f)
for k,t,d in(('casa','La casa de los gatos','Juntá sobrecitos jugando y armales la casa a los siete gatos.'),('mi-gato','Tu gato','Dibujá a tu gato con sus colores y su nombre, y se muda con los siete.')):
    s=fuentes(open(f'{R}/sitio/{k}.html').read()).replace('</title>','</title>\n<meta name="description" content="'+d+'">\n'+CAB+'\n'+og(t,d,f'/{k}/'),1).replace('</head><body>','</head><body>'+NAV+'<script src="/contador.js"></script><script src="/comun.js"></script><script src="/gatos.js"></script>'+('<script src="/imanes.js"></script>' if k=='casa' else ''),1)
    os.makedirs(D+'/'+k);open(f'{D}/{k}/index.html','w').write(s)
shutil.copytree(R+'/sitio/api',D+'/api');os.makedirs(D+'/audio');[shutil.copy(m,D+'/audio/') for m in glob.glob(R+'/sitio/audio/*.mp3')];shutil.copy(R+'/sitio/vercel.json',D+'/vercel.json');os.makedirs(D+'/panel');shutil.copy(R+'/sitio/panel.html',D+'/panel/index.html')
# Marca de que el juego llegó hasta el final de su código. Si no aparece, contador.js avisa y ofrece reintentar.
for f in glob.glob(D+'/**/index.html',recursive=True):
    s=open(f).read();k=os.path.basename(os.path.dirname(f))
    if k!='panel':s=s.replace('</head>',VT+TEMA+pre(k)+'</head>',1)
    if k in ESC:
        assert s.count(ESC[k])==1,k;s=s.replace(ESC[k],ESC[k]+' style="view-transition-name:juego"',1)
    i=s.rindex('</script>');open(f,'w').write(s[:i]+';window.arranco=1;'+s[i:])
F='/tmp/f/node_modules/@fontsource/'
def css():
    import base64
    o=''
    for f,n,w in(('figtree','Figtree',500),('figtree','Figtree',700),('grandstander','Grandstander',800),('lilita-one','Lilita One',400),('titan-one','Titan One',400),('bagel-fat-one','Bagel Fat One',400),('bowlby-one','Bowlby One',400),('luckiest-guy','Luckiest Guy',400),('paytone-one','Paytone One',400)):
        o+="@font-face{font-family:'%s';font-weight:%d;src:url(data:font/woff2;base64,%s)}"%(n,w,base64.b64encode(open(F+f'{f}/files/{f}-latin-{w}-normal.woff2','rb').read()).decode())
    return o
CSS=css()
os.makedirs(D+'/fuentes');o='/* Fuentes con licencia SIL Open Font License, de Fontsource. */\n'
for f,n,w in [('figtree','Figtree',w) for w in(400,500,600,700)]+[('grandstander','Grandstander',700),('grandstander','Grandstander',800),('lilita-one','Lilita One',400),('titan-one','Titan One',400),('bagel-fat-one','Bagel Fat One',400),('bowlby-one','Bowlby One',400),('luckiest-guy','Luckiest Guy',400),('paytone-one','Paytone One',400)]:
    shutil.copy(F+f'{f}/files/{f}-latin-{w}-normal.woff2',f'{D}/fuentes/{f}-{w}.woff2');o+=f"@font-face{{font-family:'{n}';font-weight:{w};font-display:swap;src:url(/fuentes/{f}-{w}.woff2) format('woff2')}}\n"
open(D+'/fuentes.css','w').write(o)
import http.server,threading,functools
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8123),functools.partial(type('H',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:None}),directory=D));threading.Thread(target=srv.serve_forever,daemon=True).start()
from PIL import Image
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[]
    def page(w,h,cs='light'):
        g=b.new_page(viewport={'width':w,'height':h},color_scheme=cs);g.on('pageerror',lambda e:er.append(str(e)));g.add_init_script("window.SIN_FECHA=1;for(const k of['siesta','truco','mesada','puntito','atun','desayuno','salto'])localStorage.setItem('siete-vidas-reglas-'+k,'1');localStorage.setItem('mananas-gatos-1','{\"niv\":{},\"best\":{},\"cur\":1,\"arr\":1,\"vis\":{\"carbon\":1}}')");g.route('**/fonts.googleapis.com/**',lambda r:r.fulfill(content_type='text/css',body=CSS));return g
    def crop(g,sel,k,pad=0,cy=.5,fit=0):
        g.evaluate('document.fonts.ready');g.wait_for_timeout(500);r=g.locator(sel).first.bounding_box();g.screenshot(path='/tmp/c.png');im=Image.open('/tmp/c.png').convert('RGB')
        x,y,w,h=r['x']-pad,r['y']-pad,r['width']+2*pad,r['height']+2*pad
        if w/h>1.6 or fit:nw=h*1.6;x+=(w-nw)/2;w=nw
        else:nh=w/1.6;y+=(h-nh)*cy;h=nh
        im.crop((int(x),int(y),int(x+w),int(y+h))).resize((960,600),Image.LANCZOS).save(f'{D}/img/{k}.webp',quality=74,method=6)
    g=page(1100,1000);g.add_init_script("localStorage.setItem('siete-vidas-casa',JSON.stringify({ini:1,s:9,c:['almohadon','caja','plato','florero','rascador','hamaca','sillon','lampara','cuadro','planta']}))");g.goto('http://127.0.0.1:8123/casa/');g.wait_for_timeout(400);g.locator('#c').screenshot(path='/tmp/c.png');Image.open('/tmp/c.png').convert('RGB').save(f'{D}/img/casa.webp',quality=80,method=6)
    svg=open(R+'/sitio/icono.svg').read()
    for n,w,z in(('180',180,1),('192',192,1),('512',512,1),('maskable',512,.8)):
        g=b.new_page(viewport={'width':w,'height':w});v=svg
        if z<1:v=v.replace('<g stroke',f'<g transform="translate(256 418) scale({z}) translate(-256 -418)" stroke',1)
        g.set_content('<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>'+v);g.screenshot(path=f'{D}/img/icono-{n}.png')
    g=page(1300,1000);g.add_init_script("localStorage.setItem('siesta-gatos-1',JSON.stringify({games:{},niv:{1:3,2:3,3:3}}))");g.goto('http://127.0.0.1:8123/siesta/');g.fill('#code','F4821');g.keyboard.press('Enter');g.wait_for_timeout(300)
    for i in g.evaluate("make('F',4821).sol")[:6]:g.locator('.c').nth(i).click(button='right')
    crop(g,'#quilt','siesta',cy=.3)
    g=page(1300,1000);g.goto('http://127.0.0.1:8123/truco/')
    for _ in range(200):
        g.wait_for_timeout(200)
        if g.locator('.baza svg').count()>=2 and g.locator('#hand button:enabled').count()and g.locator('#hand button').count()==2:break
        for s in('#acts [data-m=quiero]','#acts [data-m=deal]','#hand button:enabled'):
            if g.locator(s).count():g.locator(s).first.click();break
    crop(g,'#mesa','truco',cy=0.02)
    g=page(1300,1000);g.goto('http://127.0.0.1:8123/mesada/');g.click('#ob');g.wait_for_timeout(2500);g.keyboard.down('Space');g.wait_for_timeout(1100);crop(g,'#stage canvas','mesada')
    g=page(1300,1000);g.goto('http://127.0.0.1:8123/puntito/');g.click('[data-n="10"]');r=g.locator('#st').bounding_box();u=r['width']/400;g.mouse.move(r['x']+150*u,r['y']+90*u);g.mouse.down();g.wait_for_timeout(500);g.mouse.move(r['x']+205*u,r['y']+130*u,steps=6);g.wait_for_timeout(560);crop(g,'#st','puntito',cy=.06);g.mouse.up()
    g=page(1300,1000);g.goto('http://127.0.0.1:8123/atun/');g.click('[data-n="11"]');g.click('[data-c="4"]');g.evaluate('scrollTo(0,0)');crop(g,'#st','atun',pad=-4,cy=.2)
    g=page(1260,1000);g.goto('http://127.0.0.1:8123/desayuno/');g.click('[data-n="11"]');g.click('#ob button');g.evaluate('document.fonts.ready')
    for ms in(1500,1700,1700,1400,2600):
        g.wait_for_timeout(ms);t=g.evaluate("(()=>{const o=[...document.querySelectorAll('.k')];for(const c of o){const f=c.getAttribute('aria-label').split('quiere ')[1];const p=[...document.querySelectorAll('.pla')].find(p=>p.getAttribute('aria-label').startsWith('Plato de '+f)&&/libre/.test(p.getAttribute('aria-label')));if(p)return[c.dataset.id,p.dataset.p]}})()")
        if t:g.locator(f'[data-id="{t[0]}"]').click();g.locator(f'[data-p="{t[1]}"]').click()
    g.wait_for_timeout(500);crop(g,'#play','desayuno',cy=.3)
    g=page(1300,1000);g.goto('http://127.0.0.1:8123/salto/');g.click('[data-n="9"]');g.wait_for_timeout(300);r=g.locator('#st').bounding_box();x,y=r['x']+r['width']/2,r['y']+r['height']/2;q=1 if g.evaluate('LEVELS[9].g[0]>LEVELS[9].p[0][1]') else -1;g.mouse.move(x,y);g.mouse.down();g.mouse.move(x+q*110,y-190,steps=4);crop(g,'#st canvas','salto',cy=.72)
    g=b.new_page(viewport={'width':1200,'height':630});g.add_init_script('window.SIN_FECHA=1');g.goto('http://127.0.0.1:8123/');g.evaluate('document.fonts.ready')
    g.add_style_tag(content='.hero{height:630px;padding-top:44px!important;display:flex;flex-direction:column;justify-content:space-between}.hero>.w{width:100%}#say,.top p{display:none!important}h1{font-size:170px!important;text-align:center;line-height:1!important}h1 br{display:none}.top{display:block!important}.top::after{content:"Siete juegos de gatos";display:block;text-align:center;font:700 38px Figtree}#cats span{font-size:26px}body{overflow:hidden}')
    g.mouse.move(600,120);g.wait_for_timeout(400);g.screenshot(path=D+'/img/compartir.jpg',type='jpeg',quality=86)
    for n,w,cs in(('d',1200,'light'),('m',375,'dark')):
        g=page(w,860,cs);g.goto('http://127.0.0.1:8123/');g.evaluate("document.querySelectorAll('img').forEach(i=>i.loading='eager')");g.wait_for_timeout(900);g.locator('#cats button').nth(2).click();g.wait_for_timeout(300);g.screenshot(path=f'/tmp/h{n}.png',full_page=True);print(n,g.evaluate("[document.documentElement.scrollWidth,[...document.images].every(i=>i.naturalWidth)]"))
        for k in J:
            if '/' in k:continue
            g.goto('http://127.0.0.1:8123/');g.click(f'#g a[href="/{k}/"]');g.wait_for_timeout(250);assert g.locator('.casa a').count()==1 and f'/{k}/' in g.url;assert g.evaluate('document.documentElement.scrollWidth')<=w,k
    print('errores',er)
for f in sorted(glob.glob(D+'/**/*.*',recursive=True)):print(os.path.getsize(f),f[len(D):])

import hashlib
# Ningún juego puede llamar a una función como una de window (open, focus…): los bloqueadores de anuncios las vigilan y cortan el juego.
import re as _re
for k in list(J)+['']:
    f=f'{R}/{k}/index.html' if k and k!='siesta' else f'{R}/index.html'
    m=_re.findall(r'function (open|close|stop|print|find|focus|blur|alert|confirm|prompt|fetch|scroll|postMessage)\(',open(f).read());assert not m,(f,m)
L=['/','/fuentes.css','/contador.js','/comun.js','/ayuda.js','/gatos.js','/imanes.js','/duelo.js','/carrera.js','/pistas.json','/casa/','/mi-gato/','/icono.svg','/manifest.webmanifest']+[f'/{k}/' for k in J]+sorted('/'+os.path.relpath(f,D) for f in glob.glob(D+'/fuentes/*')+glob.glob(D+'/img/*.webp')+glob.glob(D+'/img/icono-1*.png'))
h=hashlib.sha1(b''.join(open(f,'rb').read() for f in sorted(glob.glob(D+'/**/*.*',recursive=True)))).hexdigest()[:10]
import json
open(D+'/sw.js','w').write('''// Guarda el sitio para jugar sin internet. Con conexión, siempre usa la versión más nueva.
const V='vidas-%s',LISTA=%s;
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(LISTA.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>{const c=l.find(x=>x.url.includes('/truco/'));return c?c.focus():clients.openWindow('/truco/')}))});
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/panel')||u.pathname.startsWith('/api')||u.pathname.startsWith('/audio'))return;
  e.respondWith((async()=>{const c=await caches.open(V),k=u.pathname,vieja=await c.match(k),red=fetch(e.request).then(r=>{if(r.ok&&!r.redirected)c.put(k,r.clone());return r});
    if(!vieja)return red;red.catch(()=>{});return Promise.race([red,new Promise(s=>setTimeout(s,2500,vieja))]).catch(()=>vieja)})())});
'''%(h,json.dumps(L)))
