// Lo que comparten todos los juegos: sonido, vibración, álbum, desafíos, guía inicial, récords y modo sin conexión.
{
const juego=document.currentScript.dataset.juego||'',$=i=>document.getElementById(i),N=x=>x.toLocaleString('es-AR');
const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},pon=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const nodo=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const est=nodo('style');est.textContent=`.v-aviso{position:fixed;z-index:60;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);width:max-content;max-width:min(92vw,460px);background:#fff;color:#1f1238;border:4px solid #1f1238;border-radius:18px;padding:12px 18px;font:700 16px/1.35 Figtree,system-ui,sans-serif;box-shadow:0 6px 0 #1f123855}
.v-d{width:min(94vw,430px);max-height:88vh;overflow:auto;border:4px solid #1f1238;border-radius:22px;padding:20px;background:#fff;color:#1f1238;font:500 16px/1.45 Figtree,system-ui,sans-serif}.v-d::backdrop{background:#1f1238aa}.v-d h2{font:400 26px/1.1 "Lilita One",Figtree,sans-serif;margin:0 0 10px;color:#1f1238}.v-d p{margin:0 0 12px}
.v-d ol{list-style:none;margin:0 0 14px;padding:0}.v-d li{display:grid;grid-template-columns:34px 1fr auto;gap:8px;padding:7px 10px;border-radius:10px;font-variant-numeric:tabular-nums}.v-d li:nth-child(odd){background:#f2ecff}.v-d li.yo{background:#ffd84a;font-weight:700}
.v-d form{display:flex;gap:8px;margin:0 0 12px}.v-d input{flex:1;width:100%;min-height:44px;font:inherit;font-size:16px;color:#1f1238;background:#fff;border:3px solid #1f1238;border-radius:12px;padding:6px 12px}
.v-b{font:700 16px Figtree,system-ui,sans-serif;min-height:44px;border:0;border-radius:12px;padding:8px 16px;background:#1f1238;color:#fff;cursor:pointer}.v-b.s{background:#1f12381f;color:#1f1238}.v-f{display:flex;gap:8px;flex-wrap:wrap}
.v-aro{position:fixed;z-index:50;border:5px solid #ffd84a;border-radius:18px;box-shadow:0 0 0 200vmax #1f1238b0;pointer-events:none}.v-g{position:fixed;z-index:51;width:min(92vw,340px);background:#fff;color:#1f1238;border:4px solid #1f1238;border-radius:18px;padding:14px 16px;font:500 16px/1.4 Figtree,system-ui,sans-serif}.v-g p{margin:0 0 10px}.v-tapa{position:fixed;inset:0;z-index:49}`;
document.head.append(est);
let av=0;const aviso=(t,ms=4200)=>{document.querySelector('.v-aviso')?.remove();const e=nodo('div','v-aviso',t);e.setAttribute('role','status');(document.querySelector('dialog[open]')||document.body).append(e);clearTimeout(av);av=setTimeout(()=>e.remove(),ms)};

// ---------- sonido y vibración ----------
let son=lee('siete-vidas-sonido',true)!==false,A=null;
const tono=(f,d=.1,t=0,f2=f,ty='triangle',g=.07)=>{if(!son)return;try{A=A||new(window.AudioContext||webkitAudioContext)();if(A.state==='suspended')A.resume();const o=A.createOscillator(),v=A.createGain(),n=A.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f2,n+d);v.gain.setValueAtTime(g,n);v.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(v).connect(A.destination);o.start(n);o.stop(n+d)}catch{}};
const vibra=p=>{if(son)try{navigator.vibrate?.(p)}catch{}};
const fiesta=()=>[523,659,784,1047].forEach((f,i)=>tono(f,.2,i*.09));

// ---------- álbum ----------
const ALBUM={mora:{n:'Mora',m:'Ganale a Mora un partido de truco.',g:1,j:'truco'},tito:{n:'Tito',m:'Cerrá 15 cajas distintas en Mudanza.',g:15,j:'mudanza'},pelusa:{n:'Pelusa',m:'Rompé 50 cosas en la mesada.',g:50,j:'mesada'},carbon:{n:'Carbón',m:'Terminá la tanda 5 del desayuno.',g:1,j:'desayuno'},fideo:{n:'Fideo',m:'Resolvé 6 casos del atún sin ayuda.',g:6,j:'atun'},niebla:{n:'Niebla',m:'Terminá una siesta difícil o experta sin pistas.',g:1,j:'siesta'},noqui:{n:'Ñoqui',m:'Agarrá la lata en los 20 niveles del salto.',g:20,j:'salto'}};
const van=c=>{const a=lee('siete-vidas-album',{})[c]||{};return Math.min(ALBUM[c].g,(a.k?.length||0)+(a.n||0))};
// clave: para no contar dos veces lo mismo. Sin clave, suma uno.
const avance=(c,clave,callado)=>{const a=lee('siete-vidas-album',{}),x=a[c]||(a[c]={}),L=ALBUM[c],antes=van(c);if(antes>=L.g)return;if(clave==null)x.n=(x.n||0)+1;else{x.k=x.k||[];if(x.k.includes(clave))return;x.k.push(clave)}pon('siete-vidas-album',a);if(van(c)>=L.g&&!callado){setTimeout(()=>{aviso(`¡${L.n} ya está en tu álbum! Pasá a verlo en la portada.`,6000);tono(880,.14);tono(1320,.25,.12);vibra([60,60,120])},900)}};

// ---------- desafíos ----------
const q=new URLSearchParams(location.search),rc=q.get('reto')||'',rv=q.get('r')||'';
const reto=/^[A-Z0-9]{2,20}$/.test(rc)&&/^\d{1,5}$/.test(rv)?{c:rc,r:+rv}:null;
if(q.has('reto'))try{history.replaceState(null,'',location.pathname)}catch{}
const RES={siesta:r=>`en ${r/60|0}:${String(r%60).padStart(2,'0')}`,atun:r=>r?`con ${r} entre ayudas y errores`:'sin ayudas ni errores',mudanza:r=>r?`con ${r} ${r>1?'pistas':'pista'}`:'sin pistas',salto:r=>`en ${r} ${r>1?'saltos':'salto'}`};
const comparo=(c,v)=>!reto||reto.c!==c?'':` Te desafiaron ${RES[juego](reto.r)}: ${v<reto.r?'¡ganaste!':v===reto.r?'empate.':'esta vez ganó la otra persona.'}`;
const desafiar=async(b,_,c,v)=>{b=b.currentTarget||b;const url=`${location.origin}/${juego}/?reto=${c}&r=${v}`,text=`${document.title}: lo resolví ${RES[juego](v)}. ¿Te animás a la misma partida?`;
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:'Siete vidas',text,url})}catch(e){if(e.name!=='AbortError')copiar()}return}copiar();
  async function copiar(){try{await navigator.clipboard.writeText(text+' '+url);aviso('Desafío copiado. Pegalo donde quieras.')}catch{const d=caja('Tu desafío');const i=nodo('input');i.value=url;i.readOnly=true;i.setAttribute('aria-label','Enlace del desafío');d.append(i);d.showModal();i.select()}}};
if(reto&&RES[juego])addEventListener('load',()=>aviso(`Te desafiaron: alguien resolvió esta misma partida ${RES[juego](reto.r)}.`,7000));

// ---------- guía de la primera vez ----------
const guia=pasos=>{const k='siete-vidas-guia-'+juego;if(lee(k,0)||reto)return;let i=0;const T=nodo('div','v-tapa'),R=nodo('div','v-aro'),G=nodo('div','v-g'),p=nodo('p'),f=nodo('div','v-f'),b=nodo('button','v-b'),s=nodo('button','v-b s','Saltar');G.setAttribute('role','dialog');G.setAttribute('aria-label','Cómo se juega');f.append(b,s);G.append(p,f);
  const pos=()=>{const e=document.querySelector(pasos[i][0]);if(!e)return;const r=e.getBoundingClientRect(),h=innerHeight,t=Math.max(6,r.top-6),bo=Math.min(h-6,r.bottom+6);Object.assign(R.style,{left:Math.max(4,r.left-6)+'px',top:t+'px',width:Math.min(innerWidth-8,r.width+12)+'px',height:Math.max(20,bo-t)+'px'});const g=G.offsetHeight;G.style.top=(h-bo>g+16?bo+12:t>g+16?t-g-12:h-g-14)+'px';G.style.left=Math.max(8,Math.min(innerWidth-G.offsetWidth-8,r.left))+'px'};
  const fin=()=>{pon(k,1);T.remove();R.remove();G.remove();removeEventListener('resize',pos);removeEventListener('scroll',pos);removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')fin()};
  const ver=()=>{p.textContent=pasos[i][1];b.textContent=i<pasos.length-1?'Siguiente':'¡A jugar!';document.querySelector(pasos[i][0])?.scrollIntoView({block:'nearest'});pos();b.focus({preventScroll:true})};
  b.onclick=()=>++i<pasos.length?ver():fin();s.onclick=fin;T.onclick=()=>b.click();addEventListener('resize',pos);addEventListener('scroll',pos,{passive:true});addEventListener('keydown',esc);document.body.append(T,R,G);ver()};

// ---------- récords ----------
const caja=t=>{const d=nodo('dialog','v-d');d.append(nodo('h2','',t));d.onclose=()=>d.remove();d.onclick=e=>{if(e.target===d)d.close()};document.body.append(d);return d};
const CON={mesada:'Gato en la mesada',desayuno:'Las siete de la mañana, sin fin'},red=()=>window.pedirVidas;let ses=null;
const sesion=()=>{ses=red()?.('abrir_partida',{p_juego:juego}).catch(()=>null)};
async function record(puntos){const d=caja(puntos?'Tabla de récords':CON[juego]),cu=nodo('div');d.append(cu);const pie=nodo('div','v-f'),ce=nodo('button','v-b s','Cerrar');ce.onclick=()=>d.close();pie.append(ce);
  const pinta=async()=>{cu.replaceChildren(nodo('p','','Buscando la tabla…'));let L;try{L=await red()('ver_records',{p_juego:juego})}catch{cu.replaceChildren(nodo('p','','Sin conexión no se puede ver la tabla.'));return null}
    const o=nodo('ol');for(const r of L){const l=nodo('li',r.mio?'yo':'');l.append(nodo('span','',r.puesto),nodo('span','',r.apodo),nodo('span','',N(r.puntos)));o.append(l)}cu.replaceChildren(L.length?o:nodo('p','','Todavía no hay nadie. El primer puesto está libre.'));return L};
  d.showModal();const L=await pinta();const mio=L?.find(r=>r.mio)?.puntos||0;
  if(L&&puntos>mio&&ses){const id=ses;ses=null;const p=nodo('p','',`Hiciste ${N(puntos)} puntos. Poné un apodo y entrás en la tabla. Lo va a ver todo el mundo, así que mejor no uses tu nombre completo.`),f=nodo('form'),i=nodo('input'),b=nodo('button','v-b','Guardar');i.maxLength=14;i.minLength=2;i.required=true;i.placeholder='Tu apodo';i.autocomplete='off';i.setAttribute('aria-label','Apodo');i.value=lee('siete-vidas-apodo','');f.append(i,b);cu.after(p,f);
    f.onsubmit=async e=>{e.preventDefault();b.disabled=true;let r;try{r=await red()('guardar_record',{p_juego:juego,p_sesion:await id,p_apodo:i.value,p_puntos:puntos})}catch{r='red'}
      if(r==='ok'){pon('siete-vidas-apodo',i.value);p.remove();f.remove();fiesta();pinta();return}b.disabled=r!=='apodo'&&r!=='red';p.textContent={apodo:'Ese apodo no va. Usá de 2 a 14 letras o números, sin malas palabras.',red:'No hay conexión. Probá de nuevo.'}[r]||'Esta partida ya no se puede guardar. Jugá otra y probá de nuevo.'}}
  d.append(pie)}

// ---------- barra de cada juego ----------
addEventListener('DOMContentLoaded',()=>{const n=$('v-bot');if(!n)return;const s=nodo('button','v-n'),t=()=>{s.textContent='Sonido: '+(son?'sí':'no');s.setAttribute('aria-pressed',son)};s.onclick=()=>{son=!son;pon('siete-vidas-sonido',son);t();tono(600)};t();if(CON[juego]){const r=nodo('button','v-n','Récords');r.onclick=()=>record(0);n.append(r)}n.append(s)});
window.Vidas={get sonido(){return son},tono,vibra,fiesta,avance,van,ALBUM,reto,comparo,desafiar,guia,sesion,record,aviso};
if('serviceWorker'in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
}
