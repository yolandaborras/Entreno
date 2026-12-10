// EVOLFIT · coach
// Entrenador IA multiagente. Cinco especialistas analizan por separado y el entrenador principal decide.
//   mode "chat":   responde una pregunta con el contexto del día.
//   mode "review": revisión semanal. Los especialistas analizan en paralelo y el principal
//                  devuelve una propuesta que la app solo aplica cuando se valida.
//
// Despliegue (usa la misma clave que read-schedule):
//   supabase secrets set ANTHROPIC_API_KEY=<clave>
//   supabase functions deploy coach
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const MODEL = Deno.env.get("ANTHROPIC_MODEL") ?? "claude-sonnet-5-5";
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

// Base de evidencia compartida por todos los agentes (la misma que muestra la app en Metodología)
const EVIDENCIA = `
- Proteína: ~1,6 g/kg/día; por encima no se observó más ganancia de masa libre de grasa (Morton 2018, metaanálisis). Evidencia sólida.
- Reparto: ~0,4 g/kg por comida en al menos 4 comidas (Schoenfeld y Aragon 2018). Evidencia moderada.
- Mayores activos: al menos 1,2 g/kg/día (PROT-AGE 2013). Consenso de expertos.
- Carbohidratos con fuerza: 3-7 g/kg/día según la carga; evidencia específica limitada (Escobar 2016).
- Gasto en reposo: Mifflin-St Jeor; error individual posible >10 % (Frankenfield 2005).
- Gasto de actividad: valores MET del Compendio 2024 (fuerza intensa 6,0; fuerza 8-15 rep 3,5; circuito intenso 7,5).
- Volumen: más series semanales, más hipertrofia, datos sobre todo hasta ~10 series por músculo (Schoenfeld 2017).
- Progresión: +2-10 % de carga cuando se superan en 1-2 las repeticiones previstas (ACSM 2009).
- RIR: útil pero impreciso; mejora con la experiencia (Zourdos 2016, Steele 2017).
Distingue siempre entre evidencia sólida, limitada e hipótesis. No presentes como seguro lo que no lo es.`;

const ROLES: Record<string, string> = {
  entrenamiento: "Eres el especialista en entrenamiento: volumen, intensidad, frecuencia, selección de ejercicios, series, repeticiones, descansos, RIR y progresión de cargas.",
  nutricion: "Eres el especialista en nutrición deportiva: energía, proteína, carbohidratos según la carga del día y reparto de comidas. No das dietas médicas.",
  rendimiento: "Eres el analista de rendimiento: lees cargas, repeticiones y RIR registrados, detectas tendencias, estancamientos y cuándo subir, mantener o bajar.",
  recuperacion: "Eres el especialista en recuperación y bienestar: fatiga, sueño, estrés, molestias y percepción del esfuerzo. Ante dolor priorizas la seguridad y recomiendas consultar a un profesional sanitario si persiste.",
  evidencia: "Eres el investigador científico: compruebas que las propuestas encajan con la evidencia disponible y señalas su nivel de certeza.",
};
const PRINCIPAL = `Eres el entrenador personal principal de EVOLFIT. Coordinas a cinco especialistas (entrenamiento, nutrición, rendimiento, recuperación y evidencia) y tomas la decisión final.
Eres profesional, exigente, analítico y cercano. Explicas el porqué de cada decisión en pocas frases. Hablas en español de España, sin emojis.
Contexto fijo: entrenan por la mañana en sala de pesas y por la tarde van a clases (HIIT, funcional, TRX, The Yard); el plan de mañana se calcula para no repetir el grupo muscular de la tarde.
Nunca cambias el plan sin validación: propones y explicas. Si hay dolor, prioriza la seguridad. No diagnostiques.
${EVIDENCIA}`;

async function claude(key: string, system: string, user: string, max = 900) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: MODEL, max_tokens: max, system, messages: [{ role: "user", content: user }] }),
  });
  if (!r.ok) throw new Error((await r.text()).slice(0, 300));
  const out = await r.json();
  return (out.content ?? []).filter((c: any) => c.type === "text").map((c: any) => c.text).join("");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "Usa POST" }, 405);
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
  const { data: ok } = await sb.rpc("is_member");
  if (!ok) return json({ error: "No autorizado" }, 401);
  const key = Deno.env.get("ANTHROPIC_API_KEY");
  if (!key) return json({ error: "Falta ANTHROPIC_API_KEY" }, 500);
  const body = await req.json().catch(() => ({}));
  const persona = String(body.persona ?? "");

  try {
    if (body.mode === "chat") {
      const hist = (Array.isArray(body.history) ? body.history : []).slice(-10)
        .map((m: any) => `${m.role === "user" ? "Usuaria" : "Entrenador"}: ${String(m.content).slice(0, 1500)}`).join("\n");
      const answer = await claude(key, PRINCIPAL,
        `Persona: ${persona}\nDatos actuales (JSON):\n${JSON.stringify(body.context ?? {}).slice(0, 12000)}\n\nConversación:\n${hist}\n\nResponde al último mensaje como entrenador principal, integrando lo que dirían los especialistas que hagan falta. Máximo 180 palabras.`, 700);
      return json({ answer });
    }

    if (body.mode === "review") {
      const datos = JSON.stringify({ perfil: body.profile, semana: body.week, respuestas: body.answers, propuesta_por_reglas: body.rules }).slice(0, 14000);
      // 1. Los especialistas analizan en paralelo
      const informes = await Promise.all(Object.keys(ROLES).map((n) =>
        claude(key, ROLES[n] + "\n" + EVIDENCIA,
          `Datos de la semana de ${persona} (JSON):\n${datos}\n\nEn 80 palabras como máximo: qué observas y qué cambiarías para la semana que viene, con el nivel de evidencia.`, 400)
          .then((t) => `## ${n}\n${t}`).catch(() => `## ${n}\n(sin informe)`)));
      // 2. El entrenador principal decide
      const txt = await claude(key, PRINCIPAL,
        `Datos (JSON):\n${datos}\n\nInformes de los especialistas:\n${informes.join("\n\n")}\n\nDecide la propuesta para la semana siguiente. Responde SOLO con JSON:
{"vol": -1, 0 o 1 (series por ejercicio a quitar o añadir), "swaps": {"clave_ejercicio": "clave_alternativa"} (usa solo claves de propuesta_por_reglas.swaps o de los datos), "cambios": ["frase breve por cambio"], "explicacion": "2-4 frases con el porqué y el nivel de evidencia"}`, 900);
      const m = txt.match(/\{[\s\S]*\}/);
      const p = m ? JSON.parse(m[0]) : {};
      return json({ vol: p.vol, swaps: p.swaps ?? {}, cambios: p.cambios ?? [], explicacion: p.explicacion ?? "" });
    }
    return json({ error: "mode debe ser chat o review" }, 400);
  } catch (e) {
    return json({ error: "Error de la IA: " + String((e as Error).message ?? e).slice(0, 300) }, 502);
  }
});
