// Reglas del truco. Es la misma lógica que usa la página (truco/index.html).
const azar = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
// Carta: {n,s}. s: 0 espadas, 1 bastos, 2 oros, 3 copas. Jugadores: 0 persona, 1 gato.
const DECK=[0,1,2,3].flatMap(s=>[1,2,3,4,5,6,7,10,11,12].map(n=>({n,s})));
const pow=c=>c.n===1?[14,13,8,8][c.s]:c.n===7?[12,4,11,4][c.s]:{3:10,2:9,12:7,11:6,10:5,6:3,5:2,4:1}[c.n];
const ev=c=>c.n>9?0:c.n;
function envPts(h){let m=0;for(let i=0;i<3;i++){m=Math.max(m,ev(h[i]));for(let j=0;j<i;j++)if(h[i].s===h[j].s)m=Math.max(m,20+ev(h[i])+ev(h[j]))}return m}
function deal(a,k=a.length){a=a.slice();for(let i=0;i<k;i++){const j=i+azar()*(a.length-i)|0;[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,k)}
function handWinner(r,mano){const[a,b,c]=r;if(r.length<2)return null;if(r.length===2)return a===2?(b===2?null:b):b===2||a===b?a:null;return c!==2?c:a!==2?a:mano}
const newGame=target=>newHand({score:[0,0],target,mano:azar()<.5?0:1,winner:null});
function newHand(s){const d=deal(DECK,6);s.hands=[d.slice(0,3),d.slice(3)];s.orig=[d.slice(0,3),d.slice(3)];s.played=[[],[]];s.rounds=[];s.turn=s.mano;
  s.env={st:'no',chain:[],by:0,said:[null,null]};s.tr={lvl:0,ask:0,by:0,own:null};s.over=null;return s}
const actor=s=>s.env.st==='ask'?1-s.env.by:s.tr.ask?1-s.tr.by:s.turn;
const canEnv=(s,p)=>s.env.st==='no'&&!s.tr.lvl&&s.tr.ask<2&&!s.played[p].length&&!s.rounds.length;
const EV={envido:2,real:3};
function envVal(s,ok){const c=ok?s.env.chain:s.env.chain.slice(0,-1);if(ok&&c.includes('falta'))return s.target-Math.max(...s.score);return c.reduce((a,x)=>a+EV[x],0)||1}
function legal(s){if(s.over||s.winner!==null)return[];const p=actor(s),o=[];
  if(s.env.st==='ask'){const c=s.env.chain;o.push('quiero','no');if(c.length===1&&c[0]==='envido')o.push('envido');if(!c.includes('real')&&!c.includes('falta'))o.push('real');if(!c.includes('falta'))o.push('falta');return o}
  if(s.tr.ask){o.push('quiero','no');if(s.tr.ask<3)o.push('truco');if(canEnv(s,p))o.push('envido','real','falta');return o}
  s.hands[p].forEach((_,i)=>o.push('c'+i));if(canEnv(s,p))o.push('envido','real','falta');if(s.tr.lvl<3&&(s.tr.own===null||s.tr.own===p))o.push('truco');o.push('mazo');return o}
function add(s,p,n){s.score[p]=Math.min(s.target,s.score[p]+n);if(s.score[p]>=s.target)s.winner=p}
function end(s,p,n,why){add(s,p,n);s.over={p,n,why}}
// Aplica una jugada y devuelve lo que se dijo: [[jugador, texto], …]
function act(s,m){const p=actor(s),q=1-p,T=['','Truco','Quiero retruco','Quiero vale cuatro'];
  if(m[0]==='c'){const c=s.hands[p].splice(+m[1],1)[0];s.played[p].push(c);const r=s.rounds.length;
    if(s.played[q].length>r){const a=pow(s.played[0][r]),b=pow(s.played[1][r]),w=a>b?0:b>a?1:2;s.rounds.push(w);s.turn=w===2?s.mano:w;const h=handWinner(s.rounds,s.mano);if(h!==null)end(s,h,s.tr.lvl+1,'')}else s.turn=q;return[]}
  if(m==='mazo'){end(s,q,s.tr.lvl+1,'mazo');return[[p,'Me voy al mazo']]}
  if(m==='envido'||m==='real'||m==='falta'){const pre=s.tr.ask&&s.env.st==='no'?'El envido está primero. ':'';s.env.st='ask';s.env.chain.push(m);s.env.by=p;return[[p,pre+{envido:'¡Envido!',real:'¡Real envido!',falta:'¡Falta envido!'}[m]]]}
  if(m==='truco'){const n=(s.tr.ask||s.tr.lvl)+1;if(s.tr.ask){s.tr.lvl=s.tr.ask;s.env.st==='no'&&(s.env.st='fin')}s.tr.ask=n;s.tr.by=p;return[[p,(n>1?'¡':'¡')+T[n]+'!']]}
  if(s.env.st==='ask'){s.env.st='fin';if(m==='no'){const v=envVal(s,false);s.env.res={p:q,n:v};add(s,q,v);return[[p,'No quiero']]}
    const v=envVal(s,true),e=s.orig.map(envPts),a=s.mano,b=1-a,w=e[b]>e[a]?b:a;s.env.said[a]=e[a];if(w===b)s.env.said[b]=e[b];s.env.res={p:w,n:v};add(s,w,v);
    return[[p,'Quiero'],[a,e[a]+' de mano'],[b,w===b?e[b]+' son mejores':'Son buenas']]}
  if(m==='no'){const n=s.tr.ask;s.tr.ask=0;end(s,q,n,'no');return[[p,'No quiero']]}
  s.tr.lvl=s.tr.ask;s.tr.ask=0;s.tr.own=p;if(s.env.st==='no')s.env.st='fin';return[[p,'¡Quiero!']]}
export { newGame, newHand, act, legal, actor, handWinner, envPts, pow };
