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
const DOW_AM=[1,2,3,4,5];
function amDays(u){const v=prof(u).amDias;return Array.isArray(v)?v.map(Number):DOW_AM}
function amOff(ym,d,u){u=u||U;const r=dbOf(u)[dk(ym,d)+':_am'];if(r&&r.off!=null)return !!r.off;return !amDays(u).includes(dowOf(ym,d))}
function sesOf(ym,d,u){u=u||U;const a=plan(ym)[u][d];return a&&!amOff(ym,d,u)?a:null}
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=v=>String(v).replace(/[^0-9.,]/g,'');
function save(key){LS.set(USERS[U].key,db());if(key)queuePush(U,key)}
const rec=k=>{const b=db(),key=dk(YM,sel)+':'+k;return b[key]||(b[key]={w:[],x:[]})};
const view=k=>db()[dk(YM,sel)+':'+k]||{w:[],x:[]};
const empty=r=>!r||!((r.w||[]).some(v=>+v)||(r.x||[]).some(Boolean)||r.off!=null||r.note||r.pain||r.rir!=null);
function lastKg(k){const b=db(),img=EX[k].i,now=dk(YM,sel);let best=null;
 for(const key in b){const i=key.indexOf(':'),dd=key.slice(0,i),kk=key.slice(i+1);if(dd>=now||!EX[kk]||EX[kk].i!==img)continue;const r=b[key];if(r.w&&r.w.some(v=>v)&&(!best||dd>best.d))best={d:dd,w:r.w.filter(v=>v)}}
 if(best){const p=best.d.split('-');best.lbl=(+p[2])+' '+MES[+p[1]-1].slice(0,3)}return best}
function nSets(k,ym,d,u){u=u||U;let n=phase(ym,d).half?Math.ceil(EX[k].s/2):EX[k].s;const ov=activeOverride(u,ym,d);if(ov&&ov.vol)n=Math.max(1,n+ov.vol);return n}
function exList(ym,d,u){u=u||U;const a=sesOf(ym,d,u);if(!a)return[];const ov=activeOverride(u,ym,d),sw=(ov&&ov.swaps)||{};return SES[a].ex.map(k=>EX[sw[k]]?sw[k]:k)}
function dayDone(ym,d,u){u=u||U;const a=sesOf(ym,d,u);if(!a)return false;const s=SES[a],b=dbOf(u),p=dk(ym,d)+':';
 if(s.run){const r=b[p+'run'];return !!(r&&r.x&&r.x[0])}
 return exList(ym,d,u).every(k=>{const r=b[p+k];return r&&r.x&&r.x.filter(Boolean).length>=nSets(k,ym,d,u)})&&s.cs.every(([k])=>{const r=b[p+k];return r&&r.x&&r.x[0]})}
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
  const seen=new Set();for(const r of L.data||[]){if(!USERS[r.persona])continue;const key=String(r.day).slice(0,10)+':'+r.exercise;const v=r.data||{};dbOf(r.persona)[key]={w:Array.isArray(v.w)?v.w.map(x=>+clean(x)||0):[],r:Array.isArray(v.r)?v.r.map(x=>+clean(x)||0):[],x:Array.isArray(v.x)?v.x.map(Boolean):[],rir:v.rir==null?null:Math.max(0,Math.min(5,+v.rir||0)),pain:!!v.pain,note:String(v.note||'').slice(0,300),...(v.off!=null?{off:!!v.off}:{})};seen.add(r.persona+'|'+key)}
  for(const u in USERS){LS.set(USERS[u].key,dbOf(u));for(const key in dbOf(u))if(!seen.has(u+'|'+key)&&!empty(dbOf(u)[key]))pend.set(u+'|'+key,1)}
  const M=await sb.from('months').select('ym,data');if(!M.error){const rem={};for(const r of M.data||[])rem[r.ym]=r.data;const ok=validMonths(rem)||{};const localOnly=Object.keys(LOCM).filter(k=>!ok[k]);Object.assign(LOCM,ok);LS.set('fz-months',LOCM);for(const k in CACHE)delete CACHE[k];for(const k of localOnly)pushMonth(k)}
  const PR=await sb.from('profiles').select('persona,data');if(!PR.error){for(const r of PR.data||[])if(USERS[r.persona]&&r.data&&typeof r.data==='object')PROF[r.persona]=r.data;for(const u in USERS)if(PROF[u]&&!(PR.data||[]).some(r=>r.persona===u))saveProf(u);LS.set('evf-prof',PROF)}
  const RV=await sb.from('weekly_reviews').select('persona,week_start,status,answers,proposal');if(!RV.error){for(const r of RV.data||[])if(USERS[r.persona])REV[revKey(r.persona,String(r.week_start).slice(0,10))]={status:r.status,answers:r.answers||{},proposal:r.proposal};LS.set('evf-rev',REV)}
  loadChat();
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
 $('mbar').hidden=!(tab==='hoy'||tab==='stats'||tab==='nutri');const bt=['hoy','nutri','stats','coach'].includes(tab)?tab:'mas';
 for(const b of document.querySelectorAll('.who button'))b.setAttribute('aria-pressed',b.dataset.u===U);
 for(const b of document.querySelectorAll('.tabs button'))b.setAttribute('aria-current',b.dataset.t===bt?'page':'false')}
const strip=$('strip');
function drawStrip(){if(tab!=='hoy'&&tab!=='nutri'){strip.hidden=true;return}strip.hidden=false;
 let h='';const td=todayIn(YM),n=dim(YM),before=YM<TYM;
 for(let d=1;d<=n;d++){const p=pmOf(YM,d),a=sesOf(YM,d,U),s=a&&SES[a],off=amOff(YM,d,U);
  h+='<button class="d'+((before||d<td)?' past':'')+(d===td?' today':'')+(d===sel?' sel':'')+(dayDone(YM,d)?' done':'')+'" data-d="'+d+'" aria-label="'+WD[dowOf(YM,d)]+' '+d+(s?', '+s.n:'')+'"><small>'+WS[dowOf(YM,d)]+'</small><b>'+d+'</b><span class="dots"><i class="'+(s?(s.card?'c':'f'):'n')+'"></i><i class="'+(p?p.k:'n')+'"></i></span></button>'}
 strip.innerHTML=h;const el=strip.querySelector('.sel');if(el)strip.scrollLeft=el.offsetLeft-strip.clientWidth/2+el.offsetWidth/2}
strip.addEventListener('click',e=>{const b=e.target.closest('.d[data-d]');if(b)go(+b.dataset.d)});

/* ===================== HOY ===================== */
const restTxt=t=>t>=60?Math.floor(t/60)+':'+pad(t%60)+' min':t+' s';
function ccard(k,m){const e=EX[k],r=view(k);
 return '<article class="card cardio"><div class="cb"><div class="ct"><h4>'+e.n+'</h4><span class="pill c">'+mins(m,YM,sel)+' min</span></div><p class="sub">Zona 2: puedes hablar con frases completas</p><p class="note">'+e.o+'</p><button class="done" data-k="'+k+'" data-s="0" aria-pressed="'+!!r.x[0]+'">'+(r.x[0]?'Hecho':'Marcar como hecho')+'</button></div></article>'}
function card(k,i){const e=EX[k],r=view(k),ph=phase(YM,sel),n=nSets(k,YM,sel),A=advise(k),rr=repRange(e.r),base=dk(YM,sel)+'-'+k;let s='';
 for(let j=0;j<n;j++)s+='<div class="set'+(e.kg===0?' nk':'')+'"><button data-k="'+k+'" data-s="'+j+'" aria-pressed="'+!!r.x[j]+'" aria-label="Serie '+(j+1)+' hecha">'+(j+1)+'</button>'+(e.kg===0?'<span class="u">hecha</span>':'<label class="f"><input id="w-'+U+'-'+base+'-'+j+'" inputmode="decimal" data-f="w" data-k="'+k+'" data-s="'+j+'" placeholder="'+(A&&A.kg?clean(A.kg):'')+'" value="'+(r.w&&r.w[j]?clean(r.w[j]):'')+'"><span>kg</span></label>'+(rr?'<label class="f"><input id="r-'+U+'-'+base+'-'+j+'" inputmode="numeric" data-f="r" data-k="'+k+'" data-s="'+j+'" placeholder="'+rr[1]+'" value="'+(r.r&&r.r[j]?clean(r.r[j]):'')+'"><span>rep</span></label>':''))+'</div>';
 const rir=r.rir==null?'':String(r.rir);
 return '<article class="card"><div class="ph"><img src="img/'+e.i+'-0.jpg" alt="'+e.n+', posición inicial" loading="lazy"><img class="b" src="img/'+e.i+'-1.jpg" alt="" loading="lazy"><span class="num">'+(i+1)+'</span></div><div class="cb"><h4>'+e.n+'</h4><div class="chips"><span class="pill">'+n+' × '+e.r+'</span><span class="pill o">RIR '+ph.rir+'</span><span class="pill g">Descanso '+restTxt(e.t)+'</span></div><p class="note">'+e.o+'</p>'+(A?'<p class="adv'+(A.up?' up':A.warn?' warn':'')+'">'+(A.kg?'<b>Hoy: '+clean(A.kg)+' kg.</b> ':'')+A.t+'</p>':'')+'<div class="sets">'+s+'</div>'+
  (e.kg===0?'':'<div class="rir"><span>Repeticiones que te sobraban al acabar</span><div class="scale sm" data-k="'+k+'">'+['0','1','2','3','4'].map(v=>'<button type="button" data-rir="'+v+'" aria-pressed="'+(rir===v)+'">'+(v==='4'?'4+':v)+'</button>').join('')+'</div></div>')+
  '<div class="row2"><button class="pain" data-k="'+k+'" aria-pressed="'+!!r.pain+'">'+(r.pain?'Molestia anotada':'Tuve molestias')+'</button><button class="restb" data-t="'+e.t+'">Descanso · '+restTxt(e.t)+'</button></div><input class="inp wide noteinp" id="n-'+U+'-'+base+'" data-k="'+k+'" placeholder="Comentarios o sensaciones" value="'+esc(r.note||'')+'"></div></article>'}
function warm(s){
 if(s.run)return '<li>Pon la cinta al 1 % de inclinación: se parece más a correr en la calle.</li><li>Sigue los bloques de la tarjeta en orden, mirando el reloj de la cinta.</li><li>Zancada corta y cadencia ágil; mira al frente, no a los pies.</li><li>Al terminar, 3-5 minutos de estiramientos de gemelos, isquios y cadera.</li>';
 if(s.card)return '<li>Los primeros 5 minutos de la primera máquina, muy suaves.</li><li>Sube poco a poco hasta un ritmo en el que puedas hablar con frases completas y mantenlo.</li><li>Los últimos 3 minutos, baja el ritmo para volver a la calma.</li><li>Al terminar, 3-5 minutos de estiramientos de cadera y gemelos.</li>';
 if(s.fb)return '<li>3 minutos de bici o elíptica suave.</li><li>8 círculos de cadera por lado, 8 gato-camello y 10 aperturas con goma.</li><li>Una serie ligera del primer ejercicio antes de las series de trabajo.</li><li>Descansos cortos, de 60 a 75 s: así cabe todo en 45 minutos.</li>';
 return '<li>4 min de cardio suave en bici, remo o elíptica.</li><li>8 círculos de cadera por lado, 8 gato-camello y 8 rotaciones torácicas por lado.</li><li>'+(s.low?'12 puentes de glúteo y 10 pasos laterales con goma por lado.':'15 aperturas con goma y 10 rotaciones externas de hombro por lado.')+'</li><li>2-3 series de aproximación del primer ejercicio, subiendo al 50 %, 70 % y 85 % del peso de trabajo.</li>'}
function progressOf(d){const a=sesOf(YM,d,U);if(!a)return null;const s=SES[a],b=db(),p=dk(YM,d)+':';let tot=0,done=0;
 if(s.run){tot=1;done=b[p+'run']&&b[p+'run'].x&&b[p+'run'].x[0]?1:0}
 for(const k of exList(YM,d)){const n=nSets(k,YM,d);tot+=n;const r=b[p+k];done+=Math.min(n,r&&r.x?r.x.filter(Boolean).length:0)}
 for(const [k] of s.cs){tot++;const r=b[p+k];if(r&&r.x&&r.x[0])done++}
 return{tot,done}}
function ring(pct,label,sub){const R=34,C=2*Math.PI*R,o=C*(1-Math.min(1,pct));
 return '<div class="ring"><svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="'+R+'" class="rt"/><circle cx="42" cy="42" r="'+R+'" class="rv" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+o.toFixed(1)+'"/></svg><div class="rl"><b>'+label+'</b><small>'+sub+'</small></div></div>'}
function renderHoy(){const d=sel,a0=plan(YM)[U][d],off=a0&&amOff(YM,d,U),a=sesOf(YM,d,U),p=pmOf(YM,d),ph=phase(YM,d),w=dowOf(YM,d),s=a&&SES[a],F=(months()[YM].fest||{})[d],pr=progressOf(d);
 let h='<section class="hero card"><div class="ht"><p class="eyebrow">'+WD[w]+' '+d+' de '+MES[+YM.slice(5)-1]+'</p><h2>'+(s?s.n:off?'Mañana libre':'Sin sesión de sala')+'</h2><div class="chips">'+(s?'<span class="pill">'+s.d+'</span><span class="pill o">'+ph.n+(s.ex.length?' · RIR '+ph.rir:'')+'</span>':'')+(F?'<span class="pill w">'+esc(F)+': confirma horario</span>':'')+'</div></div>'+(pr?ring(pr.tot?pr.done/pr.tot:0,(pr.tot?Math.round(pr.done/pr.tot*100):0)+'%',pr.done+' de '+pr.tot):'')+'</section>';
 if(a0)h+='<button class="amtoggle'+(off?' on':'')+'" data-am="'+(off?'on':'off')+'">'+(off?'Hacer el entreno de esta mañana: '+esc(SES[a0].n):'Hoy no entreno por la mañana')+'</button>';
 const prw=pendingReview(U);if(prw&&d===todayIn(YM))h+='<button class="card banner" data-go="review"><b>Revisión semanal pendiente</b><span>Cuéntale al entrenador cómo fue la semana para ajustar la siguiente.</span></button>';
 h+='<p class="why">'+(s?why(YM,d,a)+(s.ex.length?' '+ph.txt:''):(off?'Has marcado que esta mañana no entrenas. La nutrición del día se calcula solo con la clase de la tarde.':p&&p.morning?'La clase es por la mañana, así que no hay sesión de sala. Si os quedáis con ganas, 20-30 min de caminata.':'Día de descanso. Si os apetece, 20-30 min de caminata.'))+'</p>';
 if(s){h+='<section class="blk"><h3>'+(s.card?'Cómo hacerlo':'Calentamiento')+'</h3><ol class="warm card">'+warm(s)+'</ol></section>';
  const EL=exList(YM,d),ov=activeOverride(U,YM,d);if(EL.length)h+='<section class="blk"><h3>'+(s.fb?'Full body':'Fuerza')+' <small>'+EL.length+' ejercicios'+(ph.half?' · descarga':'')+(ov&&ov.vol<0?' · una serie menos esta semana':'')+'</small></h3><div class="cards">'+EL.map((k,i)=>card(k,i)).join('')+'</div></section>';
  if(s.run){const rp=runPlan(s.run,YM,d),tot=rp.b.reduce((t,x)=>t+x[1],0),r=view('run');h+='<section class="blk"><h3>Carrera en cinta <small>'+tot+' min</small></h3><div class="cards"><article class="card cardio"><div class="cb"><ol class="steps">'+rp.b.map(x=>'<li><span>'+x[0]+'</span><b>'+x[1]+' min</b></li>').join('')+'</ol><p class="note">'+rp.o+'</p><button class="done" data-k="run" data-s="0" aria-pressed="'+!!r.x[0]+'">'+(r.x[0]?'Hecho':'Marcar como hecho')+'</button></div></article></div></section>'}
  if(s.cs.length)h+='<section class="blk"><h3>Cardio <small>'+(s.ex.length?'al terminar la fuerza':s.cs.reduce((t,c)=>t+mins(c[1],YM,d),0)+' min')+'</small></h3><div class="cards">'+s.cs.map(c=>ccard(c[0],c[1])).join('')+'</div></section>'}
 if(p)h+='<section class="blk"><h3>'+(p.morning?'Clase de las '+p.h:'Clase de la tarde')+'</h3><div class="card pm '+p.k+'"><div><small>'+p.s+'</small><b>'+p.h+' · '+p.c+'</b></div><span class="pill">'+esc(p.f)+'</span></div></section>';
 h+='<div class="nav"><button id="prev"'+(d===1?' disabled':'')+'>Día anterior</button>'+(todayIn(YM)&&d!==todayIn(YM)?'<button id="hoy">Hoy</button>':'')+'<button id="next"'+(d===dim(YM)?' disabled':'')+'>Día siguiente</button></div>';
 $('main').innerHTML=h;const pv=$('prev'),nx=$('next'),hy=$('hoy');if(pv)pv.onclick=()=>go(d-1,1);if(nx)nx.onclick=()=>go(d+1,1);if(hy)hy.onclick=()=>go(todayIn(YM),1)}

/* ===================== ESTADÍSTICAS ===================== */
function monthStats(ym,u){n=dim(ym),lim=ym<TYM?n:ym===TYM?T.getDate():0,b=dbOf(u);
 let planned=0,done=0,sets=0,cardio=0,weeks={};
 let total=0;for(let d=1;d<=n;d++){const a=sesOf(ym,d,u);if(!a)continue;total++;const s=SES[a],p=dk(ym,d)+':';const wk=Math.floor((d-1+((dowOf(ym,1)+6)%7))/7);weeks[wk]=weeks[wk]||{p:0,d:0,label:''};weeks[wk].p++;
  if(d<=lim)planned++;const ok=dayDone(ym,d,u);if(ok){done++;weeks[wk].d++}
  for(const k of exList(ym,d,u)){const r=b[p+k];if(r&&r.x)sets+=r.x.filter(Boolean).length}
  for(const [k,m] of s.cs){const r=b[p+k];if(r&&r.x&&r.x[0])cardio+=mins(m,ym,d)}
  if(s.run){const r=b[p+'run'];if(r&&r.x&&r.x[0])cardio+=runPlan(s.run,ym,d).b.reduce((t,x)=>t+x[1],0)}}
 return{planned,done,sets,cardio,weeks:Object.keys(weeks).sort((x,y)=>x-y).map((k,i)=>({n:'Sem '+(i+1),...weeks[k]})),total}}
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
 const WS=weekSets(U,YM,todayIn(YM)||dim(YM)),GR=['Piernas','Glúteo','Pecho','Espalda','Hombro','Brazos','Core'];
 h+='<section class="blk"><h3>Series por grupo muscular <small>'+(todayIn(YM)?'esta semana':'última semana del mes')+'</small></h3><div class="card bars">'+GR.map(g=>{const v=WS[g]||0;return '<div class="bar"><span class="bl">'+g+'</span><div class="bt"><i class="bp" style="width:100%"></i><i class="bd" style="width:'+Math.min(100,v/14*100)+'%"></i><i class="ref" style="left:'+(10/14*100)+'%"></i></div><span class="bv">'+v+'</span></div>'}).join('')+'<p class="legend"><i class="bd"></i>Series hechas <i class="refk"></i>Referencia de 10 series por músculo (Schoenfeld 2017). Las clases de tarde no cuentan aquí.</p></div></section>';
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
  if(id==='logout'){await sb.auth.signOut();session=null;for(const u in USERS){try{localStorage.removeItem(USERS[u].key)}catch(x){}delete DB[u]}try{localStorage.removeItem('fz-months');localStorage.removeItem('evf-prof');localStorage.removeItem('evf-rev')}catch(x){}PROF={};REV={};CHAT={};for(const k in LOCM)delete LOCM[k];for(const k in CACHE)delete CACHE[k];WATCH=[];render();return}
  if(id==='resync'){pullAll();return}
  return}
 const am=e.target.closest('[data-am]');if(am&&tab==='hoy'){const r=rec('_am');r.off=am.dataset.am==='off';save(dk(YM,sel)+':_am');render();return}
 const rb2=e.target.closest('.scale.sm button');if(rb2){const k=rb2.parentNode.dataset.k,r=rec(k);r.rir=r.rir!=null&&String(r.rir)===rb2.dataset.rir?null:+rb2.dataset.rir;for(const x of rb2.parentNode.children)x.setAttribute('aria-pressed',String(r.rir)===x.dataset.rir);save(dk(YM,sel)+':'+k);return}
 const pn=e.target.closest('.pain');if(pn){const r=rec(pn.dataset.k);r.pain=!r.pain;pn.setAttribute('aria-pressed',r.pain);pn.textContent=r.pain?'Molestia anotada':'Tuve molestias';save(dk(YM,sel)+':'+pn.dataset.k);return}
 const b=e.target.closest('.set button,.done');if(b){const r=rec(b.dataset.k),j=+b.dataset.s;r.x[j]=!r.x[j];b.setAttribute('aria-pressed',r.x[j]);if(b.classList.contains('done'))b.textContent=r.x[j]?'Hecho':'Marcar como hecho';save(dk(YM,sel)+':'+b.dataset.k);drawStrip();
  const ring0=main.querySelector('.hero .ring');if(ring0){const pr=progressOf(sel);ring0.outerHTML=ring(pr.tot?pr.done/pr.tot:0,(pr.tot?Math.round(pr.done/pr.tot*100):0)+'%',pr.done+' de '+pr.tot)}
  const e2=EX[b.dataset.k];if(r.x[j]&&!e2.c)start(e2.t);return}
 const rb=e.target.closest('.restb');if(rb)start(+rb.dataset.t)});
main.addEventListener('input',e=>{if(tab!=='hoy')return;const ni=e.target.closest('.noteinp');if(ni){rec(ni.dataset.k).note=ni.value.slice(0,300);save(dk(YM,sel)+':'+ni.dataset.k);return}const i=e.target.closest('.set input');if(!i)return;const v=i.value.replace(',','.').replace(/[^0-9.]/g,'');const r=rec(i.dataset.k),f=i.dataset.f==='r'?'r':'w';r[f]=r[f]||[];r[f][+i.dataset.s]=v?+v:0;save(dk(YM,sel)+':'+i.dataset.k)});
function render(){if(CLOUD&&sbReady&&!session)tab='cuenta';drawTop();drawStrip();({stats:renderStats,prog:renderProg,cuenta:renderCuenta,nutri:renderNutri,coach:renderCoach,mas:renderMas,perfil:renderPerfil,review:renderReview,metodo:renderMetodo}[tab]||renderHoy)()}
function go(n,top){sel=n;render();if(top)window.scrollTo({top:0,behavior:'smooth'})}
function setYM(ym){YM=ym;sel=todayIn(ym)||1;render()}
const HASH={hoy:'hoy',nutri:'nutricion',stats:'progreso',coach:'entrenador',mas:'mas',prog:'programar',perfil:'perfil',review:'revision-semanal',metodo:'metodologia',cuenta:'cuenta'};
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
/* =====================================================================
   EVOLFIT · perfil, nutrición del día, motor de progresión,
   revisión semanal, entrenador IA y metodología
   ===================================================================== */

/* ---------- base de evidencia (la usan la app y el entrenador IA) ---------- */
const EVID=[
 {t:'Proteína diaria',v:'1,6 g/kg/día',lvl:'Sólida',src:'Morton et al. 2018, Br J Sports Med (metaanálisis, 49 ensayos)',url:'https://pubmed.ncbi.nlm.nih.gov/28698222/',d:'Por encima de ~1,6 g/kg/día la proteína no añadió más ganancia de masa libre de grasa con entrenamiento de fuerza.'},
 {t:'Reparto de proteína',v:'~0,4 g/kg por comida, 4 comidas',lvl:'Moderada',src:'Schoenfeld y Aragon 2018, J Int Soc Sports Nutr (revisión)',url:'https://pubmed.ncbi.nlm.nih.gov/29497353/',d:'Propuesta práctica para llegar a 1,6 g/kg/día repartiendo la proteína.'},
 {t:'Proteína a partir de los 50-65',v:'≥1,2 g/kg/día si se entrena',lvl:'Consenso de expertos',src:'PROT-AGE Study Group 2013, JAMDA',url:'https://pubmed.ncbi.nlm.nih.gov/23867520/',d:'Mínimo orientativo para mayores activos; EVOLFIT usa 1,6 g/kg, por encima.'},
 {t:'Carbohidratos con fuerza',v:'3-7 g/kg/día según carga',lvl:'Limitada',src:'Escobar et al. 2016, Br J Nutr (revisión)',url:'https://pubmed.ncbi.nlm.nih.gov/27993175/',d:'Rango habitual para quien entrena fuerza; la evidencia específica es escasa. EVOLFIT sube o baja dentro del rango según el entreno del día.'},
 {t:'Gasto en reposo',v:'Ecuación de Mifflin-St Jeor',lvl:'Estimación',src:'Frankenfield et al. 2005, J Am Diet Assoc (revisión sistemática)',url:'https://pubmed.ncbi.nlm.nih.gov/15883556/',d:'Una de las ecuaciones más usadas; puede desviarse más de un 10 % en una persona concreta.'},
 {t:'Gasto del entreno',v:'Valores MET',lvl:'Estimación',src:'Compendio de Actividades Físicas 2024',url:'https://pubmed.ncbi.nlm.nih.gov/38242596/',d:'Fuerza intensa 6,0 MET; fuerza 8-15 repeticiones 3,5; circuito intenso 7,5. Cardio en zona 2 y carrera: valores aproximados.'},
 {t:'Volumen semanal',v:'≥10 series por músculo',lvl:'Moderada',src:'Schoenfeld et al. 2017, J Sports Sci (metaanálisis)',url:'https://pubmed.ncbi.nlm.nih.gov/27433992/',d:'Más series semanales se asocian a más hipertrofia, con datos sobre todo hasta ~10 series; por encima, la relación es menos clara.'},
 {t:'Subir la carga',v:'+2-10 % al superar el rango',lvl:'Consenso',src:'ACSM 2009, Med Sci Sports Exerc (posicionamiento)',url:'https://pubmed.ncbi.nlm.nih.gov/19204579/',d:'Aumentar la carga cuando se hacen 1-2 repeticiones más que las previstas.'},
 {t:'Repeticiones en reserva',v:'Escala RIR',lvl:'Moderada',src:'Zourdos et al. 2016; Steele et al. 2017',url:'https://peerj.com/articles/4105',d:'Útil para regular el esfuerzo, pero la estimación no es exacta y mejora con la experiencia.'}
];

/* ---------- perfil ---------- */
const PROF_DEF={yolanda:{sexo:'mujer',edad:54,altura:161,peso:61,nivel:'medio-alto',objetivo:'recomposicion',actividad:'ligera',amHora:'09:00'},helena:{amHora:'09:00'}};
let PROF=LS.get('evf-prof',{});
const prof=u=>Object.assign({},PROF_DEF[u]||{},PROF[u]||{});
const profOk=u=>{const p=prof(u);return p.sexo&&+p.edad>0&&+p.altura>0&&+p.peso>0};
const OBJ={recomposicion:'Recomposición corporal',fuerza:'Fuerza',hipertrofia:'Hipertrofia',grasa:'Pérdida de grasa',salud:'Salud',rendimiento:'Rendimiento'};
const PFIELDS=[
 ['Datos personales y físicos',[['sexo','Sexo','sel',{mujer:'Mujer',hombre:'Hombre'}],['edad','Edad','num','años'],['altura','Altura','num','cm'],['peso','Peso actual','num','kg'],['grasa','Grasa corporal (si la sabes)','num','%'],['objetivo','Objetivo principal','sel',OBJ],['historial','Historial de peso y evolución','txt']]],
 ['Experiencia',[['anos','Años entrenando','num','años'],['nivel','Nivel','sel',{principiante:'Principiante',intermedio:'Intermedio','medio-alto':'Medio-alto',avanzado:'Avanzado'}],['marcas','Marcas personales (ej. sentadilla 50 kg × 5)','txt']]],
 ['Disponibilidad',[['amDias','Días que entrenas por la mañana','days'],['amHora','Hora del entreno de mañana','time'],['minutos','Minutos disponibles por la mañana','num','min'],['equipo','Equipamiento disponible','txt']]],
 ['Salud y limitaciones',[['lesiones','Lesiones anteriores o actuales','txt'],['molestias','Molestias o movimientos a evitar','txt'],['medico','Condiciones médicas o medicación relevante','txt']]],
 ['Preferencias',[['gustan','Ejercicios favoritos','txt'],['noGustan','Ejercicios que no te gustan','txt'],['prioridad','Grupos musculares prioritarios','txt']]],
 ['Nutrición y estilo de vida',[['actividad','Actividad diaria fuera del gimnasio','sel',{sedentaria:'Sedentaria (sentada casi todo el día)',ligera:'Ligera (camino algo, tareas)',activa:'Activa (de pie o caminando mucho)'}],['dieta','Hábitos y restricciones alimentarias','txt'],['sueno','Calidad del sueño','sel',{buena:'Buena',regular:'Regular',mala:'Mala'}],['estres','Nivel de estrés','sel',{bajo:'Bajo',medio:'Medio',alto:'Alto'}],['comidas','Comidas que sueles hacer al día','num','comidas']]]
];
function saveProf(u){LS.set('evf-prof',PROF);if(sb&&session)sb.from('profiles').upsert({persona:u,data:PROF[u]||{},updated_at:new Date().toISOString()}).then(r=>setSync(r.error?'error':'ok'))}
function renderPerfil(){const p=prof(U);
 let h='<section class="hero card"><div class="ht"><p class="eyebrow">Perfil</p><h2>'+USERS[U].n+'</h2><p class="sub">Cada una rellena los suyos: cambia de persona arriba. Con estos datos EVOLFIT calcula la nutrición de cada día y el entrenador IA adapta sus decisiones. Se guardan en Supabase y solo los veis vosotras dos.</p></div></section>';
 for(const [sec,fs] of PFIELDS){h+='<section class="blk"><h3>'+sec+'</h3><div class="card form">';
  for(const [k,l,ty,ex] of fs){const v=p[k]==null?'':p[k],id='pf-'+k;
   if(ty==='sel')h+='<label class="lab" for="'+id+'">'+l+'</label><select id="'+id+'" data-pf="'+k+'" class="inp"><option value="">—</option>'+Object.keys(ex).map(o=>'<option value="'+o+'"'+(o===String(v)?' selected':'')+'>'+ex[o]+'</option>').join('')+'</select>';
   else if(ty==='txt')h+='<label class="lab" for="'+id+'">'+l+'</label><textarea id="'+id+'" data-pf="'+k+'" class="inp wide" rows="2">'+esc(v)+'</textarea>';
   else if(ty==='days'){const sel2=Array.isArray(v)?v.map(Number):DOW_AM;h+='<span class="lab">'+l+'</span><div class="scale days" data-pfd="'+k+'">'+[[1,'L'],[2,'M'],[3,'X'],[4,'J'],[5,'V']].map(([n,t])=>'<button type="button" data-v="'+n+'" aria-pressed="'+sel2.includes(n)+'" aria-label="'+WD[n]+'">'+t+'</button>').join('')+'</div><p class="sub">Los días sin marcar no tendrás sesión de sala por la mañana. Un día suelto lo puedes quitar desde Hoy.</p>'}
   else if(ty==='time')h+='<label class="lab" for="'+id+'">'+l+'</label><input id="'+id+'" data-pf="'+k+'" type="time" class="inp" value="'+esc(v)+'">';
   else h+='<label class="lab" for="'+id+'">'+l+'</label><div class="unit"><input id="'+id+'" data-pf="'+k+'" inputmode="decimal" class="inp" value="'+esc(v)+'"><span>'+ex+'</span></div>'}
  h+='</div></section>'}
 h+='<p class="sub" id="pf-msg">Los cambios se guardan solos.</p>';
 $('main').innerHTML=h}

/* ---------- nutrición del día ---------- */
const META={strength:6.0,volume:3.5,class:7.5,cardio:5.0,run:8.0};
function dayLoad(ym,d,u){const a=sesOf(ym,d,u),s=a&&SES[a],p=pmOf(ym,d),out=[];
 if(s){if(s.run)out.push({n:SES[a].n,met:META.run,min:runPlan(s.run,ym,d).b.reduce((t,x)=>t+x[1],0),when:'am'});
  else if(s.card)out.push({n:s.n,met:META.cardio,min:s.cs.reduce((t,c)=>t+mins(c[1],ym,d),0),when:'am'});
  else{out.push({n:s.n,met:(a==='A'||a==='B')?META.strength:a==='D'||a==='E'?(META.strength+META.volume)/2:META.volume,min:s.fb?40:45,when:'am'});if(s.cs.length)out.push({n:'Cardio suave',met:META.cardio,min:s.cs.reduce((t,c)=>t+mins(c[1],ym,d),0),when:'am'})}}
 if(p)out.push({n:p.c+(p.code==='HIIT'?'':' · '+p.f),met:META.class,min:p.code==='YARD'?50:45,when:p.morning?'am':'pm',h:p.h});
 return out}
function nutrition(ym,d,u){const P=prof(u);if(!profOk(u))return null;const kg=+P.peso,cm=+P.altura,age=+P.edad;
 const bf=+P.grasa,useKM=bf>=5&&bf<=60;const bmr=useKM?370+21.6*kg*(1-bf/100):10*kg+6.25*cm-5*age+(P.sexo==='hombre'?5:-161);
 const af={sedentaria:1.25,ligera:1.35,activa:1.5}[P.actividad]||1.35;
 const L=dayLoad(ym,d,u);const ex=L.reduce((t,x)=>t+(x.met-1)*kg*x.min/60,0);
 let kcal=bmr*af+ex;const adj={grasa:-0.15,hipertrofia:0.05,rendimiento:0.05}[P.objetivo]||0;kcal*=1+adj;
 const am=L.some(x=>x.when==='am'),pm=L.some(x=>x.when==='pm'),hard=L.some(x=>x.met>=7.5&&x.when==='am');
 const type=!L.length?'rest':(am&&pm)?(hard?'double-hard':'double'):'single';
 const cgk={rest:3,single:4,double:5,'double-hard':6}[type];
 const prot=Math.round(1.6*kg);let fat=Math.max(0.8*kg,0.25*kcal/9),carb=(kcal-prot*4-fat*9)/4;
 if(carb>cgk*kg){carb=cgk*kg;fat=(kcal-prot*4-carb*4)/9}else if(carb<2*kg){carb=2*kg;kcal=prot*4+carb*4+fat*9}
 carb=Math.round(carb);fat=Math.round(fat);const cgkR=Math.round(carb/kg*10)/10;
 return{kcal:Math.round(kcal/10)*10,bmr:Math.round(bmr),ex:Math.round(ex),prot,carb,fat,cgk:cgkR,cgkMax:cgk,type,L,kg,adj,am,pm,af,method:useKM?'Katch-McArdle (con tu % de grasa)':'Mifflin-St Jeor'}}
function dietOf(P){const t=String(P.dieta||'').toLowerCase();return{vegan:/vegan/.test(t),veg:/vegetarian/.test(t)&&!/vegan/.test(t),pesc:/pescetarian|sin carne/.test(t),lact:/lactosa|l[aá]cteo/.test(t),glut:/gluten|cel[ií]ac/.test(t)}}
const FOOD={
 pre:{base:'Yogur griego o skyr con avena y fruta; o tostadas con huevo y fruta.',vegan:'Yogur de soja con avena, fruta y crema de cacahuete.',lact:'Bebida vegetal o yogur sin lactosa con avena y fruta; o tostadas con huevo.',glut:'Yogur griego con copos de avena sin gluten y fruta; o tortitas de arroz con huevo.'},
 post:{base:'Batido o yogur de proteína con fruta; o bocadillo de pavo o atún.',veg:'Yogur de proteína con fruta; o bocadillo de huevo o queso fresco.',vegan:'Batido de proteína vegetal con plátano; o bocadillo de hummus y tofu.',pesc:'Yogur de proteína con fruta; o bocadillo de atún o salmón.',lact:'Batido de proteína sin lactosa con fruta; o bocadillo de pavo.',glut:'Yogur de proteína con fruta; o tortitas de arroz con pavo o atún.'},
 comida:{base:'Legumbres, arroz o patata con pescado, pollo o tofu y verdura; aceite de oliva.',veg:'Legumbres o arroz con huevo, tofu o tempeh y verdura; aceite de oliva.',vegan:'Legumbres, arroz o quinoa con tofu o tempeh y verdura; aceite de oliva.',pesc:'Legumbres, arroz o patata con pescado o marisco y verdura; aceite de oliva.',glut:'Arroz, patata o legumbres con pescado, pollo o tofu y verdura; aceite de oliva.'},
 mer:{base:'Plátano o pan con un poco de jamón o queso fresco; o fruta y un yogur.',veg:'Plátano o pan con queso fresco; o fruta y un yogur.',vegan:'Plátano o pan con crema de cacahuete; o fruta y un yogur de soja.',lact:'Plátano o pan con jamón; o fruta y un yogur sin lactosa.',glut:'Plátano o tortitas de arroz con jamón o queso fresco; o fruta y un yogur.'},
 cena:{base:'Pescado, huevos o carne magra con verdura y una ración de patata, arroz o pan.',veg:'Huevos, queso fresco o tofu con verdura y patata, arroz o pan.',vegan:'Tofu, tempeh o legumbres con verdura y patata, arroz o pan.',pesc:'Pescado o huevos con verdura y patata, arroz o pan.',glut:'Pescado, huevos o carne magra con verdura y patata o arroz.'}};
function food(k,D){const f=FOOD[k];return D.vegan&&f.vegan||D.veg&&f.veg||D.pesc&&f.pesc||D.lact&&f.lact||D.glut&&f.glut||f.base}
const tmin=t=>{const [h,m]=String(t||'09:00').split(':').map(Number);return h*60+(m||0)},tfmt=m=>pad(Math.floor(((m%1440)+1440)%1440/60))+':'+pad(((m%60)+60)%60);
function meals(N,u,ym,d){const P=prof(u),D=dietOf(P),am=tmin(P.amHora||'09:00'),pmC=N.L.find(x=>x.when==='pm'),pmT=pmC?tmin(pmC.h):null,pq=Math.round(0.4*N.kg),M=[];
 if(N.am){M.push({h:am-90,n:'Desayuno antes de entrenar',w:[pq,.25,.15],x:food('pre',D),why:'Carbohidrato fácil de digerir y proteína, sin mucha grasa ni fibra justo antes.'});
  M.push({h:am+75,n:'Después del entreno',w:[pq,.2,.15],x:food('post',D),why:'Proteína para recuperar el músculo y algo de carbohidrato para reponer.'})}
 else M.push({h:tmin('08:30'),n:'Desayuno',w:[pq,.2,.2],x:food('pre',D),why:'Primera toma de proteína del día.'});
 M.push({h:tmin('14:00'),n:'Comida',w:[pq,pmC?.25:.3,.3],x:food('comida',D),why:pmC?'Comida completa con tiempo para digerir antes de la clase.':'Comida completa y equilibrada.'});
 if(pmC)M.push({h:pmT-75,n:'Merienda antes de la clase',w:[Math.round(pq*.6),.15,.05],x:food('mer',D),why:'Energía rápida para '+pmC.n+' sin pesadez.'});
 M.push({h:pmC?pmT+90:tmin('21:00'),n:'Cena',w:[pq,pmC?.15:.25,.35],x:food('cena',D),why:pmC?'Recuperación después de la clase de la tarde.':'Proteína para cerrar el día.'});
 const nc=+P.comidas;if(nc===3){for(const drop of ['Merienda antes de la clase','Después del entreno']){if(M.length>3){const i=M.findIndex(m=>m.n===drop);if(i>=0)M.splice(i,1)}}}
 if(nc>=6&&!M.some(m=>m.n==='Tentempié'))M.push({h:tmin('11:30'),n:'Tentempié',w:[Math.round(pq*.5),.1,.1],x:food('mer',D),why:'Una toma más para repartir la proteína.'});
 const sc=M.reduce((t,m)=>t+m.w[1],0),sf=M.reduce((t,m)=>t+m.w[2],0),sp=M.reduce((t,m)=>t+m.w[0],0);
 return M.map(m=>({...m,p:Math.round(m.w[0]*N.prot/sp),c:Math.round(m.w[1]/sc*N.carb),f:Math.round(m.w[2]/sf*N.fat)})).sort((a,b)=>a.h-b.h)}
const TYPE={rest:'Día de descanso: menos carbohidrato, misma proteína.',single:'Un entreno: carbohidrato moderado.',double:'Doble sesión (mañana y tarde): más carbohidrato para rendir en las dos.','double-hard':'Doble sesión exigente: carbohidrato alto, sobre todo antes y después de entrenar.'};
function renderNutri(){const d=sel,N=nutrition(YM,d,U),w=dowOf(YM,d);
 if(!N){$('main').innerHTML='<section class="hero card"><div class="ht"><p class="eyebrow">Nutrición</p><h2>Completa el perfil de '+USERS[U].n+'</h2><p class="sub">Para calcular la nutrición de cada día necesito sexo, edad, altura y peso.</p></div></section><div class="nav"><button class="solid" data-go="perfil">Ir al perfil</button></div>';return}
 const ms=meals(N,U,YM,d),tot=N.prot*4+N.carb*4+N.fat*9;
 let h='<section class="hero card"><div class="ht"><p class="eyebrow">'+WD[w]+' '+d+' · '+USERS[U].n+'</p><h2>'+N.kcal.toLocaleString('es-ES')+' kcal</h2><p class="sub">'+TYPE[N.type]+'</p></div>'+ring(N.cgk/7,String(N.cgk).replace('.',','),'g/kg hidratos')+'</section>';
 const PP=prof(U);const D=dietOf(PP),dl=[D.vegan&&'vegana',D.veg&&'vegetariana',D.pesc&&'pescetariana',D.lact&&'sin lactosa',D.glut&&'sin gluten'].filter(Boolean);
 h+='<button class="card banner" data-go="perfil"><b>Calculado con el perfil de '+USERS[U].n+'</b><span>'+esc(PP.sexo==='hombre'?'Hombre':'Mujer')+' · '+esc(PP.edad)+' años · '+esc(PP.peso)+' kg · '+esc(PP.altura)+' cm'+(+PP.grasa?' · '+esc(PP.grasa)+' % grasa':'')+' · actividad '+esc(PP.actividad||'ligera')+' · '+(OBJ[PP.objetivo]||'objetivo sin indicar')+(dl.length?' · dieta '+dl.join(', '):'')+(+PP.comidas?' · '+esc(PP.comidas)+' comidas':'')+'. Toca para cambiar tus datos.</span></button>';
 const notes=[];if(PP.objetivo==='grasa')notes.push('Objetivo pérdida de grasa: calorías un 15 % por debajo del gasto, con la proteína alta para conservar músculo.');if(PP.objetivo==='hipertrofia'||PP.objetivo==='rendimiento')notes.push('Objetivo '+OBJ[PP.objetivo].toLowerCase()+': calorías un 5 % por encima del gasto.');
 if(+PP.edad>=50)notes.push('A partir de los 50 conviene no bajar de 1,2 g/kg de proteína; tu plan usa 1,6 g/kg.');if(+PP.comidas===3)notes.push('Con 3 comidas cada una lleva más proteína; si te cuesta, añade un yogur o un batido de proteína.');
 if(PP.sueno==='mala'||PP.estres==='alto')notes.push('Has indicado '+(PP.sueno==='mala'?'mal descanso':'estrés alto')+': la recuperación depende tanto del sueño como de la comida. Si un día vas muy cansada, prioriza dormir.');
 if(D.vegan)notes.push('En dieta vegana, combina legumbres, soja y cereales para cubrir la proteína; un profesional puede valorar si necesitas vitamina B12.');
 if(notes.length)h+='<div class="card pnotes"><ul class="steps">'+notes.map(n=>'<li><span>'+n+'</span></li>').join('')+'</ul></div>';

 h+='<section class="kpis k3"><div class="card kpi"><small>Proteína</small><b>'+N.prot+' g</b><span>1,6 g/kg · '+Math.round(N.prot*4/tot*100)+' %</span></div><div class="card kpi"><small>Hidratos</small><b>'+N.carb+' g</b><span>'+String(N.cgk).replace('.',',')+' g/kg · '+Math.round(N.carb*4/tot*100)+' %</span></div><div class="card kpi"><small>Grasas</small><b>'+N.fat+' g</b><span>'+(Math.round(N.fat/N.kg*10)/10).toString().replace('.',',')+' g/kg · '+Math.round(N.fat*9/tot*100)+' %</span></div></section>';
 h+='<section class="blk"><h3>Entreno de hoy</h3><div class="card"><ul class="wl">'+(N.L.length?N.L.map(x=>'<li><div><b>'+esc(x.n)+'</b><small>'+(x.when==='am'?'Mañana':'Tarde '+(x.h||''))+'</small></div><span>'+x.min+' min · '+Math.round((x.met-1)*N.kg*x.min/60)+' kcal aprox.</span></li>').join(''):'<li><div><b>Sin entreno</b><small>Descanso</small></div><span>0 kcal</span></li>')+'</ul><p class="sub">Gasto en reposo '+N.bmr+' kcal ('+N.method+') × '+String(N.af).replace('.',',')+' por actividad diaria + entreno '+N.ex+' kcal'+(N.adj?' · '+(N.adj<0?'déficit':'superávit')+' del '+Math.abs(N.adj*100)+' % por el objetivo':'')+'.</p></div></section>';
 h+='<section class="blk"><h3>Comidas del día</h3><div class="meals">'+ms.map(m=>'<article class="card meal"><div class="mt"><span class="time">'+tfmt(m.h)+'</span><h4>'+m.n+'</h4></div><div class="chips"><span class="pill">P '+m.p+' g</span><span class="pill o">C '+m.c+' g</span><span class="pill g">G '+m.f+' g</span></div><p class="note">'+m.x+'</p><p class="sub">'+m.why+'</p></article>').join('')+'</div></section>';
 h+='<section class="blk"><h3>Hidratación</h3><div class="card"><p class="sub">Bebe agua con cada comida y lleva una botella a cada entreno. '+(N.am&&N.pm?'Hoy entrenas dos veces: bebe también entre sesiones.':'')+' Una orina de color claro es una buena referencia.</p></div></section>';
 h+='<p class="why">Son estimaciones a partir de ecuaciones y valores medios; pueden desviarse en una persona concreta. Si tienes alguna condición médica o quieres un plan exacto, consúltalo con un dietista-nutricionista. La base científica está en Más → Metodología.</p>';
 $('main').innerHTML=h}

/* ---------- motor de progresión ---------- */
const INC=k=>{const i=EX[k].i;return /Leg_Press/.test(i)?5:/Barbell|Trap_Bar|T-Bar/.test(i)?2.5:/Dumbbell|One-Arm|Goblet|Farmers/.test(i)?2:2.5};
const rnd=(v,inc)=>Math.round(v/inc)*inc;
function repRange(r){if(/s\b|m\b|min/.test(r))return null;const m=String(r).match(/(\d+)(?:-(\d+))?/);return m?[+m[1],+(m[2]||m[1])]:null}
function lastRec(k){const b=db(),img=EX[k].i,now=dk(YM,sel);let best=null;
 for(const key in b){const i=key.indexOf(':'),dd=key.slice(0,i),kk=key.slice(i+1);if(dd>=now||!EX[kk]||EX[kk].i!==img)continue;const r=b[key];if(r.w&&r.w.some(v=>+v>0)&&(!best||dd>best.d))best={d:dd,r,k:kk}}return best}
const e1rm=(kg,reps)=>kg*(1+reps/30);
function advise(k){const e=EX[k];if(e.kg===0||e.c)return null;const L=lastRec(k);const rr=repRange(e.r);const ph=phase(YM,sel);const tR=parseInt(ph.rir,10)||2;
 if(!L)return{t:'Primera vez: elige un peso con el que te queden '+ph.rir+' repeticiones en reserva al final de cada serie.'};
 const r=L.r,ws=(r.w||[]).map(Number).filter(v=>v>0),kg=Math.max(...ws),reps=(r.r||[]).map(Number).filter(v=>v>0),inc=INC(k),dd=L.d.split('-'),when=(+dd[2])+'/'+(+dd[1]);
 if(r.pain)return{kg,t:'El '+when+' notaste molestias. Mantén '+kg+' kg o baja, prioriza la técnica y, si vuelve a doler, cámbialo por una alternativa y coméntalo.',warn:1};
 if(ph.half)return{kg:rnd(kg*0.9,inc),t:'Semana de descarga: usa unos '+rnd(kg*0.9,inc)+' kg (−10 %) y menos series.'};
 if(!rr||!reps.length)return{kg,t:'Última vez: '+kg+' kg. Apunta repeticiones y RIR para que pueda ajustar la carga.'};
 const lo=rr[0],hi=rr[1],avg=reps.reduce((a,b)=>a+b,0)/reps.length,mn=Math.min(...reps),rir=r.rir==null?null:+r.rir;
 if(avg>=hi+2){const est=e1rm(kg,avg+(rir??tR));const tgt=Math.min(rnd(est/(1+(hi+tR)/30),inc),Math.floor(kg*1.1/inc)*inc);const nk=Math.max(tgt,kg+inc);
  return{kg:nk,t:'El '+when+' hiciste '+Math.round(avg)+' repeticiones con '+kg+' kg (objetivo '+e.r+'). Tu 1RM estimado es ~'+Math.round(est)+' kg: sube a '+nk+' kg. Tope de +10 % por sesión.',up:1}}
 if(mn>=hi&&(rir==null||rir>=tR))return{kg:kg+inc,t:'Completaste el rango alto ('+hi+') con '+kg+' kg'+(rir!=null?' y RIR '+rir:'')+': sube a '+(kg+inc)+' kg.',up:1};
 if(mn<lo&&rir!=null&&rir<=Math.max(0,tR-1))return{kg:rnd(kg*0.95,inc),t:'No llegaste a '+lo+' repeticiones y fue muy exigente (RIR '+rir+'): baja a '+rnd(kg*0.95,inc)+' kg y revisa sueño y fatiga.',warn:1};
 if(mn<lo)return{kg,t:'No llegaste a '+lo+' repeticiones con '+kg+' kg. Repite el peso; si vuelve a pasar, lo bajamos. ¿Dormiste bien o venías cansada?'};
 return{kg,t:'Mantén '+kg+' kg e intenta sumar una repetición por serie hasta llegar a '+hi+'.'}}

/* ---------- volumen por grupo muscular ---------- */
const GROUP={sq:'Piernas',rdl:'Piernas',bul:'Piernas',ht:'Glúteo',calf:'Piernas',plank:'Core',bench:'Pecho',row:'Espalda',ohp:'Hombro',lat:'Espalda',face:'Hombro',farm:'Core',trap:'Piernas',lp:'Piernas',step:'Piernas',lc:'Piernas',abd:'Glúteo',crunch:'Core',inc:'Pecho',orow:'Espalda',cgl:'Espalda',lat2:'Hombro',curl:'Brazos',tri:'Brazos',hgob:'Piernas',hinc:'Pecho',hrow:'Espalda',hht:'Glúteo',hplank:'Core',hrdl:'Piernas',hohp:'Hombro',hlat:'Espalda',hstep:'Piernas',hbug:'Core'};
function weekSets(u,ym,d){const b=dbOf(u),w=dowOf(ym,d),start=d-((w+6)%7),out={};
 for(let i=start;i<start+7;i++){if(i<1||i>dim(ym))continue;const p=dk(ym,i)+':';for(const key in b){if(!key.startsWith(p))continue;const k=key.slice(p.length),g=GROUP[k];if(!g)continue;const n=(b[key].x||[]).filter(Boolean).length;if(n)out[g]=(out[g]||0)+n}}return out}

/* ---------- revisión semanal ---------- */
let REV=LS.get('evf-rev',{});
const weekStart=(ym,d)=>{const w=dowOf(ym,d);const dt=new Date(+ym.slice(0,4),+ym.slice(5)-1,d-((w+6)%7));return dt.getFullYear()+'-'+pad(dt.getMonth()+1)+'-'+pad(dt.getDate())};
const prevWeekStart=()=>{const dt=new Date();dt.setDate(dt.getDate()-((dt.getDay()+6)%7)-7);return dt.getFullYear()+'-'+pad(dt.getMonth()+1)+'-'+pad(dt.getDate())};
function weekData(u,ws){const [y,m,d0]=ws.split('-').map(Number),days=[];for(let i=0;i<7;i++){const dt=new Date(y,m-1,d0+i),ym=dt.getFullYear()+'-'+pad(dt.getMonth()+1),d=dt.getDate();if(!months()[ym])continue;const a=sesOf(ym,d,u);if(!a)continue;
  const b=dbOf(u),p=dk(ym,d)+':',s=SES[a],ex=[];for(const k of exList(ym,d,u)){const r=b[p+k]||{};ex.push({k,n:EX[k].n,obj:EX[k].r,kg:(r.w||[]).filter(v=>+v>0),reps:(r.r||[]).filter(v=>+v>0),rir:r.rir??null,dolor:!!r.pain,nota:r.note||'',series:(r.x||[]).filter(Boolean).length})}
  days.push({fecha:dk(ym,d),sesion:s.n,hecha:dayDone(ym,d,u),ejercicios:ex})}return days}
const revKey=(u,ws)=>u+'|'+ws;
function saveRev(u,ws){LS.set('evf-rev',REV);const r=REV[revKey(u,ws)];if(sb&&session&&r)sb.from('weekly_reviews').upsert({persona:u,week_start:ws,status:r.status,answers:r.answers||{},proposal:r.proposal||null,updated_at:new Date().toISOString()},{onConflict:'persona,week_start'}).then(x=>setSync(x.error?'error':'ok'))}
function pendingReview(u){const ws=prevWeekStart(),r=REV[revKey(u,ws)];const wd=weekData(u,ws);if(!wd.length)return null;return(!r||r.status!=='validada')?ws:null}
const ALT={sq:'hgob',bench:'inc',row:'orow',ohp:'hohp',lat:'cgl',rdl:'hrdl',bul:'step',ht:'hht',calf:'calf',trap:'hrdl',lp:'hgob',step:'bul',lc:'hrdl',abd:'hht',inc:'bench',orow:'hrow',cgl:'lat',hgob:'lp',hinc:'inc',hrow:'orow',hrdl:'rdl',hohp:'ohp',hlat:'cgl',hstep:'bul'};
function ruleProposal(u,ws,A){const wd=weekData(u,ws),ch=[],missed=wd.filter(x=>!x.hecha).length;let vol=0;
 if(+A.fatiga>=4||A.sueno==='mala'||A.molestias==='si'){vol=-1;ch.push('Bajo una serie por ejercicio esta semana: '+(+A.fatiga>=4?'fatiga alta':A.sueno==='mala'?'has dormido mal':'tienes molestias')+'.')}
 else if(+A.global>=4&&+A.energia>=4&&!missed){ch.push('Semana muy buena: mantengo el volumen y el motor de cargas propondrá subidas donde completaste el rango.')}
 const swaps={};if(A.peor&&ALT[A.peor]&&A.peor!==ALT[A.peor]){swaps[A.peor]=ALT[A.peor];ch.push('Cambio '+EX[A.peor].n+' por '+EX[ALT[A.peor]].n+' porque es el que menos te ha gustado.')}
 if(A.dolorEj&&ALT[A.dolorEj]){swaps[A.dolorEj]=ALT[A.dolorEj];ch.push('Por la molestia, cambio '+EX[A.dolorEj].n+' por '+EX[ALT[A.dolorEj]].n+'. Si el dolor sigue, consúltalo con un profesional.')}
 if(missed)ch.push('No completaste '+missed+(missed===1?' sesión':' sesiones')+(A.motivo?' ('+A.motivo+')':'')+'. '+(A.motivo==='tiempo'?'Si te falta tiempo, empieza por los dos primeros ejercicios, que son los más importantes.':'No pasa nada: seguimos con el plan.'));
 if(!ch.length)ch.push('Sin cambios: mantén el plan y la progresión de cargas.');
 return{vol,swaps,cambios:ch,explicacion:'Propuesta calculada con las reglas de EVOLFIT a partir de tus datos y respuestas.'}}
function activeOverride(u,ym,d){const ws=weekStart(ym,d);let o=null;for(const key in REV){const [uu,w]=key.split('|');const r=REV[key];if(uu!==u||r.status!=='validada'||!r.proposal)continue;const nx=new Date(+w.slice(0,4),+w.slice(5,7)-1,+w.slice(8)+7);const nws=nx.getFullYear()+'-'+pad(nx.getMonth()+1)+'-'+pad(nx.getDate());if(nws===ws)o=r.proposal}return o}
let revDraft=null;
function renderReview(){const ws=pendingReview(U)||prevWeekStart(),wd=weekData(U,ws),r=REV[revKey(U,ws)]||{status:'pendiente',answers:{}};
 const done=wd.filter(x=>x.hecha).length,exs=[...new Set(wd.flatMap(x=>x.ejercicios.map(e=>e.k)))];
 let h='<section class="hero card"><div class="ht"><p class="eyebrow">Revisión semanal · '+USERS[U].n+'</p><h2>Semana del '+(+ws.slice(8))+' '+MES[+ws.slice(5,7)-1]+'</h2><p class="sub">'+(wd.length?done+' de '+wd.length+' sesiones completadas.':'No hay sesiones programadas esa semana.')+' Responde y el entrenador propondrá la semana siguiente. Nada cambia hasta que lo valides.</p></div></section>';
 if(r.status==='validada'&&r.proposal){h+='<section class="blk"><h3>Cambios validados</h3><div class="card"><ul class="steps">'+r.proposal.cambios.map(c=>'<li><span>'+esc(c)+'</span></li>').join('')+'</ul></div></section>';$('main').innerHTML=h;return}
 if(r.proposal&&r.status==='propuesta'){h+='<section class="blk"><h3>Propuesta para la semana que viene</h3><div class="card"><ul class="steps">'+r.proposal.cambios.map(c=>'<li><span>'+esc(c)+'</span></li>').join('')+'</ul><p class="sub">'+esc(r.proposal.explicacion||'')+'</p><div class="row"><button class="btn solid" id="rv-ok">Validar y aplicar</button><button class="btn" id="rv-redo">Cambiar respuestas</button></div></div></section>';$('main').innerHTML=h;return}
 const A=Object.assign({},r.answers),sc=(id,l)=>'<label class="lab">'+l+'</label><div class="scale" data-rv="'+id+'">'+[1,2,3,4,5].map(n=>'<button type="button" data-v="'+n+'" aria-pressed="'+(+A[id]===n)+'">'+n+'</button>').join('')+'</div>';
 const exSel=(id,l)=>'<label class="lab" for="rv-'+id+'">'+l+'</label><select id="rv-'+id+'" data-rvs="'+id+'" class="inp"><option value="">—</option>'+exs.map(k=>'<option value="'+k+'"'+(A[id]===k?' selected':'')+'>'+EX[k].n+'</option>').join('')+'</select>';
 h+='<section class="blk"><div class="card form">'+sc('global','¿Cómo valorarías la semana? (1 mal, 5 muy bien)')+sc('energia','¿Energía en las sesiones?')+sc('fatiga','¿Fatiga o agujetas? (1 nada, 5 mucha)');
 h+='<label class="lab" for="rv-sueno">¿Cómo has dormido?</label><select id="rv-sueno" data-rvs="sueno" class="inp"><option value="">—</option>'+['buena','regular','mala'].map(v=>'<option value="'+v+'"'+(A.sueno===v?' selected':'')+'>'+v[0].toUpperCase()+v.slice(1)+'</option>').join('')+'</select>';
 if(done<wd.length)h+='<label class="lab" for="rv-motivo">No completaste '+(wd.length-done)+(wd.length-done===1?' sesión':' sesiones')+'. ¿Por qué?</label><select id="rv-motivo" data-rvs="motivo" class="inp"><option value="">—</option>'+[['tiempo','Falta de tiempo'],['cansancio','Cansancio'],['molestias','Molestias o dolor'],['enfermedad','Enfermedad'],['otro','Otro motivo']].map(([v,l])=>'<option value="'+v+'"'+(A.motivo===v?' selected':'')+'>'+l+'</option>').join('')+'</select>';
 h+='<label class="lab" for="rv-molestias">¿Alguna molestia?</label><select id="rv-molestias" data-rvs="molestias" class="inp"><option value="no"'+(A.molestias!=='si'?' selected':'')+'>No</option><option value="si"'+(A.molestias==='si'?' selected':'')+'>Sí</option></select>'+(A.molestias==='si'?exSel('dolorEj','¿En qué ejercicio?'):'');
 h+=exSel('facil','Ejercicio más fácil')+exSel('dificil','Ejercicio más difícil')+exSel('mejor','El que más te ha gustado')+exSel('peor','El que menos te ha gustado');
 h+='<label class="lab" for="rv-cambiar">¿Algo que quieras cambiar?</label><textarea id="rv-cambiar" data-rvs="cambiar" class="inp wide" rows="2">'+esc(A.cambiar||'')+'</textarea><button class="btn solid wide" id="rv-go">Analizar y proponer la semana</button><p class="sub" id="rv-msg"></p></div></section>';
 revDraft={ws,A};$('main').innerHTML=h}
async function submitReview(){const {ws,A}=revDraft,msg=$('rv-msg');let proposal=ruleProposal(U,ws,A);
 if(sb&&session){msg.textContent='El entrenador está analizando la semana…';try{const {data,error}=await sb.functions.invoke('coach',{body:{mode:'review',persona:U,profile:prof(U),week:weekData(U,ws),answers:A,rules:proposal}});
   if(!error&&data&&Array.isArray(data.cambios)&&data.cambios.length){proposal={vol:[-1,0,1].includes(data.vol)?data.vol:proposal.vol,swaps:Object.fromEntries(Object.entries(data.swaps||proposal.swaps).filter(([a,b])=>EX[a]&&EX[b])),cambios:data.cambios.map(String).slice(0,10),explicacion:String(data.explicacion||'').slice(0,800)}}}catch(e){}}
 REV[revKey(U,ws)]={status:'propuesta',answers:A,proposal};saveRev(U,ws);render()}

/* ---------- entrenador IA ---------- */
let CHAT={};
function coachContext(u){const ws=weekStart(YM,sel);return{perfil:prof(u),hoy:{fecha:dk(YM,sel),sesion:(sesOf(YM,sel,u)&&SES[sesOf(YM,sel,u)].n)||'sin sesión',tarde:pmOf(YM,sel)},nutricion:nutrition(YM,sel,u),semana:weekData(u,ws),volumen:weekSets(u,YM,sel)}}
function renderCoach(){const msgs=CHAT[U]||[];
 let h='<section class="hero card"><div class="ht"><p class="eyebrow">Entrenador IA · '+USERS[U].n+'</p><h2>Pregunta a tu entrenador</h2><p class="sub">Conoce tu perfil, tu plan de hoy, lo que has registrado esta semana y la nutrición del día. Te explica sus decisiones.</p></div></section>';
 const sugg=['¿Por qué hoy toca esta sesión?','¿Qué como antes de la clase de la tarde?','¿Debería subir peso en sentadilla?','Me duele el hombro, ¿qué cambio?'];
 h+='<section class="blk"><div class="card chat" id="chat">'+(msgs.length?msgs.map(m=>'<div class="msg '+(m.role==='user'?'me':'ai')+'"></div>').join(''):'<p class="sub">Todavía no hay conversación. Prueba con una de estas preguntas:</p>')+'</div>'+(msgs.length?'':'<div class="chips">'+sugg.map(s=>'<button class="pill sugg" data-q="'+esc(s)+'">'+esc(s)+'</button>').join('')+'</div>')+'</section>';
 h+='<section class="blk"><div class="card"><label class="lab" for="cq">Tu pregunta</label><textarea id="cq" class="inp wide" rows="3" placeholder="Escribe aquí"></textarea><button class="btn solid wide" id="cq-go"'+(sb&&session?'':' disabled')+'>Preguntar</button><p class="sub" id="cq-msg">'+(sb&&session?'':'El entrenador IA necesita Supabase, la sesión iniciada y la función coach desplegada.')+'</p></div></section>';
 $('main').innerHTML=h;const box=$('chat');if(msgs.length){[...box.children].forEach((el,i)=>el.textContent=msgs[i].content);box.scrollTop=box.scrollHeight}}
async function fnError(err){try{const c=err&&err.context;if(c&&typeof c.json==='function'){const st=c.status;let j=null;try{j=await c.clone().json()}catch(x){}
  if(st===404)return 'la función «coach» no está desplegada en Supabase';if(st===401)return 'tu sesión no está autorizada: comprueba que tu correo está en la tabla members';
  if(j&&j.error)return String(j.error).slice(0,200);return 'error '+st}
 const m=String(err&&err.message||err);if(/Failed to send|fetch/i.test(m))return 'no se ha podido conectar con la función «coach»: probablemente no está desplegada';return m.slice(0,200)}catch(x){return 'error desconocido'}}
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error('ha tardado demasiado en responder')),ms))]);
async function askCoach(q){q=String(q||'').trim();if(!q)return;const msg=$('cq-msg');CHAT[U]=CHAT[U]||[];CHAT[U].push({role:'user',content:q});renderCoach();$('cq-msg').textContent='El entrenador está pensando…';
 try{const {data,error}=await withTimeout(sb.functions.invoke('coach',{body:{mode:'chat',persona:U,context:coachContext(U),history:CHAT[U].slice(-10)}}),90000);if(error)throw error;if(data&&data.error)throw new Error(data.error);
  CHAT[U].push({role:'assistant',content:String(data&&data.answer||'Sin respuesta')});sb.from('coach_messages').insert([{persona:U,role:'user',content:q},{persona:U,role:'assistant',content:String(data&&data.answer||'')}]).then(()=>{});renderCoach()}
 catch(e){CHAT[U].pop();const why=await fnError(e);renderCoach();const ta=$('cq');if(ta)ta.value=q;$('cq-msg').textContent='El entrenador no ha respondido: '+why+'.'}}
async function loadChat(){if(!sb||!session)return;const r=await sb.from('coach_messages').select('persona,role,content,created_at').order('created_at',{ascending:true}).limit(200);if(r.error)return;CHAT={};for(const m of r.data||[]){if(!USERS[m.persona])continue;(CHAT[m.persona]=CHAT[m.persona]||[]).push({role:m.role,content:m.content})}if(tab==='coach')renderCoach()}

/* ---------- metodología y menú Más ---------- */
function renderMetodo(){let h='<section class="hero card"><div class="ht"><p class="eyebrow">Metodología</p><h2>En qué se basa EVOLFIT</h2><p class="sub">Cada cifra de la app sale de esta base. El nivel indica cuánta confianza merece: sólida, moderada, limitada, consenso de expertos o estimación.</p></div></section>';
 h+='<section class="blk"><div class="evid">'+EVID.map(e=>'<article class="card"><div class="ct"><h4>'+e.t+'</h4><span class="pill '+(e.lvl==='Sólida'?'g':e.lvl==='Limitada'||e.lvl==='Estimación'?'o':'')+'">'+e.lvl+'</span></div><p><b>'+e.v+'</b></p><p class="note">'+e.d+'</p><a class="src" href="'+e.url+'" target="_blank" rel="noopener">'+e.src+'</a></article>').join('')+'</div></section>';
 h+='<section class="blk"><h3>Cómo decide el entrenador</h3><div class="card"><p class="sub">El entrenador IA trabaja con cinco especialistas: entrenamiento, nutrición, rendimiento, recuperación y evidencia científica. Cada uno analiza tus datos por separado y el entrenador principal une sus conclusiones y decide. No busca estudios nuevos en internet: usa esta base, que se puede ampliar. Nunca cambia tu plan sin que lo valides en la revisión semanal.</p></div></section>';
 $('main').innerHTML=h}
function renderMas(){const pr=pendingReview(U);
 const it=[['review','Revisión semanal',pr?'Pendiente: semana del '+(+pr.slice(8))+' '+MES[+pr.slice(5,7)-1]:'Al día'],['perfil','Perfil',profOk(U)?'Completo':'Faltan datos'],['prog','Programar el mes','Clases de tarde y calendarios'],['metodo','Metodología','Base científica de la app'],['cuenta','Cuenta','Sesión y sincronización']];
 $('main').innerHTML='<section class="hero card"><div class="ht"><p class="eyebrow">Más</p><h2>'+USERS[U].n+'</h2></div></section><section class="blk"><div class="menu">'+it.map(([t,l,s])=>'<button class="card mi" data-go="'+t+'"><b>'+l+'</b><small>'+s+'</small><span aria-hidden="true">›</span></button>').join('')+'</div></section>'}

/* ---------- eventos de las nuevas pantallas ---------- */
main.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){setTab(g.dataset.go);return}
 if(tab==='perfil'){const db2=e.target.closest('.scale.days button');if(db2){PROF[U]=PROF[U]||{};const cur=new Set(amDays(U));const n=+db2.dataset.v;cur.has(n)?cur.delete(n):cur.add(n);PROF[U].amDias=[...cur].sort();db2.setAttribute('aria-pressed',cur.has(n));for(const k in CACHE)delete CACHE[k];saveProf(U);const m=$('pf-msg');if(m)m.textContent='Guardado.';return}}
 if(tab==='review'){const sb2=e.target.closest('.scale button');if(sb2){const id=sb2.parentNode.dataset.rv;revDraft.A[id]=+sb2.dataset.v;for(const b of sb2.parentNode.children)b.setAttribute('aria-pressed',b===sb2);return}
  if(e.target.id==='rv-go'){submitReview();return}
  if(e.target.id==='rv-ok'){const ws=pendingReview(U)||prevWeekStart();REV[revKey(U,ws)].status='validada';saveRev(U,ws);for(const k in CACHE)delete CACHE[k];render();return}
  if(e.target.id==='rv-redo'){const ws=pendingReview(U)||prevWeekStart();REV[revKey(U,ws)].status='pendiente';render();return}}
 if(tab==='coach'){const q=e.target.closest('.sugg');if(q){askCoach(q.dataset.q);return}if(e.target.id==='cq-go'){askCoach($('cq').value);return}}});
main.addEventListener('change',e=>{const t=e.target;
 if(tab==='perfil'&&t.dataset.pf){PROF[U]=PROF[U]||{};PROF[U][t.dataset.pf]=t.type==='time'||t.tagName!=='INPUT'?t.value:t.value.replace(',','.').replace(/[^0-9.]/g,'');saveProf(U);const m=$('pf-msg');if(m)m.textContent='Guardado.'}
 if(tab==='review'&&t.dataset.rvs){revDraft.A[t.dataset.rvs]=t.value;if(t.dataset.rvs==='molestias')renderReviewKeep()}});
function renderReviewKeep(){const A=revDraft.A,ws=revDraft.ws;REV[revKey(U,ws)]=Object.assign(REV[revKey(U,ws)]||{status:'pendiente'},{answers:A});renderReview()}

/* ---------- arranque ---------- */
{const h=(location.hash||'').slice(1);for(const k in HASH)if(HASH[k]===h)tab=k}
render();initSB();
try{fetch('months.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{const o=validMonths(j);if(o&&Object.keys(o).length){FILEM=o;for(const k in o)delete CACHE[k];render()}}).catch(()=>{})}catch(e){}
try{if('serviceWorker' in navigator&&location.protocol==='https:'&&!/claude/.test(location.hostname))navigator.serviceWorker.register('sw.js')}catch(e){}
}
