// Lógica de las mesas, separada de la base para poder probarla.
import { newGame, newHand, act, legal, actor } from "./motor.js";
const LETRAS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/, COLOR = /^#[0-9a-f]{6}$/;
const FRASES = 8, ESPERA = 90;
const codigo = () => [...crypto.getRandomValues(new Uint8Array(6))].map((x) => LETRAS[x % 32]).join("");
const MAL = /(put[oa]|mierd|pelotud|bolud|conch|pij[ao]|verga|cul[oi]ad|forr[oa]|trol[oa]|negr[oa]|nazi|hitler|fuck|shit|nigg|cunt|rape|viol[ao])/;
function apodo(x) {
  const a = String(x ?? "").replace(/\s+/g, " ").trim();
  const llano = a.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[ ._-]/g, "").replace(/[013457]/g, (c) => ({ 0: "o", 1: "i", 3: "e", 4: "a", 5: "s", 7: "t" })[c]);
  return /^[\p{L}\p{N} ._-]{2,14}$/u.test(a) && /[\p{L}\p{N}]/u.test(a) && !MAL.test(llano) ? a : null;
}
// gato: un número del 0 al 6, o los colores de un gato propio.
function gato(g) {
  if (Number.isInteger(g) && g >= 0 && g < 7) return g;
  if (g && COLOR.test(g.a) && COLOR.test(g.b) && ["liso", "atigrado", "manchas", "esmoquin", "siames"].includes(g.m)) return { a: g.a, b: g.b, m: g.m };
  return 0;
}
const flip = (x) => (x === 0 ? 1 : x === 1 ? 0 : x);
// Lo que ve cada jugador: siempre es el 0, y de la mano ajena solo sabe cuántas cartas quedan.
export function vista(e, yo) {
  const s = e.s, f = yo ? flip : (x) => x, par = (a) => (yo ? [a[1], a[0]] : [a[0], a[1]]);
  const juego = s && {
    score: par(s.score), target: s.target, mano: f(s.mano), winner: s.winner === null ? null : f(s.winner), turn: f(s.turn),
    hands: [s.hands[yo], s.hands[1 - yo].map(() => ({ n: 0, s: 0 }))], orig: [s.orig[yo], []], played: par(s.played), rounds: s.rounds.map(f), lastP: f(s.lastP ?? 0),
    env: { ...s.env, by: f(s.env.by), said: par(s.env.said), res: s.env.res ? { p: f(s.env.res.p), n: s.env.res.n } : undefined },
    tr: { ...s.tr, by: f(s.tr.by), own: s.tr.own === null ? null : f(s.tr.own) }, over: s.over && { ...s.over, p: f(s.over.p) },
  };
  return { s: juego, dicho: (e.dicho || []).map(([p, t]) => [f(p), t]), nd: e.nd || 0, frase: e.frase && { p: f(e.frase.p), i: e.frase.i, k: e.frase.k }, gente: par(e.gente) };
}
export async function atender(q, db) {
  const j = String(q.jugador || ""), no = (error, st = 400) => ({ st, cuerpo: { error } });
  if (!UUID.test(j)) return no("jugador");
  if (q.a === "crear") {
    const n = apodo(q.apodo);
    if (!n) return no("apodo");
    const e = { target: q.a30 ? 30 : 15, s: null, gente: [{ n, g: gato(q.gato) }, null] };
    for (let i = 0; i < 4; i++) { const id = codigo(); if (await db.crear(id, j, e)) return { st: 200, cuerpo: { id, v: 1, ...vista(e, 0) } }; }
    return no("mesas", 429);
  }
  const id = String(q.mesa || "").toUpperCase();
  if (!/^[A-HJ-NP-Z2-9]{6}$/.test(id)) return no("mesa", 404);
  for (let intento = 0; intento < 3; intento++) {
    const m = await db.leer(id);
    if (!m) return no("mesa", 404);
    const e = m.estado, yo = m.j1 === j ? 0 : m.j2 === j ? 1 : -1, ok = (v) => ({ st: 200, cuerpo: { id, v, quieta: v === m.v ? m.quieta : 0, ...vista(e, Math.max(0, yo)) } });
    if (q.a === "unirse" && yo < 0) {
      if (m.j2) return no("llena", 409);
      const n = apodo(q.apodo);
      if (!n) return no("apodo");
      e.gente[1] = { n: n === e.gente[0].n ? n.slice(0, 12) + " 2" : n, g: gato(q.gato) };
      e.s = newGame(e.target); e.dicho = []; e.nd = 1;
      if (await db.guardar(id, m.v, e, j)) return { st: 200, cuerpo: { id, v: m.v + 1, quieta: 0, ...vista(e, 1) } };
      continue;
    }
    if (yo < 0) return no("ajena", 403);
    if (q.a === "ver" || q.a === "unirse") return ok(m.v);
    const s = e.s;
    if (!s) return ok(m.v);
    if (q.a === "frase") {
      if (!Number.isInteger(q.i) || q.i < 0 || q.i >= FRASES) return no("frase");
      e.frase = { p: yo, i: q.i, k: (e.frase?.k || 0) + 1 };
    } else if (q.a === "jugar") {
      const x = String(q.m || "");
      if (x === "deal") { if (!s.over || s.winner !== null) return ok(m.v); s.mano = 1 - s.mano; newHand(s); e.dicho = []; }
      else if (x === "rematch") { if (s.winner === null) return ok(m.v); e.s = newGame(e.target); e.dicho = []; }
      else {
        // Si ya no es su turno o la jugada no vale, devuelve el estado real sin cambiar nada.
        if (s.over || s.winner !== null || actor(s) !== yo || !legal(s).includes(x)) return ok(m.v);
        s.lastP = yo; e.dicho = act(s, x);
      }
      e.nd = (e.nd || 0) + 1;
    } else if (q.a === "reclamar") {
      if (s.winner !== null || s.over || actor(s) === yo || m.quieta < ESPERA) return ok(m.v);
      s.winner = yo; s.over = { p: yo, n: 0, why: "abandono" }; e.dicho = []; e.nd = (e.nd || 0) + 1;
    } else return no("accion");
    if (await db.guardar(id, m.v, e, null)) return ok(m.v + 1);
  }
  return no("ocupada", 409);
}
