// Lo que comparten todos los juegos: sonido, vibración, álbum, desafíos, récords y modo sin conexión.
{
const juego=document.currentScript.dataset.juego||'',$=i=>document.getElementById(i),N=x=>x.toLocaleString('es-AR');
const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},pon=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const nodo=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const est=nodo('style');est.textContent=`@media(hover:none) and (max-width:820px){:root{--v-top:22px}}@media(display-mode:standalone) and (hover:none){:root{--v-top:36px}}.v-aviso{position:fixed;z-index:60;left:50%;top:calc(var(--v-top,10px) + env(safe-area-inset-top,0px));transform:translateX(-50%);width:max-content;max-width:min(92vw,460px);background:#fff;color:#1f1238;border:4px solid #1f1238;border-radius:18px;padding:12px 18px;font:700 16px/1.35 Figtree,system-ui,sans-serif;box-shadow:0 6px 0 #1f123855}
.v-d{width:min(94vw,430px);max-height:88vh;overflow:auto;border:4px solid #1f1238;border-radius:22px;padding:20px;background:#fff;color:#1f1238;font:500 16px/1.45 Figtree,system-ui,sans-serif}.v-d::backdrop{background:#1f1238aa}.v-d h2{font:400 26px/1.1 "Lilita One",Figtree,sans-serif;margin:0 0 10px;color:#1f1238}.v-d p{margin:0 0 12px}
.v-d ol{list-style:none;margin:0 0 14px;padding:0}.v-d li{display:grid;grid-template-columns:34px 1fr auto;gap:8px;padding:7px 10px;border-radius:10px;font-variant-numeric:tabular-nums}.v-d li:nth-child(odd){background:#f2ecff}.v-d li.yo{background:#ffd84a;font-weight:700}
.v-d form{display:flex;gap:8px;margin:0 0 12px}.v-d input{flex:1;width:100%;min-height:44px;font:inherit;font-size:16px;color:#1f1238;background:#fff;border:3px solid #1f1238;border-radius:12px;padding:6px 12px}
.v-b{font:700 16px Figtree,system-ui,sans-serif;min-height:44px;border:0;border-radius:12px;padding:8px 16px;background:#1f1238;color:#fff;cursor:pointer}.v-b.s{background:#1f12381f;color:#1f1238}.v-cod{font:400 38px/1.1 "Lilita One",monospace;letter-spacing:.06em;background:#ffd84a;border:3px solid #1f1238;border-radius:14px;text-align:center;padding:12px!important}.v-f{display:flex;gap:8px;flex-wrap:wrap}.v-ta{display:block;width:100%;max-width:340px;height:auto;margin:0 auto 12px;border-radius:14px}.v-ta[hidden]{display:none}.v-bv{position:relative;display:grid;grid-template-columns:46px minmax(0,1fr);gap:12px;align-items:start;background:#fff;color:#1f1238;border:3px solid #1f1238;border-radius:16px;padding:10px 12px;margin:0 auto 10px;width:min(calc(100% - 24px),760px);box-sizing:border-box;font:500 15px/1.35 Figtree,system-ui,sans-serif;text-align:left}.v-bv svg{width:46px}.v-bv b{display:block;padding-right:34px;font-size:16px}.v-bv p{margin:2px 0 0;color:inherit;font-size:15px}.v-bv button{font:700 15px Figtree,system-ui,sans-serif;background:none;border:0;color:inherit;padding:6px 0 2px;min-height:32px;text-decoration:underline;cursor:pointer;box-shadow:none}.v-bv .x{position:absolute;right:3px;top:3px;min-height:40px;width:40px;padding:0;text-decoration:none;font-size:18px}.v-inv{position:fixed;z-index:55;left:50%;top:calc(var(--v-top,10px) + env(safe-area-inset-top,0px));transform:translateX(-50%);width:min(94vw,440px);display:grid;grid-template-columns:72px minmax(0,1fr);gap:12px;align-items:center;background:#fff;color:#1f1238;border:4px solid #1f1238;border-radius:20px;padding:12px 14px;font:500 16px/1.35 Figtree,system-ui,sans-serif;box-shadow:0 6px 0 #1f123855;box-sizing:border-box}.v-inv p{margin:0 0 10px;font-weight:700}.v-inv svg{width:72px}.v-inv a{text-decoration:none;display:inline-flex;align-items:center}`;
document.head.append(est);
let av=0;const aviso=(t,ms=4200)=>{document.querySelector('.v-aviso')?.remove();const e=nodo('div','v-aviso',t);e.setAttribute('role','status');(document.querySelector('dialog[open]')||document.body).append(e);clearTimeout(av);av=setTimeout(()=>e.remove(),ms)};

// ---------- sonido y vibración ----------
let son=lee('siete-vidas-sonido',true)!==false,A=null;
const tono=(f,d=.1,t=0,f2=f,ty='triangle',g=.07)=>{if(!son)return;try{A=A||new(window.AudioContext||webkitAudioContext)();if(A.state==='suspended')A.resume();const o=A.createOscillator(),v=A.createGain(),n=A.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f2,n+d);v.gain.setValueAtTime(g,n);v.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(v).connect(A.destination);o.start(n);o.stop(n+d)}catch{}};
const vibra=p=>{if(son)try{navigator.vibrate?.(p)}catch{}};
const fiesta=()=>[523,659,784,1047].forEach((f,i)=>tono(f,.2,i*.09));

// ---------- álbum ----------
const ALBUM={mora:{n:'Mora',m:'Ganale a Mora un partido de truco.',g:1,j:'truco'},tito:{n:'Tito',m:'Terminá 15 niveles de El puntito rojo.',g:15,j:'mudanza',u:'puntito'},pelusa:{n:'Pelusa',m:'Rompé 50 cosas en la mesada.',g:50,j:'mesada'},carbon:{n:'Carbón',m:'Sobreviví a la mañana 10 del desayuno.',g:1,j:'desayuno'},fideo:{n:'Fideo',m:'Resolvé 6 casos del atún sin ayuda.',g:6,j:'atun'},niebla:{n:'Niebla',m:'Terminá una siesta difícil o experta sin pistas, o una manta del 31 al 40 con tres estrellas.',g:1,j:'siesta'},noqui:{n:'Ñoqui',m:'Agarrá la lata en 20 niveles del salto.',g:20,j:'salto'}};
const van=c=>{const a=lee('siete-vidas-album',{})[c]||{};return Math.min(ALBUM[c].g,(a.k?.length||0)+(a.n||0))};
// clave: para no contar dos veces lo mismo. Sin clave, suma uno.
const avance=(c,clave,callado)=>{const a=lee('siete-vidas-album',{}),x=a[c]||(a[c]={}),L=ALBUM[c],antes=van(c);if(antes>=L.g)return;if(clave==null)x.n=(x.n||0)+1;else{x.k=x.k||[];if(x.k.includes(clave))return;x.k.push(clave)}pon('siete-vidas-album',a);if(van(c)>=L.g&&!callado){setTimeout(()=>{aviso(`¡${L.n} ya está en tu álbum! Pasá a verlo en la portada.`,6000);tono(880,.14);tono(1320,.25,.12);vibra([60,60,120])},900)}};

// ---------- sobrecitos y victorias ----------
// Cada partida ganada suma para la casa. La misma caja, caso o nivel paga completo una sola vez.
const gane=j=>lee('siete-vidas-gane',{})[j]||0;
const pierde=()=>{window.anotarVidas?.('p');invita()};
const premio=(n,clave)=>{window.anotarVidas?.('t');invita();const c=lee('siete-vidas-casa',{}),g=lee('siete-vidas-gane',{});c.v=c.v||[];const k=clave&&juego+':'+clave,rep=k&&c.v.includes(k);if(k&&!rep)c.v.push(k);const x=rep?1:n;c.s=(c.s||0)+x;if(!rep)g[juego]=(g[juego]||0)+1;pon('siete-vidas-casa',c);pon('siete-vidas-gane',g);setTimeout(()=>{if(!document.querySelector('.v-aviso'))aviso(`+${x} ${x>1?'sobrecitos':'sobrecito'} para la casa. Tenés ${c.s}.`,3200)},500)};

// ---------- desafíos ----------
const q=new URLSearchParams(location.search),rc=q.get('reto')||'',rv=q.get('r')||'';
const reto=/^[A-Z0-9]{2,20}$/.test(rc)&&/^\d{1,5}$/.test(rv)&&(juego!=='mudanza'||rc[0]==='P')?{c:rc,r:+rv}:null;
// Llegó por un enlace compartido: con una partida concreta (reto), con puntos a superar (p) o solo invitado.
const invitado=!!juego&&(!!reto||q.get('de')==='amigo'),meta=/^\d{1,6}$/.test(q.get('p')||'')?+q.get('p'):0;
if(q.has('reto')||q.has('de'))try{history.replaceState(null,'',location.pathname)}catch{}
// Puntito: décimas de segundo, más 10000 por florero roto.
const PU=r=>(r%10000/10).toFixed(1).replace('.',',')+' segundos'+(r<10000?' sin romper nada':r<20000?' y un florero':` y ${r/10000|0} floreros`);
const RES={siesta:r=>`en ${r/60|0}:${String(r%60).padStart(2,'0')}`,atun:r=>r?`con ${r} entre ayudas y errores`:'sin ayudas ni errores',mudanza:r=>`en ${PU(r)}`,salto:r=>`en ${r} ${r>1?'saltos':'salto'}`};
const comparo=(c,v)=>!reto||reto.c!==c?'':` Te desafiaron ${RES[juego](reto.r,reto.c)}: ${v<reto.r?'¡ganaste!':v===reto.r?'empate.':'esta vez ganó la otra persona.'}`;
const desafiar=(b,_,c,v)=>{const g={siesta:'niebla',atun:'fideo',mudanza:'tito',salto:'noqui'}[juego],nv=c[0]==='H'?'La partida del día':/^N\d+$/.test(c)?'Manta '+c.slice(1):/^P\d+$/.test(c)?'Nivel '+c.slice(1):({atun:'Caso ',salto:'Nivel '}[juego]&&/^C\d+$/.test(c)?{atun:'Caso ',salto:'Nivel '}[juego]+(+c.slice(1)+1):'Partida '+c);tarjeta({gato:g,grande:GR[juego](v,c),linea:document.title,nota:nv,texto:`${document.title}: lo resolví ${RES[juego](v,c)}. ¿Te animás a la misma partida?`,url:`${location.origin}${location.pathname}?reto=${c}&r=${v}`})};
const GR={siesta:r=>`${r/60|0}:${String(r%60).padStart(2,'0')}`,atun:r=>r?`${r} ${r>1?'fallas':'falla'}`:'Sin fallas',mudanza:r=>(r%10000/10).toFixed(1).replace('.',',')+' s',salto:r=>`${r} ${r>1?'saltos':'salto'}`};

// ---------- tarjeta para compartir ----------
// Se dibuja en el navegador: no se sube ninguna imagen a ningún lado.
const FONDO={siesta:'#ffc940',truco:'#5cc4c4',mesada:'#8fd0f5',mudanza:'#ff9478',atun:'#ff94b5',desayuno:'#ffa94d',salto:'#ff7d6e'};
async function dibuja({gato,grande,linea,nota}){try{await Promise.all([document.fonts.load('400 90px "Lilita One"'),document.fonts.load('700 40px Figtree')])}catch{}
  const G=window.Gatos,T='#1f1238',q=gato==='mio'?G.mio():gato,z=nodo('canvas');z.width=z.height=1080;const c=z.getContext('2d');c.fillStyle=FONDO[juego]||'#b7a4f7';c.fillRect(0,0,1080,1080);
  c.fillStyle='#ffffff38';for(let i=0;i<9;i++)for(let k=0;k<9;k++)if((i+k)%2){const x=i*135,y=k*135;c.beginPath();c.ellipse(x,y+9,17,13,0,0,7);for(const a of[-17,0,17]){c.moveTo(x+a+7,y-13);c.ellipse(x+a,y-13+Math.abs(a)*.3,7,9,0,0,7)}c.fill()}
  c.fillStyle='#fff';c.strokeStyle=T;c.lineWidth=12;c.beginPath();c.roundRect(60,560,960,400,56);c.fill();c.stroke();
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -196 220 200" width="880" height="800">${G.sentado(q,'feliz',G.fecha()?.g||'')}</svg>`,im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();c.drawImage(im,236,16,611,556);
  c.textAlign='center';c.textBaseline='alphabetic';const t=(x,y,f,z0,max,col=T)=>{let k=z0;do{c.font=f.replace('#',k);k-=4}while(c.measureText(x).width>max&&k>20);c.fillStyle=col;c.fillText(x,540,y)};
  t(nota,642,'700 #px Figtree,sans-serif',42,860,'#5b4a86');t(grande,798,'400 #px "Lilita One",sans-serif',168,860);t(linea,892,'700 #px Figtree,sans-serif',48,860);
  t('Siete vidas, juegos de gatos',1030,'400 #px "Lilita One",sans-serif',46,900);return new Promise((s,n)=>z.toBlob(b=>b?s(b):n(),'image/png'))}
async function tarjeta(o){const url=o.url||`${location.origin}${location.pathname}?de=amigo${o.p?'&p='+o.p:''}`,text=o.texto+' '+url,d=caja('Para compartir'),im=nodo('img'),f=nodo('div','v-f'),p=nodo('p','','Dibujando…');im.alt=`${o.nota}. ${o.grande}. ${o.linea}`;im.hidden=true;im.className='v-ta';d.append(im,p,f);const ce=nodo('button','v-b s','Cerrar');ce.onclick=()=>d.close();
  const li=nodo('button','v-b s','Copiar enlace');li.onclick=async()=>{try{await navigator.clipboard.writeText(text);aviso('Copiado. Pegalo donde quieras.')}catch{p.textContent=url}};f.append(li,ce);d.showModal();
  let b;try{b=await dibuja(o)}catch{p.textContent='No pude dibujar la imagen, pero el enlace anda igual.';return}if(!d.isConnected)return;
  const u=URL.createObjectURL(b),file=new File([b],'siete-vidas.png',{type:'image/png'});d.addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(u),5000));im.src=u;im.hidden=false;p.textContent=o.url?'Con el enlace juegan exactamente la misma partida.':'Mandá la imagen con el enlace para que jueguen.';
  const m=nodo('button','v-b');if(navigator.canShare?.({files:[file]})&&matchMedia('(pointer:coarse)').matches){m.textContent='Compartir';m.onclick=async()=>{try{await navigator.share({files:[file],text})}catch(e){if(e.name!=='AbortError')p.textContent='Este navegador no la quiso mandar. Mantené apretada la imagen para guardarla.'}}}
  else{m.textContent='Descargar imagen';m.onclick=()=>{const a=nodo('a');a.href=u;a.download='siete-vidas.png';a.click()}}f.prepend(m)}

// ---------- bienvenida a quien llega por un enlace ----------
// Una frase y a jugar. Las reglas completas quedan en su botón.
const FRASE={siesta:'Acostá un gato por fila, por columna y por color, sin que se toquen. Si se duerme, está bien.',truco:'Tocá una carta para jugarla. Quien gana dos de tres se lleva la mano. Se puede mentir.',mesada:'',mudanza:'Tu dedo es el láser. Llevá a los gatos hasta la cama: con el puntito cerca caminan, lejos corren y rompen todo.',atun:'Un gato robó la comida y uno solo miente. Interrogalos, mirá las pistas y acusá.',desayuno:'Arrastrá cada gato hasta el plato que pide, antes de que maúlle. Al tercer maullido, perdés.',salto:'Arrastrá hacia donde querés saltar y soltá. Hay que llegar arriba de la heladera.'};
if(invitado)addEventListener('DOMContentLoaded',()=>{const n=document.querySelector('.casa');if(!n)return;const e=nodo('section','v-bv'),t=nodo('div'),x=nodo('button','','✕'),r=nodo('button','','Ver las reglas');
  t.append(nodo('b','',reto?`Te desafiaron: lo resolvieron ${RES[juego](reto.r,reto.c)}. ¿Te animás?`:meta?`Te desafiaron a pasar los ${meta.toLocaleString('es-AR')} puntos.`:'Te invitaron a jugar.'),...(FRASE[juego]?[nodo('p','',FRASE[juego])]:[]),r);r.onclick=()=>window.Vidas.reglas?.();x.setAttribute('aria-label','Cerrar');x.className='x';x.onclick=()=>e.remove();
  if(window.Gatos)e.insertAdjacentHTML('afterbegin',`<svg viewBox="-48 -50 96 92" aria-hidden="true">${Gatos.cabeza({siesta:'niebla',truco:'mora',mesada:'pelusa',mudanza:'tito',atun:'fideo',desayuno:'carbon',salto:'noqui'}[juego],'')}</svg>`);e.append(t,x);n.after(e);
  addEventListener('partida',()=>{pon('siete-vidas-reglas-'+juego,1);if(juego==='mesada'||juego==='desayuno')e.remove()})});

// ---------- invitaciones ----------
// Cada tres partidas terminadas, un gato te cuenta de un juego que probaste poco.
const INV={siesta:['niebla','Niebla dice que hay una manta y siete lugares justos. Le falta alguien que la entienda.'],truco:['mora','Mora te vio jugar. Dice que al truco no le ganás.'],mesada:['pelusa','Pelusa vio una taza cerca del borde. Necesita un cómplice.'],mudanza:['tito','Tito jura que no le interesa el puntito rojo. Lo está mirando fijo.'],atun:['fideo','¡Falta una lata de atún! ¡Fideo jura que no fue él!'],desayuno:['carbon','Son las siete, dice Carbón, y nadie sirvió el desayuno.'],salto:['noqui','Ñoqui lleva ciento doce saltos a la heladera. Dice que con vos llega.']};
let fin=0,iv=0;const calla=()=>{clearTimeout(iv);document.querySelector('.v-inv')?.remove()};
function invita(){if(!juego||!window.Gatos||++fin%3)return;const j=lee('siete-vidas-jugados',{}),g=lee('siete-vidas-gane',{}),h=new Date().toDateString(),y=lee('siete-vidas-invito',{}),L=Object.keys(INV).filter(k=>k!==juego&&y[k]!==h&&(k==='mudanza'?!lee('puntito-gatos-1',0):Math.max(j[k]||0,g[k]||0)<3)).sort((a,b)=>Math.max(j[a]||0,g[a]||0)-Math.max(j[b]||0,g[b]||0)||Math.random()-.5);if(!L.length)return;calla();iv=setTimeout(()=>muestra(L[0],h),4300)}
function muestra(k,h){if(document.querySelector('dialog[open]')){iv=setTimeout(()=>muestra(k,h),3000);return}const y=lee('siete-vidas-invito',{});y[k]=h;pon('siete-vidas-invito',y);document.querySelector('.v-aviso')?.remove();
  const e=nodo('div','v-inv'),a=nodo('a','v-b','Ir'),x=nodo('button','v-b s','Ahora no');e.setAttribute('role','status');e.insertAdjacentHTML('afterbegin',`<svg viewBox="-48 -50 96 92" aria-hidden="true">${Gatos.cabeza(INV[k][0],'')}</svg>`);const t=nodo('div');t.append(nodo('p','',INV[k][1]));const f=nodo('div','v-f');a.href=`/${k==='mudanza'?'puntito':k}/`;x.onclick=calla;f.append(a,x);t.append(f);e.append(t);document.body.append(e);tono(660,.08);tono(880,.1,.09);iv=setTimeout(calla,14000)}
addEventListener('partida',calla);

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
// Tabla del Puntito: suma de los mejores tiempos de los diez niveles de un mundo, en décimas.
const reloj=d=>`${d/600|0}:${String((d/10|0)%60).padStart(2,'0')},${d%10}`;
async function tiempos(mundo,nombre,mias){const d=caja(`Los más rápidos: ${nombre}`),cu=nodo('div'),pie=nodo('div','v-f'),ce=nodo('button','v-b s','Cerrar');ce.onclick=()=>d.close();pie.append(ce);d.append(cu);
  const pinta=async()=>{cu.replaceChildren(nodo('p','','Buscando la tabla…'));let L;try{L=await red()('ver_tiempos',{p_mundo:mundo})}catch{cu.replaceChildren(nodo('p','','Sin conexión no se puede ver la tabla.'));return null}
    const o=nodo('ol');for(const r of L){const l=nodo('li',r.mio?'yo':'');l.append(nodo('span','',r.puesto),nodo('span','',r.apodo),nodo('span','',reloj(r.decimas)));o.append(l)}cu.replaceChildren(L.length?o:nodo('p','','Todavía no hay nadie. El primer puesto está libre.'));return L};
  d.showModal();const L=await pinta(),yo=L?.find(r=>r.mio)?.decimas;
  if(L&&!mias)cu.after(nodo('p','','Terminá los diez niveles de este mundo y entrás en la tabla. Se suman tus mejores tiempos, y cada florero roto agrega 10 segundos.'));
  else if(L&&(!yo||mias<yo)){const p=nodo('p','',`Tu total es ${reloj(mias)}. Poné un apodo y entrás en la tabla. Lo va a ver todo el mundo, así que mejor no uses tu nombre completo.`),f=nodo('form'),i=nodo('input'),b=nodo('button','v-b','Guardar');i.maxLength=14;i.minLength=2;i.required=true;i.placeholder='Tu apodo';i.autocomplete='off';i.setAttribute('aria-label','Apodo');i.value=lee('siete-vidas-apodo','');f.append(i,b);cu.after(p,f);
    f.onsubmit=async e=>{e.preventDefault();b.disabled=true;let r;try{r=await red()('guardar_tiempo',{p_mundo:mundo,p_apodo:i.value,p_decimas:mias})}catch{r='red'}
      if(r==='ok'){pon('siete-vidas-apodo',i.value);p.remove();f.remove();fiesta();pinta();return}b.disabled=false;p.textContent={apodo:'Ese apodo no va. Usá de 2 a 14 letras o números, sin malas palabras.',red:'No hay conexión. Probá de nuevo.',faltan:'Algunos niveles los jugaste sin conexión y no quedaron registrados. Volvé a pasarlos con internet y probá de nuevo.'}[r]||'Ese tiempo no se puede guardar.'}}
  d.append(pie)}

// ---------- llevarse el progreso ----------
const MIAS=/^(siete-vidas-(jugador|sonido|album|casa|gane|mi-gato|apodo|ultimo|jugados|reglas-[a-z]+)|(siesta|puntito|mudanza|liquidos|mananas|atun|desayuno|salto)-gatos-1|gato-mesada-1)$/;
const junta=()=>{const d={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(MIAS.test(k))d[k]=localStorage.getItem(k)}}catch{}return d};
const ERRC='No hay conexión. Probá de nuevo en un rato.';
function llevar(){const d=caja('Llevate tu progreso'),p=nodo('p','','Te doy un código para seguir en otro teléfono o compu: la casa, tu gato, el álbum y los niveles. Dura 7 días.'),r=nodo('div'),f=nodo('div','v-f'),b=nodo('button','v-b','Crear mi código'),h=nodo('p','','¿Ya tenés uno?');h.style.margin='18px 0 6px';
  b.onclick=async()=>{b.disabled=true;let c;try{c=await red()('guardar_progreso',{p_datos:junta()})}catch{}b.disabled=false;if(!c){r.textContent=ERRC;return}r.replaceChildren();const g=nodo('p','v-cod',c.slice(0,4)+' '+c.slice(4)),w=nodo('p','','Es como una llave: quien lo tenga puede copiar tu partida. Mandátelo solo a vos.'),s=nodo('button','v-b s','Mandar enlace');s.onclick=async()=>{const url=`${location.origin}/?codigo=${c}`;if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:'Mi progreso en Siete vidas',url})}catch{}}else try{await navigator.clipboard.writeText(url);aviso('Enlace copiado.')}catch{w.textContent=url}};s.style.marginBottom='10px';r.append(g,w,s);b.textContent='Crear otro'};
  const q=nodo('form'),i=nodo('input'),o=nodo('button','v-b','Traer');i.placeholder='Código de 8 letras';i.setAttribute('aria-label','Código');i.autocomplete='off';i.maxLength=9;i.style.textTransform='uppercase';q.append(i,o);q.onsubmit=e=>{e.preventDefault();d.close();traer(i.value)};
  const ce=nodo('button','v-b s','Cerrar');ce.onclick=()=>d.close();f.append(b,ce);d.append(p,r,f,h,q);d.showModal()}
async function traer(t){const c=String(t).toUpperCase().replace(/[^A-Z0-9]/g,''),d=caja('Traer tu progreso'),p=nodo('p','','Buscando…'),f=nodo('div','v-f'),x=nodo('button','v-b s','Cerrar');x.onclick=()=>d.close();f.append(x);d.append(p,f);d.showModal();let g;try{g=await red()('traer_progreso',{p_codigo:c,p_jugador:undefined})}catch{p.textContent=ERRC;return}
  const ks=g&&Object.keys(g).filter(k=>MIAS.test(k)&&typeof g[k]==='string'&&g[k].length<60000);if(!ks?.length){p.textContent='Ese código no existe o ya venció. Fijate que tenga ocho letras o números.';return}
  const v=k=>{try{return JSON.parse(g[k])}catch{return null}},ca=v('siete-vidas-casa')||{},ga=v('siete-vidas-gane')||{},w=Object.values(ga).reduce((a,b)=>a+(+b||0),0),m=v('siete-vidas-mi-gato');
  p.textContent=`Encontré una partida con ${+ca.s||0} ${+ca.s===1?'sobrecito':'sobrecitos'}, ${ca.c?.length||0} ${ca.c?.length===1?'cosa':'cosas'} en la casa y ${w} ${w===1?'victoria':'victorias'}${m?.n?`. También viene ${String(m.n).slice(0,14)}`:''}. Va a reemplazar lo que hay en este aparato.`;
  const b=nodo('button','v-b','Reemplazar');b.onclick=()=>{try{for(const k of Object.keys(junta()))localStorage.removeItem(k);for(const k of ks)localStorage.setItem(k,g[k]);location.href='/'}catch{p.textContent='Este navegador no me deja guardar datos.'}};f.prepend(b)}

// ---------- barra de cada juego ----------
addEventListener('DOMContentLoaded',()=>{const n=$('v-bot');if(!n)return;const s=nodo('button','v-n'),t=()=>{s.textContent='Sonido: '+(son?'sí':'no');s.setAttribute('aria-pressed',son)};s.onclick=()=>{son=!son;pon('siete-vidas-sonido',son);t();tono(600)};t();if(CON[juego]){const r=nodo('button','v-n','Récords');r.onclick=()=>record(0);n.append(r)}n.append(s)});
window.Vidas={invitado,tarjeta,premio,pierde,llevar,traer,gane,lee,pon,caja,nodo,get sonido(){return son},tono,vibra,fiesta,avance,van,ALBUM,reto,comparo,desafiar,sesion,record,tiempos,reloj,aviso};
if('serviceWorker'in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
}
