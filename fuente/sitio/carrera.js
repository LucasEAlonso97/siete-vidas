// Correr contra la partida grabada de otra persona. Se abre con ?corre=CODIGO y no hace falta que estén los dos a la vez.
{
const V=window.Vidas,juego=document.currentScript.dataset.juego,q=(new URLSearchParams(location.search).get('corre')||'').toUpperCase(),N=V.nodo,red=()=>window.pedirVidas,C=window.Carrera={r:null};
const nom=()=>String(V.lee('siete-vidas-apodo','')||'').slice(0,14),limpio=x=>String(x??'').replace(/[^\p{L}\p{N} ._-]/gu,'').trim().slice(0,14);
C.quien=()=>C.r?C.r.mio?'tu otra partida':C.r.apodo||'tu amigo':'';
// Guarda la partida y devuelve el enlace. Sin conexión devuelve null y se comparte el enlace de siempre.
C.dejar=async(nivel,marca,datos)=>{try{const c=await Promise.race([red()('dejar_fantasma',{p_juego:juego,p_nivel:nivel,p_apodo:nom(),p_marca:marca,p_datos:datos}),new Promise((_,n)=>setTimeout(n,6000))]);return c?`${location.origin}${location.pathname}?corre=${c}`:null}catch{return null}};
// Qué decir al ganar, y le avisa a quien mandó el enlace.
C.termine=(nivel,m)=>{const r=C.r;if(!r||r.nivel!==nivel)return'';if(!r.mio)red()?.('correr_fantasma',{p_codigo:r.codigo,p_apodo:nom(),p_marca:m}).catch(()=>{});const g=m<r.marca,Q=C.quien();if(g)r.vencido=1;return` ${m===r.marca?`Empataste con ${Q}. Nadie lo puede creer.`:g?`¡Le ganaste a ${Q}! Había hecho ${V.marcas(juego,r.marca)}.`:`${Q[0].toUpperCase()+Q.slice(1)} sigue adelante: ${V.marcas(juego,r.marca)}.`}`};
C.pideApodo=d=>{const l=N('label','','Tu apodo, si querés que sepa quién sos'),i=N('input');i.maxLength=14;i.autocomplete='off';i.value=nom();i.style.cssText='display:block;margin:6px 0 14px';l.append(i);d.append(l);return()=>V.pon('siete-vidas-apodo',limpio(i.value))};
// j: {regla, lee(datos) → la grabación o null, empieza(r)}.
C.juego=j=>{if(!/^[A-Z2-9]{8}$/.test(q))return;try{history.replaceState(null,'',location.pathname)}catch{}
  const va=async()=>{const d=V.caja('Una carrera'),p=N('p','','Buscando la partida…'),f=N('div','v-f'),x=N('button','v-b s','Ahora no');x.onclick=()=>d.close();f.append(x);d.append(p,f);d.showModal();let r;try{r=await red()('ver_fantasma',{p_codigo:q})}catch{p.textContent='No hay conexión. Probá abrir el enlace de nuevo en un rato.';return}
    const datos=r&&r.juego===juego&&/^[NP]\d{1,2}$/.test(r.nivel)&&typeof r.datos==='string'?j.lee(r.datos,r.nivel):null;if(!datos){p.textContent='Esta partida ya no está. Duran noventa días. Igual podés jugar.';x.textContent='Jugar';return}
    r={codigo:q,nivel:r.nivel,apodo:limpio(r.apodo),marca:r.marca|0,mio:!!r.mio,datos};const Q=r.apodo||'Alguien';d.firstChild.textContent=r.mio?'Esta partida es tuya':`${Q} te dejó su partida`;
    p.textContent=`Nivel ${r.nivel.slice(1)}. ${r.mio?'La hiciste':'La hizo'} en ${V.marcas(juego,r.marca)}. ${r.mio?'Mandale el enlace a alguien, o corré contra vos.':'Su gato corre con vos, medio transparente. ¿Le ganás?'} ${j.regla}`;
    const ap=r.mio?null:C.pideApodo(d),b=N('button','v-b','Correr');if(ap)f.before(d.lastChild);b.onclick=()=>{ap?.();V.pon('siete-vidas-reglas-'+juego,1);d.close();C.r=r;j.empieza(r)};f.prepend(b);b.focus()};
  document.readyState==='loading'?addEventListener('DOMContentLoaded',va):va()};
}
