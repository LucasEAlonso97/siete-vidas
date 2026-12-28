import { atender } from "./mesa.js"; import { legal, actor } from "./motor.js"; import { randomUUID } from "crypto";
export const memoria = () => { const M = new Map(); return { M, crear: async (id, j, e) => !M.has(id) && !!M.set(id, { j1: j, j2: null, estado: structuredClone(e), v: 1, quieta: 0 }), leer: async (id) => structuredClone(M.get(id) ?? null), guardar: async (id, v, e, j2) => { const m = M.get(id); if (m.v !== v) return false; Object.assign(m, { estado: structuredClone(e), v: v + 1, j2: m.j2 ?? j2, quieta: 0 }); return true; } }; };
if (process.argv[1].endsWith("prueba.js")) {
  const db = memoria(), A = randomUUID(), B = randomUUID(), C = randomUUID(), J = [A, B], q = async (j, o) => (await atender({ jugador: j, ...o }, db));
  let fugas = 0, partidos = 0, jugadas = 0;
  for (let g = 0; g < 60; g++) {
    const id = (await q(A, { a: "crear", apodo: "Lucas", gato: 0, a30: g % 2 })).cuerpo.id; const u = await q(B, { a: "unirse", mesa: id, apodo: "Lucas", gato: { a: "#112233", b: "#aabbcc", m: "liso" } }); if (u.st !== 200) throw "unirse";
    for (let t = 0; t < 3000; t++) {
      const vs = [await q(A, { a: "ver", mesa: id }), await q(B, { a: "ver", mesa: id })].map((r) => r.cuerpo), real = db.M.get(id).estado.s;
      vs.forEach((v, y) => { const ajenas = real.hands[1 - y], txt = JSON.stringify([v.s.hands[1], v.s.orig[1]]); if (v.s.hands[1].some((c) => c.n) || v.s.orig[1].length || v.s.hands[1].length !== ajenas.length) fugas++; });
      if (vs[0].s.score[0] !== vs[1].s.score[1] || vs[0].s.mano === vs[1].s.mano) throw "espejo";
      if (real.winner !== null) { partidos++; if (vs[0].s.winner === vs[1].s.winner) throw "ganador"; break; }
      if (real.over) { await q(J[t % 2], { a: "jugar", mesa: id, m: "deal" }); continue; }
      const p = actor(real), L = legal(vs[p].s).filter((m) => m !== "mazo"), m = L[Math.random() * L.length | 0]; if (actor(vs[p].s) !== 0 || actor(vs[1 - p].s) !== 1) throw "turno";
      const v0 = db.M.get(id).v; await q(J[1 - p], { a: "jugar", mesa: id, m }); if (db.M.get(id).v !== v0) throw "jugó fuera de turno";
      await q(J[p], { a: "jugar", mesa: id, m }); if (db.M.get(id).v !== v0 + 1) throw "no jugó " + m; jugadas++;
    }
    if (g === 0) console.log("tercero", (await q(C, { a: "ver", mesa: id })).st, (await q(C, { a: "unirse", mesa: id, apodo: "Otro" })).st, "apodo malo", (await q(C, { a: "crear", apodo: "P3lotud0" })).cuerpo.error, "sin mesa", (await q(C, { a: "ver", mesa: "ZZZZZZ" })).st, "nombres", vsn(db.M.get(id)));
  }
  console.log({ partidos, jugadas, fugas });
}
function vsn(m) { return m.estado.gente.map((x) => x.n).join("/"); }
