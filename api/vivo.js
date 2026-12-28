// Una visita por día a la base para que el plan gratis no la pause por falta de uso.
export default async function handler(q, r) {
  let ok = false;
  try {
    const x = await fetch('https://mfypascoqaexiybprpav.supabase.co/rest/v1/rpc/total_jugadores', { method: 'POST', headers: { apikey: 'sb_publishable_h572KAxygK2Zsx8ITvuKkQ_fi0FrFG_', 'Content-Type': 'application/json' }, body: '{}' });
    ok = x.ok;
  } catch {}
  r.setHeader('Cache-Control', 's-maxage=3600');
  r.status(ok ? 200 : 503).json({ ok });
}
