// Cuenta partidas. Cada navegador tiene un número al azar: no guarda nombres ni datos personales.
// La clave es pública a propósito: solo permite sumar una partida y leer los totales.
{
// Si algo se rompe, avisa qué falló y en qué navegador. Nada de quién juega. Si el juego ni siquiera arrancó, ofrece reintentar.
const falla=[];let mandados=0;const nave=()=>{const u=navigator.userAgent,b=/(Firefox|Edg|OPR|SamsungBrowser|CriOS|Chrome|Version)\/(\d+)/.exec(u.replace(/Chrome\/\d+(?=.*(Edg|OPR|SamsungBrowser)\/)/,''))||[];return`${({Version:'Safari',Edg:'Edge',OPR:'Opera',CriOS:'Chrome iOS',SamsungBrowser:'Samsung'}[b[1]]||b[1]||'Otro')} ${b[2]||''}, ${/Android/.test(u)?'Android':/iPhone|iPad/.test(u)?'iOS':/Windows/.test(u)?'Windows':/Mac/.test(u)?'Mac':'otro'}`};
const avisaError=(t,d,g)=>{t=String(t||'').slice(0,200);d=/-extension:/.test(d)?'extensión del navegador':String(d||'').replace(location.origin,'').replace(/\?[^:]*/,'').slice(0,80);if(!t||falla.includes(t+d)||mandados>3)return;falla.push(t+d);mandados++;window.pedirVidas('anotar_error',{p_jugador:undefined,p_pagina:location.pathname.slice(0,24),p_texto:t,p_donde:d,p_nav:nave(),p_grave:!!g}).catch(()=>{})};
addEventListener('error',e=>{if(e.target!==window&&e.target?.src){if(e.target.tagName==='SCRIPT')avisaError('No cargó un archivo',e.target.src)}else if(e.message&&e.message!=='Script error.'&&!/ResizeObserver/.test(e.message))avisaError(e.message,`${e.filename||''}:${e.lineno||0}`)},true);
addEventListener('load',()=>setTimeout(()=>{if(window.arranco||document.getElementById('no-anda'))return;avisaError('No arrancó',falla[0]||'',1);document.querySelectorAll('dialog[open]').forEach(x=>x.close());const d=document.createElement('div');d.id='no-anda';d.setAttribute('role','alert');d.style.cssText='position:fixed;inset:auto 0 0 0;margin:auto;bottom:24px;z-index:99;width:min(92vw,460px);background:#fff;color:#1f1238;border:4px solid #1f1238;border-radius:20px;padding:18px 20px;font:500 16px/1.45 Figtree,system-ui,sans-serif;box-shadow:0 8px 0 #1f123855';d.innerHTML='<b style="font-size:20px">Esto no arrancó. Fue Pelusa.</b><p style="margin:8px 0 14px">Probá cargarlo de nuevo. Si sigue igual, puede ser un bloqueador de anuncios: pausalo en esta página, que acá no hay publicidad.</p><button style="font:700 16px Figtree,system-ui,sans-serif;min-height:44px;border:0;border-radius:12px;padding:8px 18px;background:#1f1238;color:#fff;cursor:pointer">Cargar de nuevo</button>';d.lastChild.onclick=async()=>{try{for(const k of await caches.keys())await caches.delete(k)}catch{}location.reload()};document.body.append(d)},1500));
const URL_='https://mfypascoqaexiybprpav.supabase.co/rest/v1/rpc/',CLAVE='sb_publishable_h572KAxygK2Zsx8ITvuKkQ_fi0FrFG_';
const local=/^(localhost|127\.|\[::1\])/.test(location.hostname),juego=document.currentScript.dataset.juego||'';
const nuevo=()=>{const b=crypto.getRandomValues(new Uint8Array(16));b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');return h.replace(/^(.{8})(.{4})(.{4})(.{4})/,'$1-$2-$3-$4-')};
let yo;try{yo=localStorage.getItem('siete-vidas-jugador');if(!/^[0-9a-f-]{36}$/.test(yo||''))localStorage.setItem('siete-vidas-jugador',yo=nuevo())}catch{yo=yo||nuevo()}
const pedir=(f,d)=>fetch(URL_+f,{method:'POST',keepalive:true,headers:{apikey:CLAVE,'Content-Type':'application/json'},body:JSON.stringify(d)}).then(r=>{if(!r.ok)throw Error(r.status);return r.status===204?null:r.json()});
window.pedirVidas=(f,d)=>local&&!window.contarLocal?Promise.reject(Error('local')):pedir(f,{p_jugador:yo,...d});
// Truco online: el servidor reparte y manda a cada jugador solo lo que puede ver.
const red=!local||window.contarLocal;
window.mesaVidas=o=>red?fetch(URL_.replace('rest/v1/rpc/','functions/v1/truco'),{method:'POST',headers:{apikey:CLAVE,'Content-Type':'application/json'},body:JSON.stringify({jugador:yo,...o})}).then(async r=>({st:r.status,...await r.json()})):Promise.reject(Error('local'));
window.pulsoMesa=id=>pedir('mesa_pulso',{p_id:id,p_jugador:yo}).then(r=>r?.[0]||null);
// Canal en vivo entre dos navegadores. Lo que se manda no se guarda en ningún lado.
window.canalVidas=(sala,recibe,estado)=>{let w=null,n=0,listo=false,vivo=true,late=0,esp=800;const tema='realtime:'+sala,pone=(t,e,p)=>{if(w?.readyState===1)w.send(JSON.stringify({topic:t,event:e,payload:p,ref:String(++n),join_ref:t===tema?'1':null}))};
  const abre=()=>{if(!vivo)return;estado(false);w=new WebSocket(URL_.replace('https','wss').replace('rest/v1/rpc/','realtime/v1/websocket')+'?apikey='+CLAVE+'&vsn=1.0.0');w.onopen=()=>{n=0;w.send(JSON.stringify({topic:tema,event:'phx_join',payload:{config:{broadcast:{ack:false,self:false},presence:{key:''},postgres_changes:[],private:false}},ref:'1',join_ref:'1'}));n=1;clearInterval(late);late=setInterval(()=>pone('phoenix','heartbeat',{}),25000)};
    w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch{return}if(m.topic!==tema)return;if(m.event==='phx_reply'&&m.ref==='1'){listo=m.payload?.status==='ok';if(listo){esp=800;estado(true)}else w.close()}else if(m.event==='broadcast')recibe(m.payload?.payload);else if(m.event==='phx_error'||m.event==='phx_close')w.close()};
    w.onclose=()=>{listo=false;clearInterval(late);if(vivo)setTimeout(abre,esp=Math.min(8000,esp*1.6))}};
  if(red)abre();else estado(false);return{manda:p=>{if(listo)pone(tema,'broadcast',{type:'broadcast',event:'d',payload:p})},corta(){vivo=false;w?.close()}}};
window.partidas=async()=>{const[juegos,jugadores]=await Promise.all([pedir('resumen_partidas',{p_jugador:yo}),pedir('total_jugadores',{})]);return{juegos,jugadores}};
if(juego){
  let total=null,mias=0;const N=x=>x.toLocaleString('es-AR');
  const ver=()=>{const e=document.getElementById('partidas');if(e&&total!==null)e.textContent=`${N(total)} ${total===1?'partida':'partidas'} en total, ${mias?N(mias)+(mias===1?' tuya':' tuyas'):'ninguna tuya'}`};
  const leer=()=>window.partidas().then(({juegos})=>{const j=juegos.find(x=>x.juego===juego);if(j){total=j.total;mias=j.mias;ver()}}).catch(()=>{});
  leer();
  // Los juegos llaman a partida() con la primera jugada. En una computadora local no se cuenta.
  // nivel: letras y números. Sirve para saber dónde se traba la gente y para ofrecer «seguí donde estabas».
  let niv='';try{const u=JSON.parse(localStorage.getItem('siete-vidas-ultimo'));if(u?.j===juego)niv=u.n||''}catch{} // partida retomada
  window.anotarVidas=q=>{if(niv&&(!local||window.contarLocal))pedir('anotar',{p_juego:juego,p_jugador:yo,p_nivel:niv,p_que:q}).catch(()=>{})};
  const ultimo=(n,t)=>{niv=n;try{localStorage.setItem('siete-vidas-ultimo',JSON.stringify({j:juego,t,n}))}catch{}};
  window.retoma=ultimo; // sigue una partida guardada: no se cuenta otra vez
  window.partida=(n='Libre',t='')=>{ultimo(n,t);dispatchEvent(new Event('partida'));try{const j=JSON.parse(localStorage.getItem('siete-vidas-jugados')||'{}');j[juego]=(j[juego]||0)+1;localStorage.setItem('siete-vidas-jugados',JSON.stringify(j))}catch{}anotarVidas('e');if(!local||window.contarLocal)pedir('sumar_partida',{p_juego:juego,p_jugador:yo}).then(leer).catch(()=>{})};
}
}
