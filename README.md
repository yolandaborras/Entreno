# EVOLFIT · Evolución física personal

Entrenador personal en el móvil para Yolanda y Helena. Calcula cada mañana la sesión de sala (fuerza, full body, cardio o carrera en cinta) a partir de las clases de tarde de Énergie Fitness Sabadell y ajusta la **nutrición de cada día** a ese entreno. Registra kilos, repeticiones, esfuerzo (RIR), molestias y comentarios, propone la carga de la siguiente sesión, hace una **revisión semanal** que solo se aplica cuando la validáis y tiene un **entrenador IA** multiagente para preguntar. Los datos de las dos se guardan en Supabase y cada una ve los de la otra.

## Pantallas

| Pestaña | Qué hace |
| --- | --- |
| Hoy | Sesión de la mañana con fotos, registro de kilos, repeticiones, RIR, molestias y notas, y la carga recomendada para hoy |
| Nutrición | Calorías, proteína, hidratos y grasas del día según el entreno de mañana y tarde, y reparto en comidas con horas |
| Progreso | Cumplimiento, series por grupo muscular, evolución de cargas y entrenos del Apple Watch |
| Entrenador | Chat con el entrenador IA, que conoce tu perfil, tu plan y tus registros |
| Más | Revisión semanal, perfil, programar el mes, metodología y cuenta |

## Cómo se adapta

- **Cargas:** si superas en 2 o más las repeticiones previstas, estima tu 1RM y propone la carga para el rango objetivo, con un tope de +10 % por sesión. Si completas el rango alto, sube el incremento mínimo. Si no llegas y fue muy duro, baja un 5 %. Si anotas molestias, no sube y propone alternativa.
- **Nutrición:** gasto en reposo con Mifflin-St Jeor, gasto del entreno con valores MET, proteína fija de 1,6 g/kg e hidratos de 3 a 6 g/kg según la carga del día. Son estimaciones; para un plan exacto, dietista-nutricionista.
- **Semana:** cada domingo a las 20:00 se crea la revisión de la semana (cron de Supabase). Respondes el cuestionario, los especialistas analizan, el entrenador principal propone y nada cambia hasta que validas.
- **Evidencia:** la pestaña Más → Metodología muestra cada fuente y su nivel de evidencia.

Pila: **GitHub** (código) → **Vercel** (publicación) → **Supabase** (base de datos, acceso por correo y receptor del Apple Watch).

## Estructura

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Pantallas y estilos |
| `app.js` | Lógica: planificación, registro, estadísticas, sincronización |
| `config.js` | URL y clave publicable de Supabase |
| `months.json` | Meses programados (opcional, se puede dejar `{}`) |
| `sw.js`, `manifest.webmanifest`, iconos | Instalación en el móvil y uso sin cobertura |
| `img/` | Fotos de los ejercicios (Free Exercise DB, dominio público) |
| `supabase/migrations/001_evolfit.sql` | Tablas y seguridad |
| `supabase/functions/watch-ingest/` | Recibe los entrenos del Apple Watch |
| `supabase/functions/read-schedule/` | Lee con IA las imágenes de los calendarios del mes |
| `supabase/functions/coach/` | Entrenador IA multiagente: chat y revisión semanal |

## 1. Supabase

1. Crea un proyecto nuevo en [supabase.com](https://supabase.com), región Frankfurt (`eu-central-1`).
2. En **SQL Editor**, pega y ejecuta `supabase/migrations/001_evolfit.sql` y después `supabase/migrations/002_entrenador.sql` (perfil, revisión semanal, conversación y aviso semanal).
3. Al final de ese archivo hay un `insert` comentado. Pon los dos correos reales y ejecútalo: solo esos correos podrán entrar.
4. En **Authentication → URL Configuration**, pon en *Site URL* la dirección de Vercel (paso 3) y añádela también en *Redirect URLs*.
5. En **Project Settings → API Keys**, copia la URL del proyecto y la *Publishable key*.

## 2. GitHub

1. Crea un repositorio, por ejemplo `evolfit`.
2. Edita `config.js` con la URL y la clave del paso anterior. La clave publicable puede estar en el código: la seguridad la ponen las políticas del SQL.
3. Sube todos los archivos a la raíz del repositorio.

## 3. Vercel

1. En [vercel.com](https://vercel.com) → **Add New → Project** → importa el repositorio.
2. *Framework Preset*: **Other**. Sin comando de build. Pulsa **Deploy**.
3. Tendrás una dirección como `https://evolfit.vercel.app`. Cada cambio que subas a GitHub se publica solo.

## 4. Instalar en el móvil

- iPhone (Safari): abre la dirección → Compartir → **Añadir a pantalla de inicio**.
- Android (Chrome): menú ⋮ → **Instalar app**.

La primera vez, en la pestaña **Cuenta**, escribe tu correo y abre el enlace que llega en ese mismo móvil.

## 5. Apple Watch

Una web no puede leer los datos del Apple Watch directamente: Apple solo los da a apps nativas de iPhone. La forma práctica es la app de iPhone **Health Auto Export**, que envía los entrenos a una dirección web. Sus automatizaciones por REST API necesitan la versión Premium (tiene prueba gratuita).

1. Instala la [CLI de Supabase](https://supabase.com/docs/guides/cli) en el ordenador y enlaza el proyecto: `supabase link --project-ref <ref-del-proyecto>`.
2. Inventa una clave larga y guárdala: `supabase secrets set INGEST_TOKEN=<clave>`.
3. Despliega la función: `supabase functions deploy watch-ingest --no-verify-jwt`.
4. En el iPhone de cada una, en Health Auto Export → **Automations** → nueva → tipo **REST API**:
   - URL: `https://<ref-del-proyecto>.supabase.co/functions/v1/watch-ingest?persona=yolanda&token=<clave>` (Helena pone `persona=helena`).
   - Data Type: **Workouts**. Formato: **JSON**. Actívala.
5. Los entrenos aparecen en **Estadísticas → Apple Watch**.

## Programar un mes nuevo

Pestaña **Programar**:

1. Elige el mes.
2. Sube las tres imágenes que publica el gimnasio: horario de clases, calendario de The Yard y calendario de Hybrid Lab. Pulsa **Leer imágenes y rellenar**.
3. Revisa los desplegables de cada día y las horas. Corrige lo que no esté bien.
4. Pulsa **Generar programa**. El mes se guarda en Supabase y llega a los dos móviles.

También se puede rellenar todo a mano, sin imágenes.

### Activar la lectura de imágenes

La lectura la hace Claude a través de la API de Anthropic, desde una función de Supabase para que la clave no quede en el móvil.

1. Crea una clave en [console.anthropic.com](https://console.anthropic.com) (API Keys). La API se paga por uso: leer tres imágenes al mes cuesta céntimos, pero consulta los precios actuales en la consola.
2. `supabase secrets set ANTHROPIC_API_KEY=<clave>`
3. `supabase functions deploy read-schedule` y `supabase functions deploy coach` (el entrenador IA usa la misma clave)

El modelo por defecto es `claude-sonnet-5-5`. Se puede cambiar con `supabase secrets set ANTHROPIC_MODEL=<modelo>`.

## Actualizar la app

Sube los cambios a GitHub. Si cambias imágenes o iconos, sube también el número de `CACHE` en `sw.js` (`evolfit-v1` → `evolfit-v2`).
