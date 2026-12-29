// Duelo en vivo: dos personas, el mismo nivel a la vez, y cada una ve al gato de la otra. Gana quien llega primero en dos niveles.
// No pasa por la base: los dos navegadores se mandan dónde está cada gato por un canal en vivo. No se guarda nada.
{
const V=window.Vidas,juego=document.currentScript.dataset.juego,q=new URLSearchParams(location.search).get('duelo')||'',N=V.nodo;
const al=k=>[...crypto.getRandomValues(new Uint8Array(k))].map(x=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[x%31]).join('');
const id=al(10),D=window.Duelo={on:false,quieto:true};
let J=null,sala='',jefe=false,C=null,riv=null,ronda=-1,rev=0,s=[0,0],mio=null,ot=null,res=true,t0=0,fin=false,quiero=[false,false],tm=[],uf=0,dlg=null,llena=0,aviso=null;
const nom=()=>String(V.lee('siete-vidas-apodo','')||'').slice(0,14),su=()=>riv?.n||'Tu rival',limpio=x=>String(x??'').replace(/[^\p{L}\p{N} ._-]/gu,'').trim().slice(0,14);
const luego=(f,ms)=>tm.push(setTimeout(f,ms)),corta=()=>{tm.forEach(clearTimeout);tm=[]},manda=(t,d={})=>C?.manda({t,id,para:riv?.id,...d});
// Los tres niveles salen de la sala y de cuántas revanchas van: no hace falta ponerse de acuerdo.
const niveles=()=>{let h=2166136261;for(const c of sala+rev)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const L=J.niveles.map((x,i)=>[(h=Math.imul(h^h>>>13,1597334677)>>>0),i]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(a=>a[1]).sort((a,b)=>a-b);return L.map(i=>J.niveles[i])};
const est=N('style');est.textContent=`.du{max-width:1180px;margin:calc(var(--v-top,8px) + 0px) auto 0;padding:0 max(12px,2vw);width:100%}.du>div{display:flex;align-items:center;gap:4px 10px;flex-wrap:wrap;background:#fff;color:#1f1238;border:4px solid #1f1238;border-radius:16px;padding:6px 8px 6px 14px;font:700 16px/1.25 Figtree,system-ui,sans-serif}.du b{font:400 24px/1 "Lilita One",Figtree,sans-serif;white-space:nowrap}.du span{flex:1;min-width:5.5em}.du button{min-height:40px}
body.duelo main aside,body.duelo main header .row,body.duelo #v-bot button:not([aria-pressed]),body.duelo #partidas,body.duelo main h1,body.duelo .casa,body.duelo #dice{display:none!important}.du-o{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;z-index:5;text-align:center}.du-o b{font:400 clamp(30px,9vw,64px)/1.05 "Lilita One",Figtree,sans-serif;color:#ffd84a;-webkit-text-stroke:12px #1f1238;paint-order:stroke fill;padding:0 12px;max-width:100%}.du-e{background:#f2ecff;border-radius:12px;padding:10px 14px;font-weight:700}`;document.head.append(est);
let barra=null,o=null;
const cartel=t=>{if(!o){o=N('div','du-o');o.setAttribute('role','status');const c=J.caja();c.style.position='relative';c.append(o)}o.replaceChildren(...(t?[N('b','',t)]:[]))};
function pinta(t){if(!barra){barra=N('div','du');barra.append(N('div'));document.querySelector('.casa').after(barra);document.body.classList.add('duelo')}const x=N('button','v-b s','Salir');x.onclick=()=>{manda('chau');location.href=location.pathname};barra.firstChild.replaceChildren(N('b','',`Vos ${s[0]} – ${s[1]} ${su()}`),N('span','',t||(ronda>=0?`Nivel ${ronda+1} de 3`:'')),x)}
function arranca(k){corta();fin=false;ronda=k;mio=ot=null;res=false;quiero=[false,false];dlg?.close();dlg=null;D.on=D.quieto=true;if(!k)window.partida?.('Duelo','duelo en vivo');pinta();scrollTo({top:0});J.arranca(niveles()[k]);
  [3,2,1].forEach((n,i)=>luego(()=>{cartel(String(n));V.tono(440,.12)},i*700));luego(()=>{cartel('¡Ya!');V.tono(880,.25);D.quieto=false;t0=performance.now();J.suelta();luego(()=>cartel(''),600)},2100)}
const va=()=>{manda('va',{n:nom(),k:ronda,r:rev,s:[s[1],s[0]]});arranca(ronda)};
function resuelve(){if(res)return;res=true;D.quieto=true;const g=ot==null||mio!=null&&(mio<ot||mio===ot&&id<riv.id);s[g?0:1]++;cartel(g?'¡Punto tuyo!':`Punto de ${su()}`);g?V.fiesta():V.tono(300,.4,0,150);V.vibra(g?[40,50,90]:60);pinta(g?ot==null?'Llegaste primero.':`Por ${((ot-mio)/1000).toFixed(1).replace('.',',')} segundos.`:mio==null?`${su()} llegó primero.`:`Por ${((mio-ot)/1000).toFixed(1).replace('.',',')} segundos.`);guarda();
  if(jefe)luego(()=>{if(Math.max(...s)>1){manda('final',{s:[s[1],s[0]]});final()}else{ronda++;guarda();va()}},2300)}
D.llegue=()=>{if(!D.on||D.quieto||mio!=null)return;mio=Math.round(performance.now()-t0);D.quieto=true;cartel('¡Llegaste!');manda('fin',{k:ronda,r:rev,m:mio});if(ot!=null)resuelve();else luego(resuelve,700)};
const suFin=m=>{if(!Number.isFinite(m)||ot!=null||res)return;ot=m;if(mio==null)resuelve()};
function final(){if(fin)return;fin=true;corta();D.quieto=true;res=true;cartel('');const g=s[0]>s[1];g?V.premio(6):V.pierde();pinta(g?'Ganaste el duelo.':`${su()} ganó el duelo.`);if(g)V.fiesta();
  const d=dlg=V.caja(g?'¡Ganaste el duelo!':`Ganó ${su()}`),p=N('p','',`${Math.max(...s)} a ${Math.min(...s)}. ${g?'Que pida la revancha, si se anima.':'Esto pide revancha.'}`),e=N('p','du-e',''),f=N('div','v-f'),b=N('button','v-b','Revancha'),x=N('button','v-b s','Salir');aviso=e;e.hidden=!quiero[1];e.textContent=`${su()} quiere la revancha.`;
  b.onclick=()=>{b.disabled=true;quiero[0]=true;manda('otra');e.hidden=false;e.textContent=`Esperando a ${su()}…`;otra()};x.onclick=()=>{manda('chau');location.href=location.pathname};d.oncancel=v=>v.preventDefault();d.onclick=null;f.append(b,x);d.append(p,e,f);d.showModal()}
const otra=()=>{if(quiero[0]&&quiero[1]&&jefe){rev++;s=[0,0];ronda=0;guarda();va()}};
const guarda=()=>{if(jefe)try{sessionStorage.setItem('duelo-'+sala,JSON.stringify({k:ronda,s,rev}))}catch{}};
// Lo que llega lo escribió otro navegador: se revisa todo antes de usarlo.
function llega(m){if(!m||typeof m!=='object'||typeof m.id!=='string'||m.id===id||m.para&&m.para!==id)return;const ya=Date.now(),mudo=!riv||ya-riv.v>4000;
  if(m.t==='hola'){if(!jefe||m.h)return;if(riv?.id!==m.id&&!mudo){C.manda({t:'llena',id,para:m.id});return}const nuevo=riv?.id!==m.id;riv={id:m.id,n:limpio(m.n),v:ya};if(nuevo||ronda<0||m.x){if(ronda<0||Math.max(...s)>1){ronda=0;s=[0,0]}guarda();va()}return}
  if(m.t==='llena'){if(++llena>3&&!riv&&aviso)aviso.textContent='En este duelo ya hay dos personas. Pedí un enlace nuevo.';return}
  if(m.t==='va'){if(jefe||!(m.k>=0&&m.k<3))return;if(riv&&riv.id!==m.id&&!mudo)return;riv={id:m.id,n:limpio(m.n),v:ya};rev=m.r|0;s=[m.s?.[0]|0,m.s?.[1]|0];arranca(m.k|0);return}
  if(m.id!==riv?.id)return;riv.v=ya;if(riv.fue){riv.fue=0;pinta()}
  if(m.t==='f'){if(m.k===ronda&&D.on&&!res)J.fantasma(m.f)}
  else if(m.t==='fin'){if(m.k===ronda&&(m.r|0)===rev)suFin(m.m)}
  else if(m.t==='final'){if(!jefe){s=[m.s?.[0]|0,m.s?.[1]|0];final()}}
  else if(m.t==='otra'){quiero[1]=true;if(aviso&&fin&&!quiero[0]){aviso.hidden=false;aviso.textContent=`${su()} quiere la revancha.`}otra()}
  else if(m.t==='chau'){riv.fue=1;riv.v=0;pinta(`${su()} se fue.`);if(fin&&aviso){aviso.hidden=false;aviso.textContent=`${su()} se fue.`}}
  else if(m.t==='p'){if(m.k===ronda&&(m.r|0)===rev&&m.m!=null)suFin(m.m);if(!jefe&&((m.r|0)!==rev||m.k!==ronda)&&!fin)hola(1)}}
const hola=x=>C?.manda({t:'hola',id,n:nom(),h:jefe?1:0,x:x?1:0});
function conecta(){if(C)return;C=window.canalVidas('duelo-'+juego+'-'+sala,llega,ok=>{if(aviso&&!riv)aviso.textContent=ok?jefe?'Listo. En cuanto entre la otra persona, arranca.':'Buscando a tu rival…':'Conectando…';if(ok&&!jefe&&!riv)hola()});
  setInterval(()=>{if(!riv){if(!jefe)hola();return}manda('p',{k:ronda,r:rev,m:mio});if(fin&&jefe)manda('final',{s:[s[1],s[0]]});if(!riv.fue&&Date.now()-riv.v>9000){riv.fue=1;pinta(`Se cortó con ${su()}. Si vuelve, siguen.`)}},1500);addEventListener('pagehide',()=>manda('chau'))}
D.di=t=>pinta(t);
D.cuadro=z=>{if(D.on&&!res&&riv&&z-uf>180){uf=z;manda('f',{k:ronda,f:J.foto()})}};
const pideApodo=d=>{const l=N('label','','Tu apodo, para que sepa quién sos'),i=N('input');i.maxLength=14;i.autocomplete='off';i.value=nom();i.style.cssText='display:block;margin:6px 0 14px';l.append(i);d.append(l);i.onchange=()=>V.pon('siete-vidas-apodo',limpio(i.value));return()=>i.onchange()};
D.abrir=()=>{sala=sala||al(8);jefe=true;const d=dlg=V.caja('Duelo en vivo');d.append(N('p','','Los dos juegan el mismo nivel a la vez y se ven en vivo. Gana quien llega primero en dos niveles.'));const ap=pideApodo(d),e=aviso=N('p','du-e','Mandá el enlace y dejá esta ventana abierta.'),f=N('div','v-f'),b=N('button','v-b','Mandar enlace'),x=N('button','v-b s','Cancelar'),url=`${location.origin}${location.pathname}?duelo=${sala}`,t=`Te desafío a un duelo en ${document.title}. Entrá ahora: ${url}`;
  b.onclick=async()=>{ap();conecta();if(!d.querySelector('.du-l')){const l=N('p','du-l',url.replace('https://',''));l.style.cssText='font-size:14px;overflow-wrap:anywhere;user-select:all;-webkit-user-select:all';e.after(l)}if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({text:t})}catch{}}else try{await navigator.clipboard.writeText(t);V.aviso('Copiado. Mandáselo a quien quieras.')}catch{e.textContent=url}};x.onclick=()=>{d.close();if(C)location.href=location.pathname};d.oncancel=v=>v.preventDefault();d.onclick=null;f.append(b,x);d.append(e,f);guarda();d.showModal()};
const invitado=()=>{const d=dlg=V.caja('Te desafiaron a un duelo');d.append(N('p','',`${J.regla} Los dos juegan el mismo nivel a la vez. Gana quien llega primero en dos niveles.`));const ap=pideApodo(d),e=aviso=N('p','du-e',''),f=N('div','v-f'),b=N('button','v-b','Entrar'),x=N('button','v-b s','Ahora no');e.hidden=true;b.onclick=()=>{ap();b.disabled=true;e.hidden=false;e.textContent='Conectando…';conecta();setTimeout(()=>{if(!riv&&llena<4)e.textContent='Todavía no aparece. Pedile que deje abierta su ventana del duelo.'},9000)};x.onclick=()=>{location.href=location.pathname};d.oncancel=v=>v.preventDefault();d.onclick=null;f.append(b,x);d.append(e,f);d.showModal();b.focus()};
// El juego se anota acá: {niveles, caja(), arranca(nivel), suelta(), foto(), fantasma(f), regla}.
D.juego=j=>{J=j;if(new URLSearchParams(location.search).has('armar')){try{history.replaceState(null,'',location.pathname)}catch{}addEventListener('DOMContentLoaded',()=>D.abrir())}if(!/^[A-Z2-9]{8}$/.test(q))return;sala=q;let g=null;try{g=JSON.parse(sessionStorage.getItem('duelo-'+q))}catch{}const ir=()=>{if(g){jefe=true;ronda=g.k;s=g.s;rev=g.rev;const d=dlg=V.caja('Duelo en vivo');aviso=N('p','du-e','Conectando…');d.append(aviso);d.showModal();conecta()}else invitado()};document.readyState==='loading'?addEventListener('DOMContentLoaded',ir):ir()};
}
