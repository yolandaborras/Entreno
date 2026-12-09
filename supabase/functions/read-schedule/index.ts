// EVOLFIT · read-schedule
// Recibe hasta tres imágenes del mes (horario de clases, calendario The Yard y calendario Hybrid Lab),
// se las pasa a Claude y devuelve el enfoque de cada día y las horas de las clases.
//
// Despliegue:
//   supabase secrets set ANTHROPIC_API_KEY=<tu clave de console.anthropic.com>
//   supabase functions deploy read-schedule
// (Esta función SÍ exige sesión iniciada: solo los miembros de EVOLFIT pueden usarla.)
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const FOCUS = ["Tren inferior", "Tren superior", "Full body", "Core", "Brazos", "Piernas y core"];
const MODEL = Deno.env.get("ANTHROPIC_MODEL") ?? "claude-sonnet-5-5";
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...CORS, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "Usa POST" }, 405);

  // Solo miembros
  const auth = req.headers.get("Authorization") ?? "";
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } } });
  const { data: ok } = await sb.rpc("is_member");
  if (!ok) return json({ error: "No autorizado" }, 401);

  const body = await req.json().catch(() => null);
  const images: { kind: string; data: string }[] = Array.isArray(body?.images) ? body.images.slice(0, 3) : [];
  if (!images.length) return json({ error: "Sin imágenes" }, 400);
  const ym = String(body?.ym ?? ""), month = String(body?.month ?? ym);
  const tpl = body?.tpl ?? {};

  const LABEL: Record<string, string> = {
    timetable: "HORARIO DE CLASES SEMANAL del gimnasio (tabla por días de la semana con horas y nombres de clase)",
    yard: "CALENDARIO MENSUAL DE THE YARD (cada día tiene un icono de formato y un texto con el enfoque: Core, Tren Superior, Tren Inferior, Full Body, Brazos, Piernas/Core)",
    lab: "CALENDARIO MENSUAL DE HYBRID LAB (fuerza funcional: Entreno funcional, Cross training y TRX). Cada día tiene un icono; la leyenda de la imagen dice qué significa: pierna = INFERIOR, brazos = SUPERIOR, persona en sentadilla = FULLBODY",
  };
  const content: unknown[] = [];
  for (const im of images) {
    content.push({ type: "text", text: `Imagen: ${LABEL[im.kind] ?? im.kind}` });
    content.push({ type: "image", source: { type: "base64", media_type: "image/jpeg", data: im.data } });
  }
  content.push({ type: "text", text:
`Mes a programar: ${month} (${ym}). Los días 1..31 son de ese mes; ignora días de otros meses.
Clases a las que van, por día de la semana (0=domingo, 1=lunes ... 6=sábado), con la hora actual:
${JSON.stringify(tpl)}

Tareas:
1. Del calendario de The Yard, el enfoque de cada día del mes.
2. Del calendario de Hybrid Lab, el enfoque de cada día del mes (usa la leyenda de iconos).
3. Del horario semanal, si aparece la misma clase el mismo día de la semana a otra hora, la hora nueva. Si no lo ves claro, no la pongas.

Usa SOLO estos valores de enfoque: ${FOCUS.join(", ")}. "Piernas/Core" es "Piernas y core"; "INFERIOR" es "Tren inferior"; "SUPERIOR" es "Tren superior"; "FULLBODY" es "Full body".
Si un día no se lee bien, no lo incluyas. No inventes.
Responde SOLO con JSON, sin texto alrededor:
{"yard":{"1":"Core",...},"lab":{"1":"Tren inferior",...},"times":{"1":"18:00",...},"notes":"dudas breves en español o cadena vacía"}` });

  const key = Deno.env.get("ANTHROPIC_API_KEY");
  if (!key) return json({ error: "Falta ANTHROPIC_API_KEY" }, 500);
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: MODEL, max_tokens: 2000, messages: [{ role: "user", content }] }),
  });
  if (!r.ok) return json({ error: "Error de la IA: " + (await r.text()).slice(0, 300) }, 502);
  const out = await r.json();
  const text: string = (out.content ?? []).filter((c: any) => c.type === "text").map((c: any) => c.text).join("");
  const m = text.match(/\{[\s\S]*\}/);
  let parsed: any = {};
  try { parsed = m ? JSON.parse(m[0]) : {}; } catch { return json({ error: "Respuesta no válida de la IA" }, 502); }

  // Limpieza: solo días válidos y valores permitidos
  const clean = (o: any) => { const r: Record<string, string> = {}; for (const d in o ?? {}) { const n = +d; if (n >= 1 && n <= 31 && FOCUS.includes(o[d])) r[n] = o[d]; } return r; };
  const times: Record<string, string> = {};
  for (const w in parsed.times ?? {}) if (/^[0-6]$/.test(w) && /^\d{2}:\d{2}$/.test(parsed.times[w])) times[w] = parsed.times[w];
  return json({ yard: clean(parsed.yard), lab: clean(parsed.lab), times, notes: String(parsed.notes ?? "").slice(0, 300) });
});
