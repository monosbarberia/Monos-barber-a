const yo=document.currentScript;
document.head.insertAdjacentHTML("beforeend","<style>\n:root{--menu:calc(50px + env(safe-area-inset-bottom,0px))}\nbody{padding-bottom:var(--menu)}\n.screen{min-height:calc(100vh - var(--menu));min-height:calc(100dvh - var(--menu))}\n.bar{bottom:var(--menu);padding-bottom:10px}\n.nav{position:fixed;left:0;right:0;bottom:0;height:var(--menu);padding-bottom:env(safe-area-inset-bottom,0px);display:flex;background:#fff;border-top:1px solid #e5e7eb;z-index:400}\n.nav button{flex:1;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;background:none;border:0;color:#6b7280;font:500 .66rem var(--sans);cursor:pointer}\n.nav button.on{color:#b08d3c;font-weight:700}\n.nav svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n#tiendaBox{position:fixed;left:0;right:0;top:0;bottom:var(--menu);z-index:200;background:#f8f9fa;color:#1c3823;text-align:center;display:none}\n#tiendaBox p{position:absolute;left:0;right:0;top:45%}\n#tiendaBox iframe{position:relative;width:100%;height:100%;border:0}\n\nbody{background:#f8f9fa;color:#111a2b;font-size:15px}\n.screen,.modal,.info-tooltip{--crema:#111a2b;--suave:#5f6674;--linea:#e5e7eb;color:#111a2b}\n.screen,#home{background:#f8f9fa;background-image:none;padding-top:0}\n.stitch::before,.stitch::after{display:none}\n\n/* Cabeceras verde bosque */\n.home-top,.screen .top{margin:0 -20px;background:linear-gradient(180deg,#25503a,#1c3823)}\n.home-top{padding:calc(12px + env(safe-area-inset-top,0px)) 20px 12px}\n#home .logo{width:110px;margin:0 auto 4px}\n#home .marca{font-size:.75rem}\n.screen .top{position:sticky;top:0;z-index:30;padding:env(safe-area-inset-top,0px) 14px 0;min-height:calc(50px + env(safe-area-inset-top,0px))}\n.back,.hello{color:#fff;font-size:.88rem}\n.titulo{margin:14px 0 8px}\n.titulo h2,#services .titulo h2,#datetime .titulo h2{font:700 1.05rem var(--sans)}\n.titulo span{color:#7b8494;text-transform:none;letter-spacing:0}\n.prog{background:#e5e7eb}\n.slogan{font-size:1.2rem;color:#1c3823}\n.bienvenida{font-size:.8rem}\n\n/* Tarjetas y campos */\n.card,#home .card,.service-item{background:#fff;border:1px solid #e5e7eb;border-radius:14px;box-shadow:0 2px 8px rgba(17,26,43,.07)}\n.card,#home .card{padding:16px}\n.lab,.grp{font-size:.66rem;color:#7b8494}\n.field-wrap,input[type=\"date\"],select{background:#fff;border:1px solid #d6dbd0;box-shadow:none}\ninput[type=\"date\"],select{height:44px;color:#111a2b}\n.field-wrap input{height:42px;color:#111a2b;caret-color:#1c3823;font-size:16px}\n.field-wrap input::placeholder{color:#8a948b}\n.field-wrap input:-webkit-autofill{-webkit-text-fill-color:#111a2b;box-shadow:0 0 0 1000px #fff inset}\n.field-wrap:focus-within,#home .field-wrap:focus-within,input[type=\"date\"]:focus,select:focus{border-color:#2b5c3b;box-shadow:none}\nselect option{background:#fff}\ninput[type=\"date\"]::-webkit-calendar-picker-indicator{filter:none}\n\n/* Servicios */\n.service-row{margin-bottom:8px}\n.service-item{min-height:52px;padding:6px 12px;font-size:.9rem}\n.service-item>span:first-child{font-size:.92rem}\n.service-item.selected{background-color:#c9a45c;background-image:none;border-color:#c9a45c;color:#14241a}\n.p-usd{font-size:.98rem;color:#111a2b}\n.p-tasa{font-size:.7rem}\n.info-btn{width:32px;height:32px;font-size:.95rem;border-color:#d6dbd0;background:#fff}\n.prox-banner{background:#f7f4e6}\n.prox-banner b,.terms-t{font:700 .92rem var(--sans);color:#1c3823;letter-spacing:1px}\n\n/* Botones dorados como en la tienda */\n.btn{min-height:40px;border-radius:8px;font-size:.8rem;letter-spacing:.4px}\n.btn-oro,#home .btn-oro{background-color:#c9a45c;background-image:none;color:#14241a;box-shadow:none}\n.btn-oro:not(:disabled)::after{display:none}\n.btn-oro:disabled,#home .btn-oro:disabled{background:#e6e9e1;color:#8c968d}\n.btn-line,#home .btn-line{min-height:38px;font-size:.7rem;color:#1c3823;border-color:#c9a45c;background:#fff;box-shadow:none}\n.btn-link{font-size:.82rem}\n\n/* Barra de total, resumen y ventanas */\n.bar{background:#fff;background-image:none;border-top:1px solid #e5e7eb;padding-top:8px}\n.bar .col{color:#111a2b}\n.bar small{color:#5f6674}\n.bar .total{font-size:1.15rem;color:#1c3823}\n.cuando span{font-size:.9rem;color:#1c3823}\n.bar .btn{min-width:130px}\n.terms{padding:16px}\n.terms-l{font-size:.85rem}\n.check{background:#f7f4e6;border-color:#c9a45c;font-size:.85rem}\n.check input{accent-color:#1c3823}\n.modal,.info-tooltip{background:#fff;background-image:none;border-color:#e5e7eb}\n.modal h3{font:700 1.1rem var(--sans);color:#1c3823}\n.modal p,.paso,.dato{font-size:.85rem}\n.paso b{color:#1c3823}\n.aviso{background:#f7f4e6;font-size:.8rem}\n.dato{border-bottom-color:#e5e7eb}\n.dato.total b,.resumen .t b{color:#1c3823}\n/* Tamaños iguales a la tienda */\n.screen .top{min-height:calc(42px + env(safe-area-inset-top,0px))}\n.back,.hello{font-size:.75rem}\n.titulo h2,#services .titulo h2,#datetime .titulo h2{font-size:.92rem}\n.titulo span,.grp,.lab{font-size:.66rem}\n.slogan{font-size:1rem}\n.bienvenida{font-size:.73rem}\n.btn{min-height:34px}\n.btn-line,#home .btn-line{min-height:32px;font-size:.66rem}\n.btn-link{font-size:.73rem;min-height:34px}\n.field-wrap input,input[type=\"date\"],select{height:38px}\n.service-item{min-height:44px}\n.service-item>span:first-child{font-size:.85rem}\n.p-usd{font-size:.92rem}\n.p-tasa{font-size:.66rem}\n.info-btn{width:28px;height:28px;font-size:.85rem}\n.terms-l,.check{font-size:.76rem}\n.bar .total{font-size:.98rem}\n.cuando span{font-size:.8rem}\n.bar small{font-size:.66rem}\n.bar .btn{min-width:110px}\n</style>");
document.body.insertAdjacentHTML("beforeend","<div id=\"tiendaBox\"><p>Cargando tienda...</p></div>\n<nav class=\"nav\" id=\"nav\">\n  <button type=\"button\" data-v=\"inicio\" class=\"on\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6\"/></svg>Inicio</button>\n  <button type=\"button\" data-v=\"citas\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 5h16v16H4zM4 10h16M8 3v4M16 3v4\"/></svg>Citas</button>\n  <button type=\"button\" data-v=\"tienda\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 8h14l1 13H4zM8 8a4 4 0 0 1 8 0\"/></svg>Tienda</button>\n</nav>\n");

const ARCHIVO_TIENDA=(yo&&yo.dataset.tienda)||"tienda.html";
let marco=null;
const caja=document.getElementById('tiendaBox');
function marca(v){document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v))}
function cerrarTienda(){caja.style.display='none';document.body.style.overflow=''}
// La tienda (y sus fotos) solo se descarga la primera vez que se entra
function abrirTienda(){
  caja.style.display='block';document.body.style.overflow='hidden';
  if(marco)return;
  marco=document.createElement('iframe');marco.title='Tienda';
  marco.onload=function(){
    const d=marco.contentDocument;
    d.addEventListener('click',e=>{
      const a=e.target.closest('a'),r=d.querySelector('.lnkres');
      if(a&&r&&a.getAttribute('href')===r.getAttribute('href')){e.preventDefault();irCitas()}
    },true);
  };
  marco.src=ARCHIVO_TIENDA;caja.appendChild(marco);
}
function irCitas(){
  cerrarTienda();marca('citas');
  if(!homeScreen.classList.contains('active'))return;
  if(!btnStart.disabled)btnStart.click();
  else{marca('inicio');nameInput.focus()}
}
document.getElementById('nav').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;const v=b.dataset.v;
  if(v==='inicio'){cerrarTienda();showScreen('home')}
  else if(v==='tienda'){abrirTienda();marca('tienda')}
  else irCitas();
};
const mostrarAntes=showScreen;
showScreen=function(n){mostrarAntes(n);marca(n==='home'?'inicio':'citas')};
const frescoAntes=recargarFresco;
recargarFresco=function(){if(caja.style.display!=='block')frescoAntes()};

/* Inicio: franja verde y logo más grandes. Cita: icono de persona + nombre */
document.head.insertAdjacentHTML('beforeend',`<style>
#home .home-top{padding:calc(34px + env(safe-area-inset-top,0px)) 20px 30px}
#home .logo{width:230px;max-width:68%;margin:0 auto 10px}
#home .marca{font-size:.95rem}
.hello{display:flex;align-items:center;gap:5px;font:600 .75rem var(--sans)}
.hello svg{width:20px;height:20px;flex-shrink:0}
.hello span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media(max-height:640px){#home .home-top{padding-top:18px;padding-bottom:16px}#home .logo{width:170px}}
</style>`);
btnStart.addEventListener('click',function(){
  const n=nameInput.value.trim().split(' ')[0];
  ['helloChip','helloChip2'].forEach(id=>{
    const el=document.getElementById(id);
    el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg><span></span>';
    el.lastChild.textContent=n;
  });
});

/* ===== Detalles como las fotos de referencia ===== */
(function(){
const ic=(d,c)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='${c||'#bf9b55'}' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'>${d}</svg>`)}")`;
const user=ic("<circle cx='12' cy='8' r='4'/><path d='M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7'/>"),
tel=ic("<path d='M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2z'/>"),
pin=ic("<path d='M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z'/><circle cx='12' cy='10' r='2.5'/>"),
insta=ic("<rect x='3' y='3' width='18' height='18' rx='5'/><circle cx='12' cy='12' r='4'/><path d='M17.5 6.5h.01'/>"),
face=ic("<circle cx='12' cy='12' r='9'/><path d='M13 21v-8h3M10 13h3V9.500c0-1.500 1-2.500 3-2.500'/>"),
help=ic("<circle cx='12' cy='12' r='9'/><path d='M9.500 9a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 .900-1 1.700M12 17h.01'/>",'#6b665c'),
bell=ic("<path d='M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4'/>",'#7a5c25'),
off=ic("<circle cx='12' cy='12' r='9'/>",'#14301f'),
on=ic("<circle cx='12' cy='12' r='9'/><path d='M8 12l3 3 5-6'/>",'#14301f');
document.head.insertAdjacentHTML('beforeend',`<style>
body,.screen,#home{background:#f8f4ea}
.home-top,#home .home-top{background:linear-gradient(115deg,#12301f,#25503a)}
.screen .top{background:#142e1f}
.back,.hello{color:#d9b979}
#home .slogan{color:#14301f;font-size:1.05rem}
.slogan::before{content:"“"}.slogan::after{content:"”"}
.card,#home .card{background:#fcfaf4;border:1px solid #e8dcc0;box-shadow:0 6px 16px rgba(90,70,30,.1)}
.rtc{margin:0 0 12px;text-align:left;font-weight:700;font-size:.85rem;color:#bf9b55;text-transform:uppercase}
.lab,.grp{color:#77726a}
.grp{color:#b08f4f}
.field-wrap{border-color:#e6d9bd;background-repeat:no-repeat;background-position:12px center;background-size:18px}
#wrapName{background-image:${user}}#wrapPhone{background-image:${tel}}
.field-wrap input{padding-left:40px;background:transparent}
.btn-oro,#home .btn-oro{background:linear-gradient(100deg,#c8a15c,#e2c382 50%,#c8a15c);color:#14241a;box-shadow:0 3px 8px rgba(120,90,30,.25)}
.btn-oro:disabled,#home .btn-oro:disabled{background:linear-gradient(100deg,#c8a15c,#e2c382 50%,#c8a15c);color:#14241a;opacity:.55}
.btn-link{color:#6b665c}
#btnHow::before{content:"";display:inline-block;width:16px;height:16px;margin-right:6px;vertical-align:-3px;background:${help} center/contain no-repeat}
.quick .btn-line,#home .quick .btn-line{color:#b08f4f;border-color:#cfae6c;background:#fcfaf4;gap:5px}
.quick a::before{content:"";width:14px;height:14px;flex-shrink:0;background:center/contain no-repeat}
.quick a:nth-child(1)::before{background-image:${pin}}.quick a:nth-child(2)::before{background-image:${insta}}.quick a:nth-child(3)::before{background-image:${face}}
@media(max-width:380px){.quick a::before{display:none}}
.titulo span{color:#b08f4f}
.prog{background:#ede5d2}
.service-item,.service-item.selected{background:#f9f4e9;border:1px solid #ddc699;color:#111a2b;box-shadow:0 2px 5px rgba(90,70,30,.08)}
.service-item.selected{background:#f4e9cf;border-color:#b8934a}
.service-item.selected .p-usd{color:#111a2b}
.p-tasa,.service-item.selected .p-tasa{color:#8a7446}
.service-row:not(.locked) .service-item>span:first-child{display:flex;align-items:center;gap:9px}
.service-row:not(.locked) .service-item>span:first-child::before{content:"";width:21px;height:21px;flex-shrink:0;background:${off} center/contain no-repeat}
.service-row:not(.locked) .service-item.selected>span:first-child::before{background-image:${on}}
.cortesia{color:#8a7446}
.info-btn{background:transparent;border:1.500px solid #c8a15c;color:#b08f4f}
.prox-banner{background:#f8eed6;border:1px dashed #d5b877}
.prox-banner b{color:#7a5c25}
.prox-banner b::before{content:"";display:inline-block;width:18px;height:18px;margin-right:7px;vertical-align:-3px;background:${bell} center/contain no-repeat}
.bar{background:#fcfaf4;border-top-color:#eadfc6}
#btnToDate::after{content:"→";display:inline;position:static;width:auto;height:auto;background:none;transform:none;animation:none;margin-left:9px;font-size:1rem}
.nav{background:#fcfaf4;border-top-color:#eadfc6}
.nav button.on{color:#bf9b55}
.nav button.on::after{content:"";position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 2px);width:5px;height:5px;border-radius:50%;background:#c8a15c}
</style>`);
document.querySelector('#home .card').insertAdjacentHTML('afterbegin','<p class="rtc">Reserva tu cita</p>');
})();
