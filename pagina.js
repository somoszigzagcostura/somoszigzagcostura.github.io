const $=i=>document.getElementById(i), W='#fff',T='#017f8d',D='#01525c',O='#d9712b',C='#fff3d6',G='#598957';
const svg=s=>`<svg viewBox="0 0 200 170" aria-hidden="true">${s}</svg>`;
const A={
maq:svg(`<ellipse cx="100" cy="152" rx="84" ry="7" fill="${D}" opacity=".25"/><rect x="22" y="128" width="156" height="22" rx="6" fill="${D}"/><path d="M34 44h112q24 0 24 24v60h-40V88H66v14H40V88q-12 0-12-14V56q0-12 6-12z" fill="${W}"/><path d="M130 88h40v40h-40z" fill="#f3dfb4"/><circle cx="152" cy="66" r="11" fill="${O}"/><path d="M92 30h20v14H92z" fill="${O}"/><path d="M53 102v24" stroke="${D}" stroke-width="4"/><path d="M42 126h22" stroke="${D}" stroke-width="4"/><path d="M102 34Q60 20 53 60" fill="none" stroke="${O}" stroke-width="2.5"/>`),
bolso:svg(`<ellipse cx="100" cy="154" rx="76" ry="7" fill="${D}" opacity=".25"/><path d="M68 72Q68 16 100 16t32 56" fill="none" stroke="${O}" stroke-width="9"/><path d="M34 66h132l12 72q1 14-14 14H36q-15 0-14-14z" fill="${T}"/><path d="M34 66h132l3 18H31z" fill="${D}"/><path d="M36 132h128" stroke="${W}" stroke-width="3" stroke-dasharray="9 6"/><circle cx="68" cy="75" r="4" fill="${W}"/><circle cx="132" cy="75" r="4" fill="${W}"/>`),
recto:svg(`<rect x="20" y="24" width="160" height="124" rx="5" fill="${C}"/><path d="M62 24q-24 26 4 50t-6 74" fill="none" stroke="${O}" stroke-width="6" stroke-dasharray="12 8"/><path d="M134 24v124" stroke="${T}" stroke-width="6" stroke-dasharray="12 8"/>`),
hilo:svg(`<rect x="66" y="26" width="68" height="16" rx="5" fill="${W}"/><rect x="74" y="42" width="52" height="82" fill="${O}"/><path d="M74 56l52-8M74 72l52-8M74 88l52-8M74 104l52-8M74 120l52-8" stroke="#a94f17" stroke-width="3"/><rect x="66" y="124" width="68" height="16" rx="5" fill="${W}"/><path d="M126 112q50 6 34 30t-60 14" fill="none" stroke="${O}" stroke-width="4"/>`),
tij:svg(`<path d="M62 24l54 88" stroke="${W}" stroke-width="13" stroke-linecap="round"/><path d="M138 24l-54 88" stroke="#e5efef" stroke-width="13" stroke-linecap="round"/><circle cx="100" cy="86" r="5" fill="${D}"/><g fill="none" stroke="${O}" stroke-width="11"><ellipse cx="70" cy="130" rx="19" ry="22"/><ellipse cx="130" cy="130" rx="19" ry="22"/></g>`),
patron:svg(`<rect x="24" y="20" width="152" height="132" rx="4" fill="${W}"/><path d="M58 38h26q16 18 32 0h26l16 26-20 14v58H62V78L42 64z" fill="${C}" stroke="${O}" stroke-width="4" stroke-dasharray="9 6"/><path d="M100 70v52" stroke="${T}" stroke-width="3"/><path d="M94 116l6 9 6-9M94 76l6-9 6 9" fill="none" stroke="${T}" stroke-width="3"/>`),
web:svg(`<rect x="18" y="24" width="164" height="112" rx="9" fill="${T}"/><rect x="26" y="46" width="148" height="82" fill="${W}"/><circle cx="32" cy="35" r="4" fill="${W}"/><circle cx="45" cy="35" r="4" fill="${W}"/><path d="M52 60h12q6 8 12 0h12l9 14-10 7v36H53V81l-10-7z" fill="${O}"/><path d="M122 60h30l10 57h-50z" fill="${G}"/><path d="M8 138h184l-10 12H18z" fill="${D}"/>`),
tela:svg(`<path d="M52 52h124v90H52z" fill="${O}"/><path d="M76 52v90M106 52v90M136 52v90M166 52v90" stroke="${C}" stroke-width="5" opacity=".6"/><rect x="24" y="24" width="152" height="34" rx="17" fill="#b95718"/><circle cx="41" cy="41" r="17" fill="${C}"/><circle cx="41" cy="41" r="8" fill="${O}"/><path d="M52 150h124" stroke="${W}" stroke-width="11"/><path d="M62 145v10M80 145v10M98 145v10M116 145v10M134 145v10M152 145v10M168 145v10" stroke="${D}" stroke-width="2"/>`),
cojin:svg(`<ellipse cx="100" cy="152" rx="76" ry="7" fill="${D}" opacity=".25"/><path d="M28 24q72 18 144 0-16 62 0 124-72-16-144 0 16-62 0-124z" fill="${T}"/><path d="M100 33v107" stroke="${D}" stroke-width="5"/><path d="M42 40q58 12 116 0-11 46 0 93-58-11-116 0 11-46 0-93z" fill="none" stroke="${W}" stroke-width="3" stroke-dasharray="8 6"/>`),
borde:svg(`<path d="M20 24h124v126H20z" fill="${C}"/><path d="M128 24h16v126h-16z" fill="#f0dcae"/><path d="M144 26l-24 12 24 12-24 12 24 12-24 12 24 12-24 12 24 12-24 12 24 12" fill="none" stroke="${O}" stroke-width="5"/><path d="M110 24v126" stroke="${O}" stroke-width="4"/><path d="M154 40l22-6M154 84h24M154 128l22 6" stroke="${W}" stroke-width="4"/>`),
libro:svg(`<path d="M50 20h100v130H50z" fill="${T}"/><path d="M50 20h14v130H50z" fill="${D}"/><path d="M76 44h60M76 58h42" stroke="${W}" stroke-width="7"/><path d="M76 116l10-9 10 9 10-9 10 9 10-9 10 9" fill="none" stroke="#eaad3e" stroke-width="5"/>`),
sobre:svg(`<rect x="24" y="36" width="152" height="104" rx="8" fill="${W}"/><path d="M28 42l72 56 72-56" fill="none" stroke="${O}" stroke-width="6"/><path d="M28 136l50-44M172 136l-50-44" stroke="${T}" stroke-width="4" stroke-dasharray="9 6"/>`),
marca:svg(`<path d="M30 74l54-46h84q8 0 8 8v76q0 8-8 8H84z" fill="${T}"/><circle cx="66" cy="74" r="9" fill="${W}"/><path d="M57 74Q20 90 14 146" fill="none" stroke="${O}" stroke-width="5"/><path d="M96 56h60M96 74h60M96 92h38" stroke="${W}" stroke-width="7"/>`),
panta:svg(`<path d="M56 20h88l16 130h-44l-16-84-16 84H40z" fill="${T}"/><path d="M56 20h88l2 16H54z" fill="${D}"/><path d="M42 134h44M114 134h44" stroke="#eaad3e" stroke-width="5" stroke-dasharray="8 5"/><path d="M100 36v28" stroke="${W}" stroke-width="4"/>`)
};
// Destinos: para cambiar un enlace, se cambia su «url»
const I='https://www.instagram.com/reel/',Y='https://tally.so/r/';
const P={
ini:{a:'maq',k:'Curso online',n:'Curso de iniciación a la costura',d:'Para empezar de cero, con clases en vídeo paso a paso y guías en PDF. Lo haces a tu ritmo y sin límite de tiempo.',b:'Ver el curso',url:'https://somoszigzagclub.systeme.io/fbe1e155'},
bol:{a:'bolso',k:'En 2027',n:'Curso de bolsos y neceseres',d:'Lo estoy preparando. Si te apuntas a la lista, te aviso antes que a nadie y tendrás un descuento en el lanzamiento.',b:'Apuntarme a la lista',url:Y+'q5P7oO'},
eb:{a:'libro',k:'Ebook, 9 €',n:'La Guía Definitiva de la Costura',d:'Agujas, hilos, tensión, cuánta tela comprar, cómo rematar sin overlock y mucho más, con tablas para consultar junto a la máquina.',b:'Ver el ebook',url:'https://zigzagcostura.com/ecommerce/catalogue/asesoria-de-imagen'},
c1:{a:'cojin',k:'Enero, en Poblenou, 80 €',n:'Curso de iniciación en Barcelona',d:'Seis horas para empezar de cero y llevarte hecha una tote bag forrada y con bolsillo. Eliges grupo: lunes por la tarde, miércoles por la mañana o intensivo de dos viernes. Materiales y máquina incluidos.',b:'Elegir mi grupo',url:Y+'gb4BpD'},
c2:{a:'tij',k:'En Poblenou, Barcelona',n:'Clases de perfeccionamiento',d:'Para quien ya sabe coser y quiere mejorar la técnica y sacar adelante sus propios proyectos.',b:'Preguntar por WhatsApp',url:'https://wa.link/q4un53'},
c3:{a:'hilo',k:'En Poblenou, Barcelona',n:'Costura para niños',d:'Aprenden a enhebrar, a coser a máquina y a hacer patrones sencillos.',b:'Ver los talleres',url:'https://zigzagcostura.com/taller-costura-infantil-sant-marti'},
g1:{a:'maq',k:'PDF gratis',n:'Empieza a coser desde cero',d:'Siete claves para empezar sin liarte y tres proyectos pequeños para estrenar la máquina.',b:'Recibir la guía',url:Y+'o9yAyN'},
g2:{a:'hilo',k:'PDF gratis',n:'Qué tensión usar según la tela',d:'Una chuleta para tenerla pegada junto a la máquina.',b:'Recibir la chuleta',url:Y+'RW0z6p'},
g3:{a:'web',k:'PDF gratis',n:'12 webs con patrones gratis',d:'Mi lista de páginas para descargar patrones, en español y en inglés.',b:'Recibir la lista',url:Y+'8NKM05'},
g4:{a:'recto',k:'PDF gratis',n:'7 errores que te impiden aprender a coser',d:'Los fallos más habituales cuando se empieza desde cero.',b:'Recibir la guía',url:Y+'pbp5E1'},
g5:{a:'tij',k:'PDF gratis',n:'10 herramientas de costura',d:'Mi selección de herramientas para coser.',b:'Recibir la lista',url:Y+'bZWkbe'}
};
// Próximos grupos: día en que empieza (año-mes-día), título y detalle. Cuando empiezan, desaparecen solos
const F=[['2027-01-11','Lunes 11, 18 y 25 de enero','De 18:00 a 20:00'],['2027-01-13','Miércoles 13, 20 y 27 de enero','De 10:30 a 12:30'],['2027-01-22','Intensivo: viernes 22 y 29 de enero','De 17:00 a 20:00']];
const hoy=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Madrid'}),G2=F.filter(f=>f[0]>=hoy);
if(!G2.length)Object.assign(P.c1,{k:'En Poblenou, Barcelona',d:'Seis horas para empezar de cero y llevarte hecha una tote bag forrada y con bolsillo. Escríbeme y te digo cuándo empieza el próximo grupo.',b:'Preguntar por WhatsApp',url:'https://wa.link/q4un53'});
$('agenda').innerHTML=(G2.length?`<p><b>Curso de iniciación en Barcelona.</b> Seis horas, 80 € con materiales y máquina incluidos. Haces una tote bag forrada y con bolsillo. Son 10 plazas por grupo.</p><ul class="fechas">${G2.map(f=>`<li><b>${f[1]}</b>${f[2]}</li>`).join('')}</ul><a class="btn" href="${P.c1.url}">Elegir mi grupo</a>`:`<p><b>Curso de iniciación en Barcelona.</b> Estoy preparando las próximas fechas. Escríbeme y te aviso.</p><a class="btn" href="https://wa.link/q4un53">Preguntar por WhatsApp</a>`)
+`<ul class="fechas"><li><b>Curso online de iniciación</b>Empiezas cuando quieras y vas a tu ritmo. <a href="${P.ini.url}">Ver el curso</a></li><li><b>Curso de bolsos y neceseres</b>En 2027. Con la lista prioritaria tendrás descuento. <a href="${P.bol.url}">Apuntarme</a></li></ul>`;
$('da').innerHTML=A.panta;
$('sus').onclick=e=>{e.preventDefault();$('marco').innerHTML='<iframe title="Formulario de la newsletter" src="https://tally.so/embed/NqLpJl?alignLeft=1&hideTitle=1"></iframe>';e.target.hidden=true};
const circ=[['ini','Iniciación'],['c1','Clases'],['bol','Bolsos'],['eb','Ebook'],['g1','Gratis'],['#arreglos','Arreglos','panta'],['#newsletter','Newsletter','sobre'],['#marcas','Marcas','marca']];
// Reels: color, dibujo, título, destino, etiqueta, código del reel
const R=[['y','patron','Patrones con tus medidas','g3','PDF gratis','DQcU7rpjEQ_'],['t','tela','¿Cuánta tela compro?','eb','Ebook','DQrNBlTDD2S'],['s','web','Patrones gratis en español','g3','PDF gratis','DWo581aDJAj'],
['s','hilo','¿Qué tensión lleva cada tela?','g2','PDF gratis','DR5CTW4DKoI'],['y','cojin','Funda de cojín sin cremallera','ini','Curso online','DW4hoRCDEDu'],['t','borde','¿No tienes overlock?','eb','Ebook','DQCWOsUjFbI'],
['y','bolso','Que tu bolso no quede raro','bol','Lista de bolsos','DRIGdmtDFOW'],['s','maq','Tu primer bolso hecho por ti','c1','Clases','DQT6YuUDKHi'],['y','recto','Si te cuesta coser recto','ini','Curso online','DQXSlIxDPZL']];
const L={online:['ini','eb','bol'],bcn:['c1','c2','c3'],gratis:['g1','g2','g3','g4','g5']};
$('circ').innerHTML=circ.map(([p,n,a])=>`<button data-${a?'ir':'p'}="${p}"><span>${A[a||P[p].a]}</span>${n}</button>`).join('');
$('grid').innerHTML=R.map(([c,a,h,p,l,v])=>`<button class="cov ${c}" data-p="${p}" data-v="${v}" data-a="${a}"><h2>${h}</h2>${A[a]}<small>${l}</small></button>`).join('');
let act;
const tab=t=>{document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===t));
$('reels').hidden=t!=='reels';$('lista').hidden=t==='reels';
if(L[t])$('lista').innerHTML=L[t].map(p=>`<button class="item" data-p="${p}"><i>${A[P[p].a]}</i><span><em>${P[p].k}</em><b>${P[p].n}</b></span></button>`).join('');};
document.addEventListener('click',e=>{const b=e.target.closest('[data-tab],[data-p],[data-ir]');if(!b)return;
if(b.dataset.ir){document.querySelector(b.dataset.ir).scrollIntoView({behavior:'smooth'});return}
if(b.dataset.tab){tab(b.dataset.tab);if(b.classList.contains('btn'))$('tabs').scrollIntoView({behavior:'smooth'});return}
act=P[b.dataset.p];$('hp').innerHTML=A[b.dataset.a||act.a];$('hk').textContent=act.k;$('ht').textContent=act.n;$('hd').textContent=act.d;$('ir').textContent=act.b;$('ir').href=act.url;$('reel').hidden=!b.dataset.v;$('reel').href=I+b.dataset.v+'/';$('hoja').showModal();});
$('cerrar').onclick=()=>$('hoja').close();
$('hoja').onclick=e=>{if(e.target===$('hoja'))$('hoja').close()};
