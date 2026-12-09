// EVOLFIT · watch-ingest
// Recibe los entrenos que envía la app de iPhone "Health Auto Export" (automatización REST API, formato JSON)
// y los guarda en la tabla watch_workouts.
//
// URL de envío (una por persona):
//   https://<proyecto>.supabase.co/functions/v1/watch-ingest?persona=yolanda&token=<INGEST_TOKEN>
//
// Despliegue:
//   supabase secrets set INGEST_TOKEN=<una-clave-larga-inventada>
//   supabase functions deploy watch-ingest --no-verify-jwt
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const PERSONAS = new Set(["yolanda", "helena"]);

// Health Auto Export usa fechas como "2026-12-09 07:15:00 +0100"
function toISO(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const m = v.match(/^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}:\d{2})\s*([+-]\d{2})(\d{2})?$/);
  const s = m ? `${m[1]}T${m[2]}${m[3]}:${m[4] ?? "00"}` : v;
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d.toISOString();
}
// Valores como { qty: 5.2, units: "km" } o números sueltos
function qty(v: any): { q: number | null; u: string } {
  if (v == null) return { q: null, u: "" };
  if (typeof v === "number") return { q: v, u: "" };
  const q = typeof v.qty === "number" ? v.qty : typeof v.avg === "number" ? v.avg : null;
  return { q, u: String(v.units ?? "").toLowerCase() };
}
function km(v: any) { const { q, u } = qty(v); if (q == null) return null; return u.startsWith("mi") ? q * 1.60934 : u === "m" ? q / 1000 : q; }
function kcal(v: any) { const { q, u } = qty(v); if (q == null) return null; return u === "kj" ? q / 4.184 : q; }
function hr(w: any, kind: "avg" | "max") {
  const direct = kind === "avg" ? (w.avgHeartRate ?? w.heartRate?.avg) : (w.maxHeartRate ?? w.heartRate?.max);
  return qty(direct).q;
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Usa POST", { status: 405 });
  const url = new URL(req.url);
  const token = url.searchParams.get("token") ?? req.headers.get("x-ingest-token");
  const persona = (url.searchParams.get("persona") ?? "").toLowerCase();
  const expected = Deno.env.get("INGEST_TOKEN");
  if (!expected || token !== expected) return new Response("No autorizado", { status: 401 });
  if (!PERSONAS.has(persona)) return new Response("persona debe ser yolanda o helena", { status: 400 });

  let body: any;
  try { body = await req.json(); } catch { return new Response("JSON no válido", { status: 400 }); }
  const list: any[] = body?.data?.workouts ?? body?.workouts ?? [];
  if (!Array.isArray(list)) return new Response("Sin entrenos", { status: 400 });

  const rows = list.map((w) => {
    const start = toISO(w.start), end = toISO(w.end);
    let dur = qty(w.duration).q; // Health Auto Export envía la duración en segundos
    let duration_min = dur != null ? dur / 60 : null;
    if (duration_min == null && start && end) duration_min = (Date.parse(end) - Date.parse(start)) / 60000;
    return {
      persona, start_at: start, end_at: end, name: String(w.name ?? "Entreno").slice(0, 80),
      duration_min, distance_km: km(w.distance), kcal: kcal(w.activeEnergyBurned ?? w.activeEnergy),
      avg_hr: hr(w, "avg"), max_hr: hr(w, "max"), raw: w,
    };
  }).filter((r) => r.start_at);

  if (!rows.length) return Response.json({ processed: 0 });
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { error } = await sb.from("watch_workouts").upsert(rows, { onConflict: "persona,start_at,name" });
  if (error) return new Response("Error al guardar: " + error.message, { status: 500 });
  return Response.json({ processed: rows.length });
});
