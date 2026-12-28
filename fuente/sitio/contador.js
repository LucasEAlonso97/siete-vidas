// Cuenta partidas. Cada navegador tiene un número al azar: no guarda nombres ni datos personales.
// La clave es pública a propósito: solo permite sumar una partida y leer los totales.
{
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
