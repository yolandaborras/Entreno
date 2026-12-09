{
const EX={
 sq:{n:'Sentadilla con barra',i:'Barbell_Squat',s:4,r:'5-6',t:150,o:'Alternativa: sentadilla hack o goblet pesada. Profundidad sin dolor.'},
 rdl:{n:'Peso muerto rumano',i:'Romanian_Deadlift',s:3,r:'6-8',t:120,o:'Espalda neutra; la cadera va hacia atrás y la barra pegada a las piernas.'},
 bul:{n:'Zancada búlgara con mancuernas',i:'Split_Squat_with_Dumbbells',s:3,r:'8 por pierna',t:90,o:'Pie trasero en el banco. Empieza por la pierna más débil.'},
 ht:{n:'Hip thrust con barra',i:'Barbell_Hip_Thrust',s:3,r:'8-10',t:90,o:'Pausa de 1 s arriba, mentón recogido.'},
 calf:{n:'Elevación de gemelos de pie',i:'Standing_Calf_Raises',s:3,r:'10-12',t:60,o:'Pausa abajo, sin rebotar.'},
 plank:{n:'Plancha frontal',i:'Plank',s:3,r:'30-40 s',t:60,o:'Pelvis neutra, sin hundir la zona lumbar.',kg:0},
 bench:{n:'Press de banca',i:'Barbell_Bench_Press_-_Medium_Grip',s:4,r:'5-6',t:150,o:'Escápulas juntas y pies firmes. Con mancuernas si no tienes quien te asista.'},
 row:{n:'Remo con pecho apoyado',i:'Lying_T-Bar_Row',s:4,r:'6-8',t:120,o:'Lleva los codos hacia la cadera. Alternativa: remo con barra.'},
 ohp:{n:'Press militar con mancuernas',i:'Dumbbell_Shoulder_Press',s:3,r:'6-8',t:120,o:'Sentada si notas la zona lumbar.'},
 lat:{n:'Jalón al pecho',i:'Wide-Grip_Lat_Pulldown',s:3,r:'6-8',t:90,o:'Baja la barra hasta la barbilla, pecho alto. O dominadas asistidas.'},
 face:{n:'Face pull en polea',i:'Face_Pull',s:3,r:'12-15',t:60,o:'Cuerda a la altura de la cara, codos altos. Cuida el hombro.'},
 farm:{n:'Paseo del granjero',i:'Farmers_Walk',s:3,r:'30-40 m',t:60,o:'Mancuernas pesadas, postura alta, pasos cortos.'},
 trap:{n:'Peso muerto con barra hexagonal',i:'Trap_Bar_Deadlift',s:3,r:'6-8',t:120,o:'Un punto más suave que la sentadilla del día de fuerza: suma 1 al RIR.'},
 lp:{n:'Prensa de piernas',i:'Leg_Press',s:3,r:'10-12',t:90,o:'Recorrido completo sin despegar la zona lumbar.'},
 step:{n:'Subida al cajón con mancuernas',i:'Dumbbell_Step_Ups',s:3,r:'10 por pierna',t:90,o:'Cajón a la altura de la rodilla. Empuja con el talón.'},
 lc:{n:'Curl femoral en máquina',i:'Lying_Leg_Curls',s:3,r:'10-12',t:60,o:'Bajada lenta, 3 s.'},
 abd:{n:'Abducción de cadera en máquina',i:'Thigh_Abductor',s:3,r:'15',t:60,o:'Glúteo medio: protege la rodilla.'},
 crunch:{n:'Crunch en polea',i:'Cable_Crunch',s:3,r:'10-12',t:60,o:'Flexiona el tronco, no tires con los brazos.'},
 inc:{n:'Press inclinado con mancuernas',i:'Incline_Dumbbell_Press',s:3,r:'8-10',t:90,o:'Banco a unos 30 grados.'},
 orow:{n:'Remo a una mano con mancuerna',i:'One-Arm_Dumbbell_Row',s:3,r:'10 por lado',t:90,o:'Sin girar el tronco.'},
 cgl:{n:'Jalón con agarre estrecho',i:'Close-Grip_Front_Lat_Pulldown',s:3,r:'10-12',t:90,o:'Pecho alto, codos hacia abajo.'},
 lat2:{n:'Elevaciones laterales',i:'Side_Lateral_Raise',s:3,r:'12-15',t:60,o:'Peso ligero, sin balanceo.'},
 curl:{n:'Curl de bíceps con mancuernas',i:'Dumbbell_Bicep_Curl',s:3,r:'10-12',t:45,o:'En superserie con el tríceps para ahorrar tiempo.'},
 tri:{n:'Extensión de tríceps en polea',i:'Triceps_Pushdown_-_Rope_Attachment',s:3,r:'10-12',t:60,o:'Codos pegados y fijos.'},
 hgob:{n:'Sentadilla goblet',i:'Goblet_Squat',s:3,r:'10',t:75,o:'Mancuerna pegada al pecho, codos por dentro de las rodillas.'},
 hinc:{n:'Press inclinado con mancuernas',i:'Incline_Dumbbell_Press',s:3,r:'10',t:75,o:'Banco a unos 30 grados.'},
 hrow:{n:'Remo sentado en polea',i:'Seated_Cable_Rows',s:3,r:'10-12',t:75,o:'Pecho alto, junta las escápulas al final.'},
 hht:{n:'Hip thrust con barra',i:'Barbell_Hip_Thrust',s:3,r:'10',t:75,o:'Pausa de 1 s arriba.'},
 hplank:{n:'Plancha frontal',i:'Plank',s:2,r:'30 s',t:45,o:'Pelvis neutra, respira normal.',kg:0},
 hrdl:{n:'Peso muerto rumano',i:'Romanian_Deadlift',s:3,r:'10',t:75,o:'Con barra o mancuernas. Espalda neutra.'},
 hohp:{n:'Press militar con mancuernas',i:'Dumbbell_Shoulder_Press',s:3,r:'10',t:75,o:'Sentada, espalda apoyada.'},
 hlat:{n:'Jalón al pecho',i:'Wide-Grip_Lat_Pulldown',s:3,r:'10-12',t:75,o:'Baja la barra hasta la barbilla.'},
 hstep:{n:'Subida al cajón con mancuernas',i:'Dumbbell_Step_Ups',s:3,r:'8 por pierna',t:60,o:'Cajón a la altura de la rodilla.'},
 hbug:{n:'Dead bug',i:'Dead_Bug',s:2,r:'8 por lado',t:45,o:'Zona lumbar pegada al suelo.',kg:0},
 cBike:{n:'Bici estática',c:1,o:'Sin impacto; resistencia media, cadencia cómoda.'},
 cWalk:{n:'Cinta: caminar en pendiente',c:1,o:'Pendiente del 6 al 10 % a paso vivo, sin agarrarte.'},
 cEll:{n:'Elíptica',c:1,o:'Ritmo constante; sube la resistencia antes que la velocidad.'},
 cRow:{n:'Remo ergómetro',c:1,o:'Empuja con piernas, luego tronco y brazos. Ritmo tranquilo.'},
 run:{n:'Cinta: correr',c:1}
};
const SES={
 A:{n:'Tren inferior · fuerza',d:'55-65 min',ex:['sq','rdl','bul','ht','calf','plank'],cs:[['cBike',15]],low:1},
 B:{n:'Tren superior · fuerza',d:'55-65 min',ex:['bench','row','ohp','lat','face','farm'],cs:[['cWalk',20]],up:1},
 D:{n:'Tren inferior · volumen',d:'55-60 min',ex:['trap','lp','step','lc','abd','crunch'],cs:[['cBike',15]],low:1},
 E:{n:'Tren superior · volumen',d:'50-55 min',ex:['inc','orow','cgl','lat2','curl','tri'],cs:[['cRow',15]],up:1},
 YC:{n:'Cardio completo',d:'50 min',ex:[],cs:[['cBike',10],['cWalk',25],['cEll',15]],card:1},
 HF1:{n:'Full body 1',d:'45 min',ex:['hgob','hinc','hrow','hht','hplank'],cs:[],fb:1},
 HF2:{n:'Full body 2',d:'45 min',ex:['hrdl','hohp','hlat','hstep','hbug'],cs:[],fb:1},
 HR1:{n:'Carrera · rodaje suave',d:'45 min',ex:[],cs:[],run:'easy',card:1},
 HR2:{n:'Carrera · cambios de ritmo',d:'45 min',ex:[],cs:[],run:'fart',card:1},
 HR3:{n:'Carrera · rodaje largo',d:'45 min',ex:[],cs:[],run:'long',card:1}
};
const USERS={yolanda:{n:'Yolanda',key:'fz-dic26'},helena:{n:'Helena',key:'fz-dic26-helena'}};
const CL={NONE:{n:'Sin clase'},HIIT:{n:'HIIT',src:'fix',k:'lab'},FUN:{n:'Entreno funcional',src:'lab',k:'lab'},TRX:{n:'Funcional TRX',src:'lab',k:'lab'},CROSS:{n:'Cross training',src:'lab',k:'lab'},YARD:{n:'The Yard',src:'yard',k:'yard'}};
const FOCUS=['Tren inferior','Tren superior','Full body','Core','Brazos','Piernas y core'];
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const WD=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'],WS=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
const DEC={tpl:{1:['HIIT','18:00'],2:['FUN','18:00'],3:['FUN','17:00'],4:['TRX','18:00'],5:['YARD','18:15'],6:['YARD','10:00'],0:['YARD','10:00']},
 lab:{1:'I',2:'S',3:'I',4:'S',7:'F',8:'S',9:'I',10:'S',11:'I',14:'S',15:'I',16:'S',17:'I',18:'S',21:'I',22:'S',23:'I',24:'S',25:'F',28:'S',29:'I',30:'S',31:'I'},
 yard:{1:'Core',2:'Tren superior',3:'Full body',4:'Tren inferior',5:'Full body',6:'Brazos',7:'Tren inferior',8:'Full body',9:'Full body',10:'Brazos',11:'Tren superior',12:'Full body',13:'Core',14:'Brazos',15:'Piernas y core',16:'Tren superior',17:'Full body',18:'Tren inferior',19:'Brazos',20:'Full body',21:'Full body',22:'Tren inferior',23:'Brazos',24:'Full body',25:'Core',26:'Full body',27:'Tren superior',28:'Full body',29:'Tren superior',30:'Full body',31:'Tren inferior'},
 fest:{8:'Festivo (Inmaculada)',25:'Navidad',26:'Sant Esteve'}};
{const m={I:'Tren inferior',S:'Tren superior',F:'Full body'};for(const k in DEC.lab)DEC.lab[k]=m[DEC.lab[k]]}
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let FILEM={},LOCM=LS.get('fz-months',{});
const months=()=>{const all=Object.assign({'2026-12':DEC},FILEM,LOCM);return all};
const ymKeys=()=>Object.keys(months()).sort();
const pad=n=>String(n).padStart(2,'0');
const T=new Date(),TYM=T.getFullYear()+'-'+pad(T.getMonth()+1);
const dim=ym=>{const [y,m]=ym.split('-').map(Number);return new Date(y,m,0).getDate()};
const dowOf=(ym,d)=>{const [y,m]=ym.split('-').map(Number);return new Date(y,m-1,d).getDay()};
const ymName=ym=>{const [y,m]=ym.split('-').map(Number);return MES[m-1]+' '+y};
let YM=ymKeys().includes(TYM)?TYM:ymKeys().filter(k=>k<=TYM).pop()||ymKeys()[0];
function pmOf(ym,d){const M=months()[ym],w=dowOf(ym,d),t=M.tpl[w];if(!t||t[0]==='NONE')return null;const c=CL[t[0]]||CL.NONE;
 const f=c.src==='fix'?'Metabólico, cuerpo entero':c.src==='lab'?(M.lab&&M.lab[d])||'Sin dato':(M.yard&&M.yard[d])||'Sin dato';
 return{k:c.k,h:t[1],c:c.n,f,s:c.src==='yard'?'The Yard':'Hybrid Lab',morning:t[1]<'13:00',code:t[0]}}
const dir=p=>!p||p.code==='HIIT'?0:/inferior|piernas/i.test(p.f)?'low':/superior|brazos/i.test(p.f)?'up':0;
const CACHE={};
function plan(ym){if(CACHE[ym])return CACHE[ym];const n=dim(ym),Y={},H={};let prev=null;
 let wk=[];const flush=()=>{const days=wk.filter(d=>{const w=dowOf(ym,d);return w>=1&&w<=4});
  const as={};let lo=0,upn=0;for(const d of days){const t=dir(pmOf(ym,d));if(t==='low'){as[d]='up';upn++}else if(t==='up'){as[d]='low';lo++}}
  for(const d of days){if(as[d])continue;as[d]=lo<upn?'low':upn<lo?'up':(prev==='up'?'low':'up');as[d]==='low'?lo++:upn++;prev=as[d]}
  let fl=0,fu=0;for(const d of days){if(as[d]==='low'){Y[d]=fl++?'D':'A'}else{Y[d]=fu++?'E':'B'}prev=as[d]}
  for(const d of wk)if(dowOf(ym,d)===5)Y[d]='YC';wk=[]};
 for(let d=1;d<=n;d++){const w=dowOf(ym,d),p=pmOf(ym,d);
  if(w>=1&&w<=5&&!(p&&p.morning)){wk.push(d);H[d]={1:'HR1',2:'HF1',3:'HR2',4:'HF2',5:'HR3'}[w]}
  if(w===0||d===n)flush()}
 return CACHE[ym]={yolanda:Y,helena:H}}
function phase(ym,d){const w1=dowOf(ym,1),first=w1===1?1:1+((8-w1)%7);if(d<first)return{n:'Semana de transición',rir:'3',half:0,txt:'Días sueltos antes del primer lunes: pesos cómodos.'};
 const k=Math.floor((d-first)/7)%4;return[{n:'Semana 1',rir:'3',half:0,txt:'Afina técnica, mejor quedarse corta.'},{n:'Semana 2',rir:'2',half:0,txt:'Sube carga donde te sobraron repeticiones.'},{n:'Semana 3',rir:'1',half:0,txt:'La semana más exigente del bloque.'},{n:'Semana 4 · descarga',rir:'3-4',half:1,txt:'Mitad de series, pesos cómodos y cardio más corto.'}][k]}
function runPlan(type,ym,d){const w1=dowOf(ym,1),first=w1===1?1:1+((8-w1)%7),k=d<first?-1:Math.floor((d-first)/7)%4;
 const [y,m]=ym.split('-').map(Number),mo=Math.max(0,(y-2026)*12+m-12),bump=mo*2;
 const pick=(arr,tr)=>k<0?tr:arr[k];
 if(type==='easy'){const r=Math.min(40,pick([30,33,36,25],30)+(k===3?0:bump));return{b:[['Caminar rápido para calentar',5],['Correr suave, en zona 2',r],['Caminar, vuelta a la calma',3]],o:'Ritmo en el que puedes hablar con frases completas. Si te cuesta hablar, baja la velocidad.'}}
 if(type==='long'){const r=Math.min(40,pick([35,38,40,28],33)+(k===3?0:bump));return{b:[['Caminar rápido para calentar',3],['Correr suave sin parar',r],['Caminar',2]],o:'Es la carrera más larga de la semana: lo importante es aguantar el tiempo, no la velocidad.',cap:r>=40}}
 const n=Math.min(8,pick([5,6,7,4],5)+(k===3?0:Math.floor(bump/2)));return{b:[['Caminar rápido',3],['Correr suave',10],[n+' × (1 min a ritmo alegre + 2 min suave)',n*3],['Correr suave y caminar al final',5]],o:'Ritmo alegre: puedes decir frases cortas, pero no conversar. No es un sprint.'}}
const mins=(m,ym,d)=>phase(ym,d).half?Math.max(10,Math.round(m*0.7/5)*5):m;
function why(ym,d,a){const s=SES[a],p=pmOf(ym,d),f=p?p.f.toLowerCase():'';
 if(!p)return s.card?'Cardio suave toda la sesión.':'Hoy no hay clase por la tarde.';
 if(s.run){const rp=runPlan(s.run,ym,d);return (s.run==='easy'?'Rodaje suave para ir cogiendo fondo de cara a una media maratón.':s.run==='fart'?'Cambios de ritmo cortos para mejorar la velocidad sin cargar las piernas.':'Rodaje largo: el que más fondo da.'+(rp.cap?' Ya llega al máximo que cabe en 45 minutos; para preparar la media hará falta añadir una tirada más larga el fin de semana.':''))+(p?' Por la tarde: '+p.c+'.':'')}
 if(a==='YC')return 'Día de cardio completo, sin pesas: llegas a la clase de la tarde ('+f+') sin fatiga muscular.';
 if(s.card)return 'Cardio suave toda la sesión. La intensidad la pone la clase de la tarde ('+p.c+(p.code==='HIIT'?'':', '+f)+').';
 if(s.fb){const t=dir(p);return 'Full body corto, de 45 minutos. Por la tarde toca '+f+(t==='low'?': si notas las piernas cargadas, baja un punto la carga de los ejercicios de pierna.':t==='up'?': si notas los hombros cargados, baja un punto la carga de los empujes.':'.')}
 if(p.code==='HIIT')return 'El HIIT de la tarde mueve todo el cuerpo. '+(s.low?'Hoy haces pierna por la mañana: en los saltos de la tarde, baja la intensidad si las notas cargadas.':'Por la mañana tren superior, así las piernas llegan frescas al HIIT.');
 if(!dir(p))return 'Por la tarde toca '+f+'. Por la mañana trabajas '+(s.low?'tren inferior':'tren superior')+' para equilibrar la semana.';
 return 'Por la tarde toca '+f+', así que por la mañana trabajas '+(s.low?'tren inferior':'tren superior')+' y no repites grupo muscular el mismo día.'}
/* ===================== estado y datos locales ===================== */
let U='yolanda';{const v=LS.get('fz-user',null);if(USERS[v])U=v}
let tab='hoy',statsEx=null;
const DB={};
function dbOf(u){if(!DB[u]){const raw=LS.get(USERS[u].key,{}),o={};let mig=0;for(const k in raw){const m=k.match(/^(\d{1,2}):(.+)$/);if(m){o['2026-12-'+pad(m[1])+':'+m[2]]=raw[k];mig=1}else o[k]=raw[k]}DB[u]=o;if(mig)LS.set(USERS[u].key,o)}return DB[u]}
const db=()=>dbOf(U);
const dk=(ym,d)=>ym+'-'+pad(d);
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=v=>String(v).replace(/[^0-9.,]/g,'');
function save(key){LS.set(USERS[U].key,db());if(key)queuePush(U,key)}
const rec=k=>{const b=db(),key=dk(YM,sel)+':'+k;return b[key]||(b[key]={w:[],x:[]})};
const view=k=>db()[dk(YM,sel)+':'+k]||{w:[],x:[]};
const empty=r=>!r||!((r.w||[]).some(v=>+v)||(r.x||[]).some(Boolean));
function lastKg(k){const b=db(),img=EX[k].i,now=dk(YM,sel);let best=null;
 for(const key in b){const i=key.indexOf(':'),dd=key.slice(0,i),kk=key.slice(i+1);if(dd>=now||!EX[kk]||EX[kk].i!==img)continue;const r=b[key];if(r.w&&r.w.some(v=>v)&&(!best||dd>best.d))best={d:dd,w:r.w.filter(v=>v)}}
 if(best){const p=best.d.split('-');best.lbl=(+p[2])+' '+MES[+p[1]-1].slice(0,3)}return best}
const nSets=(k,ym,d)=>phase(ym,d).half?Math.ceil(EX[k].s/2):EX[k].s;
function dayDone(ym,d,u){u=u||U;const a=plan(ym)[u][d];if(!a)return false;const s=SES[a],b=dbOf(u),p=dk(ym,d)+':';
 if(s.run){const r=b[p+'run'];return !!(r&&r.x&&r.x[0])}
 return s.ex.every(k=>{const r=b[p+k];return r&&r.x&&r.x.filter(Boolean).length>=nSets(k,ym,d)})&&s.cs.every(([k])=>{const r=b[p+k];return r&&r.x&&r.x[0]})}
const $=id=>document.getElementById(id);
const todayIn=ym=>ym===TYM?T.getDate():0;
let sel=todayIn(YM)||1;

/* ===================== Supabase (opcional) ===================== */
const CFG=window.EVOLFIT_CONFIG||{};let sb=null,session=null,sbReady=false,syncState='local',WATCH=[];
const CLOUD=!!(CFG.supabaseUrl&&CFG.supabaseKey);
const pend=new Map();let pushT=null;
function queuePush(u,key){if(!sb||!session)return;pend.set(u+'|'+key,1);clearTimeout(pushT);pushT=setTimeout(flush,700)}
async function flush(){if(!sb||!session||!pend.size)return;const rows=[];for(const id of pend.keys()){const [u,key]=id.split('|'),i=key.indexOf(':');rows.push({persona:u,day:key.slice(0,i),exercise:key.slice(i+1),data:dbOf(u)[key]||{w:[],x:[]},updated_at:new Date().toISOString()})}
 pend.clear();setSync('sync');const {error}=await sb.from('day_logs').upsert(rows,{onConflict:'persona,day,exercise'});setSync(error?'error':'ok');if(error)for(const r of rows)pend.set(r.persona+'|'+r.day+':'+r.exercise,1)}
async function pushMonth(ym){if(!sb||!session)return;setSync('sync');const {error}=await sb.from('months').upsert({ym,data:LOCM[ym],updated_at:new Date().toISOString()});setSync(error?'error':'ok')}
async function pullAll(){if(!sb||!session)return;setSync('sync');
 try{const L=await sb.from('day_logs').select('persona,day,exercise,data').limit(20000);if(L.error)throw L.error;
  const seen=new Set();for(const r of L.data||[]){if(!USERS[r.persona])continue;const key=String(r.day).slice(0,10)+':'+r.exercise;const v=r.data||{};dbOf(r.persona)[key]={w:Array.isArray(v.w)?v.w.map(x=>+clean(x)||0):[],x:Array.isArray(v.x)?v.x.map(Boolean):[]};seen.add(r.persona+'|'+key)}
  for(const u in USERS){LS.set(USERS[u].key,dbOf(u));for(const key in dbOf(u))if(!seen.has(u+'|'+key)&&!empty(dbOf(u)[key]))pend.set(u+'|'+key,1)}
  const M=await sb.from('months').select('ym,data');if(!M.error){const rem={};for(const r of M.data||[])rem[r.ym]=r.data;const ok=validMonths(rem)||{};const localOnly=Object.keys(LOCM).filter(k=>!ok[k]);Object.assign(LOCM,ok);LS.set('fz-months',LOCM);for(const k in CACHE)delete CACHE[k];for(const k of localOnly)pushMonth(k)}
  const W=await sb.from('watch_workouts').select('persona,start_at,name,duration_min,distance_km,kcal,avg_hr').order('start_at',{ascending:false}).limit(500);WATCH=W.error?[]:(W.data||[]);
  setSync('ok');flush();render()}catch(e){setSync('error')}}
function setSync(s){syncState=s;const el=$('sync');if(!el)return;const t={local:'Modo local: configura Supabase',sync:'Sincronizando…',ok:'Sincronizado',error:'Sin conexión: se guarda en el móvil',out:'Inicia sesión para sincronizar'}[s];el.textContent=t;el.dataset.s=s}
function initSB(){if(!CFG.supabaseUrl||!CFG.supabaseKey){setSync('local');return}
 const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
 sc.onload=async()=>{try{sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey);const {data}=await sb.auth.getSession();session=data.session;sbReady=true;
  sb.auth.onAuthStateChange((ev,s)=>{const was=!!session;session=s;if(s&&!was){if(tab==='cuenta')tab='hoy';pullAll()}if(!s){setSync('out');render()}});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&session)pullAll()});
  if(session)pullAll();else{setSync('out');render()}}catch(e){setSync('error')}};
 sc.onerror=()=>setSync('error');document.head.appendChild(sc)}

/* ===================== cabecera y navegación ===================== */
function drawTop(){const ks=ymKeys(),i=ks.indexOf(YM);$('mname').textContent=ymName(YM);$('mprev').disabled=i<=0;$('mnext').disabled=i>=ks.length-1;
 $('mbar').hidden=!(tab==='hoy'||tab==='stats');
 for(const b of document.querySelectorAll('.who button'))b.setAttribute('aria-pressed',b.dataset.u===U);
 for(const b of document.querySelectorAll('.tabs button'))b.setAttribute('aria-current',b.dataset.t===tab?'page':'false')}
const strip=$('strip');
function drawStrip(){if(tab!=='hoy'){strip.hidden=true;return}strip.hidden=false;
 let h='';const P=plan(YM)[U],td=todayIn(YM),n=dim(YM),before=YM<TYM;
 for(let d=1;d<=n;d++){const p=pmOf(YM,d),a=P[d],s=a&&SES[a];
  h+='<button class="d'+((before||d<td)?' past':'')+(d===td?' today':'')+(d===sel?' sel':'')+(dayDone(YM,d)?' done':'')+'" data-d="'+d+'" aria-label="'+WD[dowOf(YM,d)]+' '+d+(s?', '+s.n:'')+'"><small>'+WS[dowOf(YM,d)]+'</small><b>'+d+'</b><span class="dots"><i class="'+(s?(s.card?'c':'f'):'n')+'"></i><i class="'+(p?p.k:'n')+'"></i></span></button>'}
 strip.innerHTML=h;const el=strip.querySelector('.sel');if(el)strip.scrollLeft=el.offsetLeft-strip.clientWidth/2+el.offsetWidth/2}
strip.addEventListener('click',e=>{const b=e.target.closest('.d[data-d]');if(b)go(+b.dataset.d)});

/* ===================== HOY ===================== */
const restTxt=t=>t>=60?Math.floor(t/60)+':'+pad(t%60)+' min':t+' s';
function ccard(k,m){const e=EX[k],r=view(k);
 return '<article class="card cardio"><div class="cb"><div class="ct"><h4>'+e.n+'</h4><span class="pill c">'+mins(m,YM,sel)+' min</span></div><p class="sub">Zona 2: puedes hablar con frases completas</p><p class="note">'+e.o+'</p><button class="done" data-k="'+k+'" data-s="0" aria-pressed="'+!!r.x[0]+'">'+(r.x[0]?'Hecho':'Marcar como hecho')+'</button></div></article>'}
function card(k,i){const e=EX[k],r=view(k),ph=phase(YM,sel),n=nSets(k,YM,sel),L=e.kg===0?null:lastKg(k);let s='';
 for(let j=0;j<n;j++)s+='<div class="set"><button data-k="'+k+'" data-s="'+j+'" aria-pressed="'+!!r.x[j]+'" aria-label="Serie '+(j+1)+' hecha">'+(j+1)+'</button>'+(e.kg===0?'<span class="u">hecha</span>':'<input id="w-'+U+'-'+dk(YM,sel)+'-'+k+'-'+j+'" inputmode="decimal" aria-label="Kilos serie '+(j+1)+'" data-k="'+k+'" data-s="'+j+'" value="'+(r.w[j]?clean(r.w[j]):'')+'"><span class="u">kg</span>')+'</div>';
 return '<article class="card"><div class="ph"><img src="img/'+e.i+'-0.jpg" alt="'+e.n+', posición inicial" loading="lazy"><img class="b" src="img/'+e.i+'-1.jpg" alt="" loading="lazy"><span class="num">'+(i+1)+'</span></div><div class="cb"><h4>'+e.n+'</h4><div class="chips"><span class="pill">'+n+' × '+e.r+'</span><span class="pill o">RIR '+ph.rir+'</span><span class="pill g">Descanso '+restTxt(e.t)+'</span></div><p class="note">'+e.o+'</p>'+(L?'<p class="last">Último registro ('+L.lbl+'): '+L.w.map(clean).join(' / ')+' kg</p>':'')+'<div class="sets">'+s+'</div><button class="restb" data-t="'+e.t+'">Iniciar descanso · '+restTxt(e.t)+'</button></div></article>'}
function warm(s){
 if(s.run)return '<li>Pon la cinta al 1 % de inclinación: se parece más a correr en la calle.</li><li>Sigue los bloques de la tarjeta en orden, mirando el reloj de la cinta.</li><li>Zancada corta y cadencia ágil; mira al frente, no a los pies.</li><li>Al terminar, 3-5 minutos de estiramientos de gemelos, isquios y cadera.</li>';
 if(s.card)return '<li>Los primeros 5 minutos de la primera máquina, muy suaves.</li><li>Sube poco a poco hasta un ritmo en el que puedas hablar con frases completas y mantenlo.</li><li>Los últimos 3 minutos, baja el ritmo para volver a la calma.</li><li>Al terminar, 3-5 minutos de estiramientos de cadera y gemelos.</li>';
 if(s.fb)return '<li>3 minutos de bici o elíptica suave.</li><li>8 círculos de cadera por lado, 8 gato-camello y 10 aperturas con goma.</li><li>Una serie ligera del primer ejercicio antes de las series de trabajo.</li><li>Descansos cortos, de 60 a 75 s: así cabe todo en 45 minutos.</li>';
 return '<li>4 min de cardio suave en bici, remo o elíptica.</li><li>8 círculos de cadera por lado, 8 gato-camello y 8 rotaciones torácicas por lado.</li><li>'+(s.low?'12 puentes de glúteo y 10 pasos laterales con goma por lado.':'15 aperturas con goma y 10 rotaciones externas de hombro por lado.')+'</li><li>2-3 series de aproximación del primer ejercicio, subiendo al 50 %, 70 % y 85 % del peso de trabajo.</li>'}
function progressOf(d){const a=plan(YM)[U][d];if(!a)return null;const s=SES[a],b=db(),p=dk(YM,d)+':';let tot=0,done=0;
 if(s.run){tot=1;done=b[p+'run']&&b[p+'run'].x&&b[p+'run'].x[0]?1:0}
 for(const k of s.ex){const n=nSets(k,YM,d);tot+=n;const r=b[p+k];done+=Math.min(n,r&&r.x?r.x.filter(Boolean).length:0)}
 for(const [k] of s.cs){tot++;const r=b[p+k];if(r&&r.x&&r.x[0])done++}
 return{tot,done}}
function ring(pct,label,sub){const R=34,C=2*Math.PI*R,o=C*(1-Math.min(1,pct));
 return '<div class="ring"><svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="'+R+'" class="rt"/><circle cx="42" cy="42" r="'+R+'" class="rv" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+o.toFixed(1)+'"/></svg><div class="rl"><b>'+label+'</b><small>'+sub+'</small></div></div>'}
function renderHoy(){const d=sel,a=plan(YM)[U][d],p=pmOf(YM,d),ph=phase(YM,d),w=dowOf(YM,d),s=a&&SES[a],F=(months()[YM].fest||{})[d],pr=progressOf(d);
 let h='<section class="hero card"><div class="ht"><p class="eyebrow">'+WD[w]+' '+d+' de '+MES[+YM.slice(5)-1]+'</p><h2>'+(s?s.n:'Sin sesión de sala')+'</h2><div class="chips">'+(s?'<span class="pill">'+s.d+'</span><span class="pill o">'+ph.n+(s.ex.length?' · RIR '+ph.rir:'')+'</span>':'')+(F?'<span class="pill w">'+esc(F)+': confirma horario</span>':'')+'</div></div>'+(pr?ring(pr.tot?pr.done/pr.tot:0,(pr.tot?Math.round(pr.done/pr.tot*100):0)+'%',pr.done+' de '+pr.tot):'')+'</section>';
 h+='<p class="why">'+(s?why(YM,d,a)+(s.ex.length?' '+ph.txt:''):(p&&p.morning?'La clase es por la mañana, así que no hay sesión de sala. Si os quedáis con ganas, 20-30 min de caminata.':'Día de descanso. Si os apetece, 20-30 min de caminata.'))+'</p>';
 if(s){h+='<section class="blk"><h3>'+(s.card?'Cómo hacerlo':'Calentamiento')+'</h3><ol class="warm card">'+warm(s)+'</ol></section>';
  if(s.ex.length)h+='<section class="blk"><h3>'+(s.fb?'Full body':'Fuerza')+' <small>'+s.ex.length+' ejercicios'+(ph.half?' · descarga':'')+'</small></h3><div class="cards">'+s.ex.map((k,i)=>card(k,i)).join('')+'</div></section>';
  if(s.run){const rp=runPlan(s.run,YM,d),tot=rp.b.reduce((t,x)=>t+x[1],0),r=view('run');h+='<section class="blk"><h3>Carrera en cinta <small>'+tot+' min</small></h3><div class="cards"><article class="card cardio"><div class="cb"><ol class="steps">'+rp.b.map(x=>'<li><span>'+x[0]+'</span><b>'+x[1]+' min</b></li>').join('')+'</ol><p class="note">'+rp.o+'</p><button class="done" data-k="run" data-s="0" aria-pressed="'+!!r.x[0]+'">'+(r.x[0]?'Hecho':'Marcar como hecho')+'</button></div></article></div></section>'}
  if(s.cs.length)h+='<section class="blk"><h3>Cardio <small>'+(s.ex.length?'al terminar la fuerza':s.cs.reduce((t,c)=>t+mins(c[1],YM,d),0)+' min')+'</small></h3><div class="cards">'+s.cs.map(c=>ccard(c[0],c[1])).join('')+'</div></section>'}
 if(p)h+='<section class="blk"><h3>'+(p.morning?'Clase de las '+p.h:'Clase de la tarde')+'</h3><div class="card pm '+p.k+'"><div><small>'+p.s+'</small><b>'+p.h+' · '+p.c+'</b></div><span class="pill">'+esc(p.f)+'</span></div></section>';
 h+='<div class="nav"><button id="prev"'+(d===1?' disabled':'')+'>Día anterior</button>'+(todayIn(YM)&&d!==todayIn(YM)?'<button id="hoy">Hoy</button>':'')+'<button id="next"'+(d===dim(YM)?' disabled':'')+'>Día siguiente</button></div>';
 $('main').innerHTML=h;const pv=$('prev'),nx=$('next'),hy=$('hoy');if(pv)pv.onclick=()=>go(d-1,1);if(nx)nx.onclick=()=>go(d+1,1);if(hy)hy.onclick=()=>go(todayIn(YM),1)}

/* ===================== ESTADÍSTICAS ===================== */
function monthStats(ym,u){const P=plan(ym)[u],n=dim(ym),lim=ym<TYM?n:ym===TYM?T.getDate():0,b=dbOf(u);
 let planned=0,done=0,sets=0,cardio=0,weeks={};
 for(let d=1;d<=n;d++){const a=P[d];if(!a)continue;const s=SES[a],p=dk(ym,d)+':';const wk=Math.floor((d-1+((dowOf(ym,1)+6)%7))/7);weeks[wk]=weeks[wk]||{p:0,d:0,label:''};weeks[wk].p++;
  if(d<=lim)planned++;const ok=dayDone(ym,d,u);if(ok){done++;weeks[wk].d++}
  for(const k of s.ex){const r=b[p+k];if(r&&r.x)sets+=r.x.filter(Boolean).length}
  for(const [k,m] of s.cs){const r=b[p+k];if(r&&r.x&&r.x[0])cardio+=mins(m,ym,d)}
  if(s.run){const r=b[p+'run'];if(r&&r.x&&r.x[0])cardio+=runPlan(s.run,ym,d).b.reduce((t,x)=>t+x[1],0)}}
 return{planned,done,sets,cardio,weeks:Object.keys(weeks).sort((x,y)=>x-y).map((k,i)=>({n:'Sem '+(i+1),...weeks[k]})),total:Object.values(P).length}}
function exSeries(u){const b=dbOf(u),byImg={};
 for(const key in b){const i=key.indexOf(':'),day=key.slice(0,i),k=key.slice(i+1),e=EX[k];if(!e||e.kg===0||e.c)continue;const r=b[key],mx=Math.max(0,...(r.w||[]).map(Number).filter(x=>x>0));if(!mx)continue;
  const id=e.i;(byImg[id]=byImg[id]||{n:e.n,pts:{}}).pts[day]=Math.max(byImg[id].pts[day]||0,mx)}
 return byImg}
function renderStats(){const st=monthStats(YM,U),series=exSeries(U),ids=Object.keys(series).sort((a,b)=>series[a].n.localeCompare(series[b].n,'es'));
 if(!statsEx||!series[statsEx])statsEx=ids[0]||null;
 const pct=st.planned?st.done/st.planned:0,wm=WATCH.filter(x=>x.persona===U&&String(x.start_at).slice(0,7)===YM);
 let h='<section class="hero card"><div class="ht"><p class="eyebrow">'+USERS[U].n+' · '+ymName(YM)+'</p><h2>Estadísticas</h2><p class="sub">'+(st.planned?st.done+' de '+st.planned+' sesiones hechas hasta hoy':'El mes todavía no ha empezado')+'</p></div>'+ring(pct,Math.round(pct*100)+'%','cumplido')+'</section>';
 h+='<section class="kpis"><div class="card kpi"><small>Sesiones hechas</small><b>'+st.done+'</b><span>de '+st.total+' del mes</span></div><div class="card kpi"><small>Series completadas</small><b>'+st.sets+'</b><span>de fuerza</span></div><div class="card kpi"><small>Cardio y carrera</small><b>'+st.cardio+'</b><span>minutos</span></div><div class="card kpi"><small>Apple Watch</small><b>'+wm.length+'</b><span>entrenos recibidos</span></div></section>';
 const mx=Math.max(1,...st.weeks.map(w=>w.p));
 h+='<section class="blk"><h3>Sesiones por semana</h3><div class="card bars">'+st.weeks.map(w=>'<div class="bar"><span class="bl">'+w.n+'</span><div class="bt"><i class="bp" style="width:'+(w.p/mx*100)+'%"></i><i class="bd" style="width:'+(w.d/mx*100)+'%"></i></div><span class="bv">'+w.d+'/'+w.p+'</span></div>').join('')+'<p class="legend"><i class="bd"></i>Hechas <i class="bp"></i>Previstas</p></div></section>';
 h+='<section class="blk"><h3>Progresión de cargas</h3><div class="card">'+(ids.length?'<label class="lab" for="sx">Ejercicio</label><select id="sx" class="inp">'+ids.map(id=>'<option value="'+id+'"'+(id===statsEx?' selected':'')+'>'+series[id].n+'</option>').join('')+'</select><div class="fig" id="fig"></div><p class="sub" id="figcap"></p>':'<p class="sub">Cuando apuntes kilos en tus series, aquí verás cómo sube la carga de cada ejercicio.</p>')+'</div></section>';
 h+='<section class="blk"><h3>Apple Watch</h3><div class="card">'+(wm.length?'<ul class="wl">'+wm.map(x=>'<li><div><b>'+esc(x.name)+'</b><small>'+esc(String(x.start_at).slice(8,10))+' '+MES[+YM.slice(5)-1].slice(0,3)+'</small></div><span>'+(x.duration_min?Math.round(x.duration_min)+' min':'')+(x.distance_km?' · '+(+x.distance_km).toFixed(1)+' km':'')+(x.avg_hr?' · '+Math.round(x.avg_hr)+' ppm':'')+'</span></li>').join('')+'</ul>':'<p class="sub">'+(sb&&session?'Todavía no ha llegado ningún entreno del reloj este mes.':'Los entrenos del Apple Watch aparecen aquí cuando la app está conectada a Supabase y Health Auto Export los envía. Los pasos están en el README.')+'</p>')+'</div></section>';
 $('main').innerHTML=h;
 const sx=$('sx');if(sx)sx.onchange=()=>{statsEx=sx.value;drawLine(series[statsEx])};if(statsEx)drawLine(series[statsEx])}
let lineRO=null;
function drawLine(se){const f=$('fig');if(!f||!se)return;const pts=Object.keys(se.pts).sort().map(d=>[d,se.pts[d]]);
 const cap=$('figcap');if(pts.length){const a=pts[0][1],z=pts[pts.length-1][1],dif=z-a;cap.textContent=pts.length===1?'Un registro: '+z+' kg. Con más sesiones verás la tendencia.':'De '+a+' a '+z+' kg en '+pts.length+' sesiones ('+(dif>=0?'+':'')+(Math.round(dif*10)/10)+' kg).'}
 const draw=()=>{const W=f.clientWidth,H=f.clientHeight;if(!W)return;const L=44,R=18,Tp=16,B=28;const ys=pts.map(p=>p[1]),lo=Math.floor(Math.min(...ys)*0.9),hi=Math.ceil(Math.max(...ys)*1.05)||1;
  const x=i=>L+(pts.length===1?(W-L-R)/2:i*(W-L-R)/(pts.length-1)),y=v=>Tp+(H-Tp-B)*(1-(v-lo)/((hi-lo)||1));
  let s='<svg width="'+W+'" height="'+H+'" role="img" aria-label="Kilos máximos por sesión">';
  const ticks=[lo,Math.round((lo+hi)/2),hi];for(const t of ticks)s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(t)+'" y2="'+y(t)+'" class="gl"/><text x="'+(L-8)+'" y="'+(y(t)+4)+'" text-anchor="end" class="tx">'+t+'</text>';
  s+='<path d="'+pts.map((p,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(p[1]).toFixed(1)).join('')+'" class="ln"/>';
  const step=Math.max(1,Math.ceil(pts.length/Math.max(2,Math.floor((W-L-R)/56))));
  pts.forEach((p,i)=>{s+='<circle cx="'+x(i)+'" cy="'+y(p[1])+'" r="4.5" class="pt"/>';if(i%step===0||i===pts.length-1){const dd=p[0].split('-');s+='<text x="'+x(i)+'" y="'+(H-8)+'" text-anchor="middle" class="tx">'+(+dd[2])+'/'+(+dd[1])+'</text>'}});
  f.innerHTML=s+'</svg>'};
 if(lineRO)lineRO.disconnect();lineRO=new ResizeObserver(draw);lineRO.observe(f);draw()}

/* ===================== PROGRAMAR ===================== */
let draft=null;
function nextYM(ym){let [y,m]=ym.split('-').map(Number);m++;if(m>12){m=1;y++}return y+'-'+pad(m)}
function newDraft(ym){const M=months(),src=M[ym]||M[ymKeys().filter(k=>k<ym).pop()]||DEC,ex=M[ym];
 return{ym,tpl:JSON.parse(JSON.stringify(src.tpl)),lab:ex?Object.assign({},ex.lab):{},yard:ex?Object.assign({},ex.yard):{},fest:ex&&ex.fest?Object.keys(ex.fest).join(', '):''}}
const SHORT={'Tren inferior':'Inferior','Tren superior':'Superior','Full body':'Full body','Core':'Core','Brazos':'Brazos','Piernas y core':'Piernas+core'};
function gridFor(srcKey){const ym=draft.ym,n=dim(ym),w1=dowOf(ym,1),lead=(w1+6)%7;let h='<div class="cg">'+['L','M','X','J','V','S','D'].map(x=>'<div class="ch">'+x+'</div>').join('');
 for(let i=0;i<lead;i++)h+='<div></div>';
 for(let d=1;d<=n;d++){const t=draft.tpl[dowOf(ym,d)],use=t&&CL[t[0]]&&CL[t[0]].src===srcKey,v=draft[srcKey][d]||'';
  h+='<label class="cd'+(use?'':' off')+'"><b>'+d+'</b>'+(use?'<select data-src="'+srcKey+'" data-d="'+d+'" aria-label="Día '+d+'"><option value="">—</option>'+FOCUS.map(f=>'<option value="'+f+'"'+(f===v?' selected':'')+'>'+SHORT[f]+'</option>').join('')+'</select>':'')+'</label>'}
 return h+'</div>'}
function missing(){let n=0;const ym=draft.ym;for(let d=1;d<=dim(ym);d++){const t=draft.tpl[dowOf(ym,d)],c=t&&CL[t[0]];if(c&&(c.src==='lab'||c.src==='yard')&&!draft[c.src][d])n++}return n}
function renderProg(){if(!draft)draft=newDraft(months()[TYM]?nextYM(TYM):TYM);const order=[1,2,3,4,5,6,0];
 const used=s=>order.some(w=>draft.tpl[w]&&CL[draft.tpl[w][0]]&&CL[draft.tpl[w][0]].src===s);
 let h='<section class="hero card"><div class="ht"><p class="eyebrow">Programar</p><h2>Plan de '+ymName(draft.ym)+'</h2><p class="sub">Introduce las clases de tarde. EVOLFIT calcula las mañanas de las dos: si la tarde es de tren inferior, por la mañana tren superior y al revés.</p></div></section>';
 h+='<section class="blk"><h3>1. Mes</h3><div class="card"><input type="month" id="cfg-ym" class="inp" value="'+draft.ym+'"></div></section>';
 h+='<section class="blk"><h3>2. Subir los calendarios del mes</h3><div class="card up"><p class="sub">Sube las tres imágenes que publica el gimnasio. EVOLFIT las lee y rellena el enfoque de cada día y las horas. Después revisa los desplegables.</p>'+
  [['f-hor','Horario de clases'],['f-yard','Calendario The Yard'],['f-lab','Calendario Hybrid Lab']].map(([id,l])=>'<label class="file" for="'+id+'"><span>'+l+'</span><input type="file" id="'+id+'" accept="image/*"><b class="fn" data-for="'+id+'">Elegir imagen</b></label>').join('')+
  '<button id="cfg-read" class="btn solid wide"'+(CLOUD&&session?'':' disabled')+'>Leer imágenes y rellenar</button><p class="sub" id="cfg-rmsg">'+(CLOUD&&session?'':'Para leer imágenes hace falta tener Supabase configurado y la sesión iniciada.')+'</p></div></section>';
 h+='<section class="blk"><h3>3. Clases de la semana</h3><div class="card tpl">'+order.map(w=>{const t=draft.tpl[w]||['NONE','18:00'];return '<div class="tr"><b>'+WD[w]+'</b><select id="tpl-c-'+w+'" data-w="'+w+'" class="inp">'+Object.keys(CL).map(k=>'<option value="'+k+'"'+(k===t[0]?' selected':'')+'>'+CL[k].n+'</option>').join('')+'</select><input type="time" id="tpl-h-'+w+'" data-w="'+w+'" class="inp" value="'+t[1]+'"'+(t[0]==='NONE'?' disabled':'')+'></div>'}).join('')+'<p class="sub">Una clase antes de las 13:00 cuenta como clase de mañana: ese día no hay sesión de sala.</p></div></section>';
 if(used('lab'))h+='<section class="blk"><h3>Calendario Hybrid Lab</h3><div class="card">'+gridFor('lab')+'</div></section>';
 if(used('yard'))h+='<section class="blk"><h3>Calendario The Yard</h3><div class="card">'+gridFor('yard')+'</div></section>';
 h+='<section class="blk"><h3>Festivos</h3><div class="card"><input id="cfg-fest" class="inp wide" inputmode="numeric" placeholder="Por ejemplo: 1, 6" value="'+esc(String(draft.fest).replace(/[^0-9, ]/g,''))+'"></div></section>';
 const miss=missing();
 h+='<div class="nav"><button id="cfg-go" class="solid">Generar programa</button></div><p class="sub" id="cfg-msg">'+(miss?'Faltan '+miss+' días por rellenar. Los que dejes en blanco se tratan como full body.':'')+'</p>';
 h+='<section class="blk"><h3>Pasar el plan a otro móvil</h3><div class="card"><p class="sub">'+(sb&&session?'Con la sesión iniciada, los meses se guardan en Supabase y llegan solos al otro móvil.':'Sin Supabase, copia el código y pégalo en el otro móvil.')+'</p><div class="row"><button id="cfg-copy" class="btn">Copiar código</button><button id="cfg-load" class="btn">Cargar código</button></div><textarea id="cfg-code" class="inp wide" rows="3" placeholder="Pega aquí el código"></textarea><p class="sub" id="cfg-msg2"></p></div></section>';
 $('main').innerHTML=h}
async function shrink(file){const bmp=await createImageBitmap(file);const k=Math.min(1,1800/Math.max(bmp.width,bmp.height));const c=document.createElement('canvas');c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);return c.toDataURL('image/jpeg',0.85).split(',')[1]}
async function readImages(){const msg=$('cfg-rmsg'),btn=$('cfg-read');const pick=id=>{const f=$(id);return f&&f.files&&f.files[0]};
 const files=[['timetable',pick('f-hor')],['yard',pick('f-yard')],['lab',pick('f-lab')]].filter(x=>x[1]);
 if(!files.length){msg.textContent='Elige al menos una imagen.';return}
 btn.disabled=true;msg.textContent='Leyendo las imágenes… tarda unos segundos.';
 try{const images=[];for(const [kind,f] of files)images.push({kind,data:await shrink(f)});
  const tpl={};for(const w in draft.tpl)tpl[w]={class:CL[draft.tpl[w][0]].n,time:draft.tpl[w][1]};
  const {data,error}=await sb.functions.invoke('read-schedule',{body:{ym:draft.ym,month:ymName(draft.ym),tpl,images}});
  if(error)throw error;const r=data||{};let n=0,t=0;
  for(const src of ['lab','yard']){const o=r[src]||{};for(const d in o){const dd=+d;if(FOCUS.includes(o[d])&&dd>=1&&dd<=dim(draft.ym)){const tp=draft.tpl[dowOf(draft.ym,dd)];if(tp&&CL[tp[0]]&&CL[tp[0]].src===src){draft[src][dd]=o[d];n++}}}}
  for(const w in r.times||{}){const v=r.times[w];if(draft.tpl[w]&&draft.tpl[w][0]!=='NONE'&&/^\d{2}:\d{2}$/.test(v)&&draft.tpl[w][1]!==v){draft.tpl[w][1]=v;t++}}
  render();const m2=$('cfg-rmsg');if(m2)m2.textContent='Leídos '+n+(n===1?' día':' días')+(t?(t===1?' y 1 hora cambiada':' y '+t+' horas cambiadas'):'')+'. Revisa los desplegables y pulsa «Generar programa».'+(r.notes?' Nota: '+String(r.notes).slice(0,200):'')}
 catch(err){msg.textContent='No se han podido leer las imágenes. Revisa que la función read-schedule esté desplegada. ('+String(err&&err.message||err).slice(0,120)+')';btn.disabled=false}}
function saveDraft(){const fest={};for(const x of String(draft.fest).split(/[^0-9]+/)){const d=+x;if(d>=1&&d<=dim(draft.ym))fest[d]='Festivo'}
 const ym=draft.ym,lab={},yard={};for(let d=1;d<=dim(ym);d++){const t=draft.tpl[dowOf(ym,d)],c=t&&CL[t[0]];if(c&&c.src==='lab')lab[d]=draft.lab[d]||'Full body';if(c&&c.src==='yard')yard[d]=draft.yard[d]||'Full body'}
 const old=months()[ym];if(old&&old.fest)for(const k in old.fest)if(fest[k])fest[k]=old.fest[k];
 LOCM[ym]={tpl:draft.tpl,lab,yard,fest};LS.set('fz-months',LOCM);delete CACHE[ym];pushMonth(ym);return ym}
function validMonths(o){if(!o||typeof o!=='object')return null;const r={};for(const k in o){const m=o[k];if(!/^\d{4}-\d{2}$/.test(k)||!m||typeof m.tpl!=='object')continue;
 const tpl={};for(const w in m.tpl){const t=m.tpl[w];if(Array.isArray(t)&&CL[t[0]]&&/^\d{2}:\d{2}$/.test(t[1]))tpl[w]=[t[0],t[1]]}
 const f=x=>{const o2={};for(const d in x||{})if(FOCUS.includes(x[d]))o2[+d]=x[d];return o2};const fe={};for(const d in m.fest||{})fe[+d]=String(m.fest[d]).slice(0,40);
 r[k]={tpl,lab:f(m.lab),yard:f(m.yard),fest:fe}}return r}

/* ===================== CUENTA ===================== */
function renderCuenta(){let h='<section class="hero card"><div class="ht"><p class="eyebrow">Cuenta</p><h2>Sincronización</h2><p class="sub" id="sync2"></p></div></section>';
 if(!CFG.supabaseUrl)h+='<section class="blk"><div class="card"><p>EVOLFIT funciona ahora en modo local: lo que apuntas se guarda solo en este móvil.</p><p class="sub">Para guardar los entrenos en la nube, ver las estadísticas en los dos móviles y recibir los datos del Apple Watch, rellena <b>config.js</b> con la URL y la clave publicable de tu proyecto de Supabase. Los pasos están en el README.</p></div></section>';
 else if(!session)h+='<section class="blk"><div class="card"><p>Inicia sesión para ver y guardar los entrenos. Todo se guarda en la base de datos de EVOLFIT y las dos veis los datos de la otra.</p><label class="lab" for="em">Tu correo</label><input id="em" type="email" class="inp wide" autocomplete="email" placeholder="nombre@correo.com"><button id="login" class="btn solid wide">Enviarme el enlace de acceso</button><p class="sub" id="lmsg">Te llega un correo con un enlace. Ábrelo en este móvil y quedas conectada. Solo pueden entrar los correos dados de alta.</p></div></section>';
 else h+='<section class="blk"><div class="card"><p>Conectada como <b id="who-em"></b>. Los entrenos de Yolanda y Helena se guardan en Supabase y se ven desde los dos móviles; el móvil solo guarda una copia temporal para cuando no hay cobertura.</p><div class="row"><button id="resync" class="btn">Sincronizar ahora</button><button id="logout" class="btn">Cerrar sesión</button></div></div></section>';
 h+='<section class="blk"><h3>Apple Watch</h3><div class="card"><p class="sub">Los entrenos del reloj llegan con la app de iPhone Health Auto Export, que los envía a la base de datos de EVOLFIT. Cada persona configura su propio iPhone con su nombre en la dirección de envío. Los pasos están en el README del repositorio.</p></div></section><footer>Fotos de ejercicios: Free Exercise DB, de dominio público. Calendarios de clases: Énergie Fitness Sabadell; confirma horarios en su app.</footer>';
 $('main').innerHTML=h;const s2=$('sync2');if(s2)s2.textContent=$('sync').textContent;const we=$('who-em');if(we&&session)we.textContent=session.user.email}

/* ===================== eventos ===================== */
const main=$('main');
main.addEventListener('change',e=>{const t=e.target;if(tab!=='prog')return;
 if(t.type==='file'){const fn=main.querySelector('.fn[data-for="'+t.id+'"]');if(fn)fn.textContent=t.files[0]?t.files[0].name:'Elegir imagen';return}
 if(t.id==='cfg-ym'&&/^\d{4}-\d{2}$/.test(t.value)){draft=newDraft(t.value);render();return}
 if(t.dataset.src){if(t.value)draft[t.dataset.src][t.dataset.d]=t.value;else delete draft[t.dataset.src][t.dataset.d];const m=missing();$('cfg-msg').textContent=m?'Faltan '+m+' días por rellenar. Los que dejes en blanco se tratan como full body.':'';return}
 if(t.id&&t.id.startsWith('tpl-c-')){draft.tpl[t.dataset.w]=[t.value,draft.tpl[t.dataset.w]?draft.tpl[t.dataset.w][1]:'18:00'];render();return}
 if(t.id&&t.id.startsWith('tpl-h-')){if(draft.tpl[t.dataset.w])draft.tpl[t.dataset.w][1]=t.value;return}
 if(t.id==='cfg-fest')draft.fest=t.value});
main.addEventListener('click',async e=>{const id=e.target.id;
 if(tab==='prog'){
  if(id==='cfg-read'){readImages();return}
  if(id==='cfg-go'){const ym=saveDraft();YM=ym;sel=todayIn(ym)||1;draft=null;setTab('hoy');return}
  if(id==='cfg-copy'){const txt=JSON.stringify(LOCM),ta=$('cfg-code');ta.value=txt;ta.select();try{await navigator.clipboard.writeText(txt);$('cfg-msg2').textContent='Código copiado. Envíalo y pégalo en el otro móvil.'}catch(x){$('cfg-msg2').textContent='Selecciona el texto del cuadro y cópialo.'}return}
  if(id==='cfg-load'){let o=null;try{o=validMonths(JSON.parse($('cfg-code').value))}catch(x){}
   if(!o||!Object.keys(o).length){$('cfg-msg2').textContent='El código no es válido. Cópialo entero desde el otro móvil.';return}
   Object.assign(LOCM,o);LS.set('fz-months',LOCM);for(const k in o){delete CACHE[k];pushMonth(k)}$('cfg-msg2').textContent='Cargados: '+Object.keys(o).map(ymName).join(', ')+'.';drawTop();return}
  return}
 if(tab==='cuenta'){
  if(id==='login'){const em=$('em').value.trim();if(!/^\S+@\S+\.\S+$/.test(em)){$('lmsg').textContent='Escribe un correo válido.';return}
   const {error}=await sb.auth.signInWithOtp({email:em,options:{emailRedirectTo:location.origin+location.pathname,shouldCreateUser:true}});$('lmsg').textContent=error?'No se ha podido enviar: '+error.message:'Enlace enviado. Revisa tu correo en este móvil.';return}
  if(id==='logout'){await sb.auth.signOut();session=null;for(const u in USERS){try{localStorage.removeItem(USERS[u].key)}catch(x){}delete DB[u]}try{localStorage.removeItem('fz-months')}catch(x){}for(const k in LOCM)delete LOCM[k];for(const k in CACHE)delete CACHE[k];WATCH=[];render();return}
  if(id==='resync'){pullAll();return}
  return}
 const b=e.target.closest('.set button,.done');if(b){const r=rec(b.dataset.k),j=+b.dataset.s;r.x[j]=!r.x[j];b.setAttribute('aria-pressed',r.x[j]);if(b.classList.contains('done'))b.textContent=r.x[j]?'Hecho':'Marcar como hecho';save(dk(YM,sel)+':'+b.dataset.k);drawStrip();
  const ring0=main.querySelector('.hero .ring');if(ring0){const pr=progressOf(sel);ring0.outerHTML=ring(pr.tot?pr.done/pr.tot:0,(pr.tot?Math.round(pr.done/pr.tot*100):0)+'%',pr.done+' de '+pr.tot)}
  const e2=EX[b.dataset.k];if(r.x[j]&&!e2.c)start(e2.t);return}
 const rb=e.target.closest('.restb');if(rb)start(+rb.dataset.t)});
main.addEventListener('input',e=>{if(tab!=='hoy')return;const i=e.target.closest('.set input');if(!i)return;const v=i.value.replace(',','.').replace(/[^0-9.]/g,'');rec(i.dataset.k).w[+i.dataset.s]=v?+v:0;save(dk(YM,sel)+':'+i.dataset.k)});
function render(){if(CLOUD&&sbReady&&!session)tab='cuenta';drawTop();drawStrip();if(tab==='stats')renderStats();else if(tab==='prog')renderProg();else if(tab==='cuenta')renderCuenta();else renderHoy()}
function go(n,top){sel=n;render();if(top)window.scrollTo({top:0,behavior:'smooth'})}
function setYM(ym){YM=ym;sel=todayIn(ym)||1;render()}
const HASH={hoy:'hoy',stats:'estadisticas',prog:'programar',cuenta:'cuenta'};
function setTab(t){tab=t;try{history.replaceState(null,'','#'+HASH[t])}catch(x){}render();window.scrollTo({top:0})}
$('mprev').onclick=()=>{const ks=ymKeys(),i=ks.indexOf(YM);if(i>0)setYM(ks[i-1])};
$('mnext').onclick=()=>{const ks=ymKeys(),i=ks.indexOf(YM);if(i<ks.length-1)setYM(ks[i+1])};
for(const b of document.querySelectorAll('.tabs button'))b.addEventListener('click',()=>setTab(b.dataset.t));
for(const b of document.querySelectorAll('.who button'))b.addEventListener('click',()=>{U=b.dataset.u;LS.set('fz-user',U);render()});
const tm=$('timer'),tt=$('tt');let left=0,iv=null;
function show(){const m=Math.floor(Math.max(left,0)/60),s=Math.max(left,0)%60;tt.textContent=m+':'+pad(s);tm.classList.toggle('end',left<=0)}
function tick(){clearInterval(iv);iv=setInterval(()=>{left--;show();if(left<=0){clearInterval(iv);try{navigator.vibrate&&navigator.vibrate(300)}catch(x){}}},1000)}
function start(t){left=t;tm.hidden=false;show();tick()}
$('t30').onclick=()=>{left=Math.max(left,0)+30;show();tick()};
$('tstop').onclick=()=>{clearInterval(iv);tm.hidden=true};
{const h=(location.hash||'').slice(1);for(const k in HASH)if(HASH[k]===h)tab=k}
render();initSB();
try{fetch('months.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{const o=validMonths(j);if(o&&Object.keys(o).length){FILEM=o;for(const k in o)delete CACHE[k];render()}}).catch(()=>{})}catch(e){}
try{if('serviceWorker' in navigator&&location.protocol==='https:'&&!/claude/.test(location.hostname))navigator.serviceWorker.register('sw.js')}catch(e){}
}
