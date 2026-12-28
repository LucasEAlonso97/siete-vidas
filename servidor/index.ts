import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";
import { atender } from "./mesa.js";
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const rpc = async (f: string, p: Record<string, unknown>) => { const { data, error } = await sb.rpc(f, p); if (error) throw error; return data; };
const db = {
  crear: (id: string, j: string, e: unknown) => rpc("mesa_crear", { p_id: id, p_j: j, p_estado: e }),
  leer: async (id: string) => (await rpc("mesa_leer", { p_id: id }))?.[0] ?? null,
  guardar: (id: string, v: number, e: unknown, j2: string | null) => rpc("mesa_guardar", { p_id: id, p_v: v, p_estado: e, p_j2: j2 }),
};
const H = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type, apikey, authorization", "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json", "Cache-Control": "no-store" };
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: H });
  try {
    if (req.method !== "POST") return new Response('{"error":"metodo"}', { status: 405, headers: H });
    const t = await req.text();
    if (t.length > 2000) return new Response('{"error":"largo"}', { status: 413, headers: H });
    const r = await atender(JSON.parse(t), db);
    return new Response(JSON.stringify(r.cuerpo), { status: r.st, headers: H });
  } catch (e) {
    console.error(e);
    return new Response('{"error":"servidor"}', { status: 500, headers: H });
  }
});
