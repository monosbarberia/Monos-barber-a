/* Horario extra · 1:00 PM — Mono's Barbería
   Se carga con una sola línea al final de index.html.
   PUBLICO=false: solo funciona si abres la web con ?vip=1 (para probar).
   PUBLICO=true: funciona para todos los clientes. */
(function(){
const PUBLICO=true;
try{if(/[?&]vip(=|&|$)/.test(location.search))localStorage.setItem('vip_test','1')}catch(e){}
let probando=false;try{probando=localStorage.getItem('vip_test')==='1'}catch(e){}
if(!PUBLICO&&!probando)return;

const VIP_SLOTS=['1:00 PM','1:30 PM'];
let VIP=false;
const $=s=>document.querySelector(s);

/* ---------- Estilos del modo horario extra ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
.vip-banner{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;margin:8px 0 10px;padding:10px 12px;border-radius:12px;background:#5b1f3b;color:#f3e3b3;font-size:.76rem;line-height:1.35}
.vip-banner b{font-size:.8rem;letter-spacing:1px;text-transform:uppercase;color:#e2c382}
.vip-banner span{flex:1;min-width:150px}
.vip-banner button{background:none;border:1px solid #e2c382;border-radius:8px;color:#e2c382;font:700 .7rem var(--sans);padding:6px 10px;cursor:pointer}
.vip-banner.flash{animation:vipFlash .5s ease 2}
@keyframes vipFlash{50%{background:#a33a68}}
.vip-oferta{margin:6px 0 14px;padding:12px 14px;border:1.5px dashed #7a2146;border-radius:14px;background:#fbeff3;font-size:.8rem;line-height:1.4;color:#3b1a28}
.vip-oferta b{display:block;margin-bottom:2px;color:#5b1f3b}
.vip-oferta button{display:block;width:100%;margin-top:10px;min-height:38px;border:0;border-radius:8px;background:linear-gradient(100deg,#6d1b3f,#a33a68 50%,#6d1b3f);color:#fff;font:700 .8rem var(--sans);letter-spacing:.4px;text-transform:uppercase;cursor:pointer}
body.vip,body.vip .screen,body.vip #home{background:#f6f0f1}
body.vip .screen .top{background:linear-gradient(115deg,#2a0e1a,#5b1f3b)}
body.vip .back,body.vip .hello{color:#e2c382}
body.vip .titulo span,body.vip .grp{color:#8c2f56}
body.vip .prog i{background:linear-gradient(90deg,#b8345f,#e2b25c)}
body.vip .service-item,body.vip .service-item.selected{border-color:#d8b7c3;background:linear-gradient(180deg,#fdf7f9,#f6e8ee)}
body.vip .service-item.selected{border-color:#7a2146;background:linear-gradient(180deg,#f3d9e3,#ebc5d5)}
body.vip .btn-oro{background:linear-gradient(100deg,#6d1b3f,#a33a68 50%,#6d1b3f)!important;color:#fff!important;border-color:#5b1f3b}
body.vip .bar,body.vip .nav{background:#f8eef2;border-top-color:#e2c3d0}
body.vip .bar .total,body.vip .cuando span{color:#5b1f3b}
body.vip #datetime .fw2{border-color:#d8b7c3}
</style>`);

/* ---------- Piezas nuevas en pantalla ---------- */
const textoBanner='<b>Horario extra</b><span>A la 1:00 P.M. Cada servicio cuesta el doble. Máximo 2 servicios.</span><button type="button" class="vip-salir">Salir del horario extra</button>';
['#services .prog','#datetime .prog'].forEach(sel=>{
  const el=$(sel);if(!el)return;
  const b=document.createElement('div');b.className='vip-banner hidden';b.innerHTML=textoBanner;el.after(b);
});
const pista=$('#datetime .pista');
const oferta=document.createElement('div');
oferta.id='vipOferta';oferta.className='vip-oferta hidden';
oferta.innerHTML='<b>¿No hay turno para el día que deseas?</b>Resérvate en el <b style="display:inline">horario extra</b> a la 1:00 P.M. Solo puedes elegir hasta dos servicios y cada servicio elegido cuesta el doble.<button type="button" id="vipBtn">Horario extra</button>';
if(pista)pista.after(oferta);

/* ---------- Precios dobles ---------- */
const entradas=()=>document.querySelectorAll('input[name="service"]');
function ponP(i,p){const e=i.closest('.service-item').querySelector('.p-usd');if(e)e.textContent=fmtUsd(p)}
function dobla(){entradas().forEach(i=>{i.dataset.base=i.getAttribute('data-price');const p=Math.round(parseFloat(i.dataset.base)*200)/100;i.setAttribute('data-price',p);ponP(i,p)})}
function restaura(){entradas().forEach(i=>{if(i.dataset.base){i.setAttribute('data-price',i.dataset.base);ponP(i,parseFloat(i.dataset.base));delete i.dataset.base}})}
function limpiaSel(){document.querySelectorAll('input[name="service"]:checked').forEach(i=>{i.checked=false;i.closest('.service-item').classList.remove('selected')})}

function applyVip(on){
  if(on===VIP)return;
  if(on)dobla();else restaura();
  VIP=on;
  document.body.classList.toggle('vip',on);
  document.querySelectorAll('.vip-banner').forEach(b=>b.classList.toggle('hidden',!on));
  oferta.classList.add('hidden');
  if(on&&document.querySelectorAll('input[name="service"]:checked').length>2)limpiaSel();
  updateSummary();
}
$('#vipBtn').onclick=()=>{showScreen('services');applyVip(true)};
document.addEventListener('click',e=>{if(e.target.closest('.vip-salir'))applyVip(false)});

/* ---------- Máximo 2 servicios en horario extra ---------- */
const tsOrig=toggleService;
toggleService=function(label,group){
  if(VIP){
    const cb=label.querySelector('input[type="checkbox"]');
    if(cb&&!cb.disabled&&!cb.checked){
      let n=document.querySelectorAll('input[name="service"]:checked').length;
      if(group==='main-cut'&&document.querySelector('input[data-group="main-cut"]:checked'))n--;
      if(n>=2){document.querySelectorAll('.vip-banner').forEach(b=>{b.classList.add('flash');setTimeout(()=>b.classList.remove('flash'),1200)});return}
    }
  }
  tsOrig(label,group);
};

/* ---------- Horarios ---------- */
const nVip=()=>Math.min(2,Math.max(1,document.querySelectorAll('input[name="service"]:checked').length));
async function listos(){let w=0;while(!window.firebaseReady&&w<15000){await new Promise(r=>setTimeout(r,250));w+=250}return !!window.firebaseReady}
async function ocupados(f){
  const occ=[];let cerrado=false;
  const {data,error}=await window.supabaseClient.from('turnos_ocupados').select('turno').eq('fecha',f);
  if(error)throw error;
  (data||[]).forEach(r=>occ.push(r.turno));
  try{const rb=await window.supabaseClient.from('bloqueos').select('turno').eq('fecha',f);(rb.data||[]).forEach(b=>{if(!b.turno)cerrado=true;else occ.push(b.turno)})}catch(e){}
  return {occ,cerrado};
}
function vipLibre(r,f,n){
  if(r.cerrado)return false;
  const need=VIP_SLOTS.slice(0,n);
  if(f===getTodayStr()&&slotYaPaso(need[0]))return false;
  return need.every(s=>!r.occ.includes(s));
}
async function vipSlots(){
  const f=dateInput.value;
  const poner=t=>{timeSelect.innerHTML='<option value="">'+t+'</option>';timeSelect.disabled=true;validateSubmit()};
  if(!f)return poner('Selecciona fecha primero...');
  if(f<getTodayStr())return poner('No puedes elegir fechas pasadas');
  const p=f.split('-');
  if(new Date(+p[0],+p[1]-1,+p[2]).getDay()===0)return poner('Cerrado los domingos');
  timeSelect.innerHTML='<option value="">Cargando turnos...</option>';timeSelect.disabled=true;
  if(!await listos())return poner('Sin conexión. Cambia de fecha para reintentar');
  let r;try{r=await ocupados(f)}catch(e){return poner('Mala señal. Cambia de fecha para reintentar')}
  if(!vipLibre(r,f,nVip()))return poner(r.cerrado?'Este día no hay turnos':'No hay hueco en horario extra este día');
  if(await telBloqueado())return poner('No hay turnos disponibles este día');
  timeSelect.innerHTML='<option value="">Elegir horario...</option><option value="1:00 PM">1:00 PM</option>';
  timeSelect.disabled=false;timeSelect.value='1:00 PM';validateSubmit();
}
async function ofrece(){
  const f=dateInput.value,o=timeSelect.options[0];
  if(VIP||!f||!timeSelect.disabled||!o||o.textContent!=='No hay turnos disponibles este día')return;
  try{
    if(await telBloqueado())return;
    const r=await ocupados(f);
    if(dateInput.value===f&&vipLibre(r,f,1))oferta.classList.remove('hidden');
  }catch(e){}
}
const utsOrig=updateTimeSlots;
updateTimeSlots=async function(){
  oferta.classList.add('hidden');
  if(VIP){await vipSlots();return}
  await utsOrig();
  await ofrece();
};
dateInput.removeEventListener('change',utsOrig);
dateInput.addEventListener('change',()=>updateTimeSlots());

const gsOrig=getSlotsForBooking;
getSlotsForBooking=function(t){return VIP?VIP_SLOTS.slice(0,nVip()):gsOrig(t)};

/* ---------- Precios que llegan de la base de datos ---------- */
const cpOrig=cargarPrecios;
cargarPrecios=async function(){
  const era=VIP;if(era)restaura();
  await cpOrig();
  if(era){dobla();updateSummary()}
};

/* ---------- Marca "Horario extra:" al guardar la cita ---------- */
function parchea(){
  const c=window.supabaseClient;
  if(!c)return false;
  if(c._vip)return true;
  const from=c.from.bind(c);
  c.from=function(t){
    const q=from(t);
    if(t==='turnos'&&q&&q.insert){
      const ins=q.insert.bind(q);
      q.insert=function(rows,o){
        if(VIP&&Array.isArray(rows))rows=rows.map(r=>Object.assign({},r,{servicios:'Horario extra: '+r.servicios}));
        return ins(rows,o);
      };
    }
    return q;
  };
  c._vip=true;return true;
}
const tp=setInterval(()=>{if(parchea())clearInterval(tp)},200);
setTimeout(()=>clearInterval(tp),30000);

/* ---------- Confirmación y salida ---------- */
const mcOrig=mostrarConfirmacion;
mostrarConfirmacion=function(n){
  mcOrig(n);
  if(VIP){
    $('#confirmBox h3').textContent='¡Tu cita en horario extra está reservada!';
    const s=document.getElementById('confServ');s.textContent='Horario extra: '+s.textContent;
  }
};
const ccOrig=cerrarConfirmacion;
cerrarConfirmacion=function(){
  $('#confirmBox h3').textContent='¡Tu cita está reservada!';
  ccOrig();applyVip(false);
};
const ssOrig=showScreen;
showScreen=function(n){if(n==='home'&&VIP)applyVip(false);ssOrig(n)};
})();
