// Diseño visual Desimone Electricidad
(()=>{const style=document.createElement('style');style.textContent=`
:root{--fondo:#e8e6de;--oscuro:#353936;--azul:#358fc4;--verde:#38816b;--texto:#353936}header{border:0;border-radius:24px;margin:16px auto 0;max-width:1392px;padding:24px;flex-wrap:wrap}header .logo{background:#f4d42b;color:#222}main{padding:20px}nav{background:white;border-radius:20px;padding:8px;gap:6px}nav button.active{background:#e4eff6;color:#246c98;box-shadow:none}nav button{min-height:52px}#stats{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}#stats button{border:0;border-radius:20px;padding:20px}#stats button strong{font-size:36px}#stats button:nth-child(1) strong{color:#38816b}#stats button:nth-child(2) strong{color:#a77b32}#stats button:nth-child(3) strong{color:#b95858}#stats button[data-a=equipmentmenu]{grid-column:1/-1;background:#358fc4;color:white;min-height:120px}#stats button[data-a=equipmentmenu] strong{color:white;font-size:42px}#stats button[data-a=equipmentmenu]::after{content:'Consultar equipos completos →';display:block;border-top:1px solid #ffffff66;margin-top:12px;padding-top:12px;font-size:13px}button[data-a=equipmentopen]{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:170px;border:0;border-radius:24px;background:white}button[data-a=equipmentopen] strong{font-size:40px!important;color:#353936!important}button[data-a=equipmentopen]::before{content:'◈';display:grid;place-items:center;background:#eaf2f7;color:#358fc4;width:52px;height:52px;border-radius:14px;font-size:30px}.card{border:0;border-radius:24px;box-shadow:0 4px 16px #3539360b}.stocktotal{background:#f0f4f5;border:0;border-radius:16px}.primary{background:#e4eff6;color:#246c98;border:0}.tools input,.custom-trigger{border-radius:14px;min-height:48px}.grid{gap:16px}.grid.equipment-grid{grid-template-columns:repeat(2,minmax(0,1fr))}button[data-a=categoryopen]{border-radius:20px} @media(max-width:600px){header{margin:8px;padding:16px}main{padding:12px}#stats button{padding:12px;font-size:12px}#stats button strong{font-size:28px}.grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))}nav button{font-size:12px;padding:6px}}

/* Paleta visón oscuro */
:root{--fondo:#a3a29c;--oscuro:#343633;--texto:#f5f5f2;--azul:#358fc4}body{background:#a3a29c;color:#f5f5f2}header{background:#343633;color:#fff}header .logo{background:#f5f5f2;color:#358fc4}nav{background:#62645f}nav button{color:#f5f5f2;background:transparent}nav button.active{background:#358fc4;color:white}#stats button,.card,button[data-a=categoryopen],button[data-a=equipmentopen]{background:#62645f;color:#fff;border:1px solid #ffffff12;box-shadow:0 5px 18px #00000016}#stats button:nth-child(1) strong{color:#86c6ae}#stats button:nth-child(2) strong{color:#e4c17d}#stats button:nth-child(3) strong{color:#e49a97}button[data-a=equipmentopen]{align-items:flex-start;text-align:left;padding:24px;gap:12px}button[data-a=equipmentopen] strong{color:#fff!important}button[data-a=equipmentopen]::before{background:#365b6d;color:#8dcee9}button[data-a=equipmentopen] small,.card small,#stats button small{color:#d5d7d2}button[data-a=equipmentopen] small{border-top:1px solid #656762;padding-top:12px;width:100%;color:#b5dff0} .stocktotal{background:#343633;color:#fff}.photo{background:#f5f5f2;color:#62645f}.tools input,.custom-trigger,input,select,textarea{background:#f4f4f1;color:#343633}dialog{background:#62645f;color:#fff}dialog input,dialog select{color:#343633} .card .good{color:#86c6ae}.card .low{color:#e4c17d}.card .bad{color:#e49a97}button[data-a=categoryopen],button[data-a=equipmentopen],#stats button{transition:transform .18s ease,box-shadow .18s ease}@media(hover:hover){button[data-a=categoryopen]:hover,button[data-a=equipmentopen]:hover,#stats button:hover{transform:translateY(-2px);box-shadow:0 6px 22px #358fc444}}@media(prefers-reduced-motion:reduce){*{transition:none!important}}

/* Fondo visón intermedio y selección blanca */
:root{--texto:#292b28}body{color:#292b28}header,nav{color:#fff}#stats button,.card,button[data-a=categoryopen],button[data-a=equipmentopen],nav button{transition:background .25s ease,color .25s ease,transform .25s ease,box-shadow .25s ease}
@media(hover:hover){#stats button:hover,button[data-a=categoryopen]:hover,button[data-a=equipmentopen]:hover,nav button:hover{background:#fff!important;color:#343633!important;transform:translateY(-3px);box-shadow:0 8px 18px #0002}#stats button:hover strong,button[data-a=equipmentopen]:hover strong,button[data-a=equipmentopen]:hover small,button[data-a=categoryopen]:hover strong,nav button:hover{color:#358fc4!important}button[data-a=equipmentopen]:hover::before{background:#e8f1f5;color:#358fc4}button[data-a=categoryopen]:hover small,#stats button:hover small{color:#343633!important}}
#stats button:focus-visible,button[data-a=categoryopen]:focus-visible,button[data-a=equipmentopen]:focus-visible,nav button:focus-visible{outline:3px solid #358fc4;outline-offset:2px;background:white!important;color:#343633!important}#stats button:focus-visible strong,button[data-a=equipmentopen]:focus-visible strong,button[data-a=equipmentopen]:focus-visible small{color:#358fc4!important}

/* Selección blanca en toda la interfaz */
button:not(:disabled),.card,.custom-trigger{transition:background .25s ease,color .25s ease,transform .25s ease,box-shadow .25s ease}
@media(hover:hover){
.card:hover,button:not(:disabled):hover,.custom-trigger:hover{background:#fff!important;color:#343633!important;box-shadow:0 8px 18px #0002;}
button:not(:disabled):hover,.custom-trigger:hover{transform:translateY(-2px)}
.card:hover :is(h2,h3,p,small,label,span),button:not(:disabled):hover :is(h2,h3,p,small,label,span){color:#343633!important}
.card:hover :is(strong,b),button:not(:disabled):hover :is(strong,b){color:#358fc4!important}
.card:hover .stocktotal{background:#edf2f5;color:#343633}
.card:hover .good{color:#28765b!important}.card:hover .low{color:#936719!important}.card:hover .bad{color:#b44444!important}
.card:hover button:not(:hover):not(:disabled){background:#e8eff3;color:#246c98}
.card:hover button:disabled{opacity:.5}
}
button:not(:disabled):focus-visible,.custom-trigger:focus-visible{background:#fff!important;color:#343633!important;outline:2px solid #358fc4;outline-offset:2px}
button:not(:disabled):focus-visible :is(h3,small,span){color:#343633!important}
button:not(:disabled):focus-visible strong{color:#358fc4!important}
@media(prefers-reduced-motion:reduce){button,.card,.custom-trigger{transition:none!important;transform:none!important}}

/* Todas las carpetas y subcarpetas, incluso niveles futuros */
button.card[data-a="folder"]{transition:background .25s ease,color .25s ease,transform .25s ease,box-shadow .25s ease;cursor:pointer}
html body button.card[data-a="folder"]:hover,html body button.card[data-a="folder"]:focus-visible{background:#fff!important;background-image:none!important;color:#343633!important;border-color:#fff!important;box-shadow:0 8px 18px #0002!important;transform:translateY(-2px)}
html body button.card[data-a="folder"]:hover *,html body button.card[data-a="folder"]:focus-visible *{color:#343633!important}
html body button.card[data-a="folder"]:hover h3,html body button.card[data-a="folder"]:focus-visible h3{color:#358fc4!important}
@media(prefers-reduced-motion:reduce){html body button.card[data-a="folder"]{transition:none!important;transform:none!important}}

/* Paneles blancos con botones azules */
html body .info-panel,html body .info-panel:hover{background:#fff!important;background-image:none!important;color:#343633!important;border:1px solid #ffffff!important;transform:none!important;box-shadow:0 5px 18px #0002!important}
html body .info-panel :is(h2,h3,p,small,strong,b,span,label),html body .info-panel:hover :is(h2,h3,p,small,strong,b,span,label){color:#343633!important}
html body .info-panel button{background:#358fc4!important;color:#fff!important;border:1px solid #358fc4!important}
html body .info-panel button:hover,html body .info-panel button:focus-visible{background:#185d88!important;color:#fff!important}
html body .info-panel button *,html body .info-panel:hover button *{color:#fff!important}
html body .breadcrumb-panel{padding:12px;border-radius:16px;margin-bottom:16px}
html body nav button.active,html body nav button.active:hover{background:#358fc4!important;color:#fff!important}
html body #stats button.is-selected,html body #stats button.is-selected:hover{background:#287bae!important;color:#fff!important}
html body #stats button.is-selected strong{color:#fff!important}

/* Botones de navegación: azul permanente, incluso al pasar el mouse */
html body .info-panel button,html body .info-panel button:hover,html body .info-panel button:focus-visible,html body button[data-a="equipmentmenu"],html body button[data-a="equipmentmenu"]:hover,html body button[data-a="folderback"],html body button[data-a="folderback"]:hover,html body button[data-a="categoryhome"],html body button[data-a="categoryhome"]:hover{background:#358fc4!important;background-image:none!important;color:#fff!important;border-color:#358fc4!important;}
html body .info-panel button *,html body .info-panel button:hover *{color:#fff!important}
html body .info-panel,html body .info-panel:hover{background:#fff!important;color:#343633!important;transform:none!important}

/* Contraste permanente del contador de existencias */
html body article.card .stocktotal,html body article.card:hover .stocktotal{background:#343633!important;color:#fff!important;}
html body article.card .stocktotal strong,html body article.card:hover .stocktotal strong{color:#fff!important;font-size:40px!important;font-weight:800!important;opacity:1!important;}
`;document.head.appendChild(style);})();
const normalizarBusqueda = valor => String(valor ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const $=id=>document.getElementById(id), esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));let folder=[];let equipmentMenu=false;let pneumaticSystem='';let pneumaticMenu=false;const systemOf=p=>/^(247|248)/.test(String(p.code||''))||normalizarBusqueda(p.description).includes('sistema interno')?'interno':'externo';const systemLabel=s=>s==='interno'?'Sistema Interno':'Sistema Externo';const legacyEquipment=p=>['CALIBRADOR DE NEUMATICOS','PROTECTOR DE MOTORES'].includes(p.category)&&/^EQUIPOS(?:\s*\/|$)/i.test(p.section||'');const displayCatalog=()=>data.catalog.flatMap(p=>!legacyEquipment(p)?[p]:stock(p.id).qty!=null||stock(p.id).photo||data.cart.some(x=>x.id===p.id)?[{...p,category:p.category==='CALIBRADOR DE NEUMATICOS'?'Vigía Neumáticos':'Vigía Motor'}]:[]);const equipmentType=p=>p.category==='Vigía Neumáticos'?'neumaticos':p.category==='Vigía Motor'?'motor':null;const equipmentTotal=t=>displayCatalog().filter(p=>equipmentType(p)&&( !t||equipmentType(p)===t)).reduce((a,p)=>a+(stock(p.id).qty||0),0);let data,tab='Inventario',page=0,busy=false;const tabs=['Inventario','Carrito','Historial','Productos'];const api=async(p,b)=>{const r=await fetch('/api/'+p,b===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});const v=await r.json();if(!r.ok)throw Error(v.error);return v};const stock=id=>data.stock.find(x=>x.id===id)||{},prod=id=>data.catalog.find(x=>x.id===id),cart=id=>data.cart.some(x=>x.id===id),low=p=>stock(p.id).qty>0&&stock(p.id).qty<=2;const btn=(t,a,id='',cls='',disabled=false)=>`<button data-a="${a}" data-id="${esc(id)}" class="${cls}" ${disabled?'disabled':''}>${t}</button>`;const photo=p=>`<div class="photo">${(stock(p.id).photo||p.photo)?`<img src="${esc(stock(p.id).photo||p.photo)}" alt="${esc(p.name)}">`:'▧ Sin imagen'}</div>`;const categories=()=>[...new Set(displayCatalog().map(p=>p.category))];async function load(){data=await api('state');$('login').hidden=true;$('app').hidden=false;$('exit').hidden=true;if($('category').options.length===1)for(const c of categories())$('category').add(new Option(categoryLabel(c),c));await render()}
if(!Array.from($('filter').options).some(o=>o.value==='Sin stock'))$('filter').add(new Option('Sin stock','Sin stock'));
function modal(html){$('modal').innerHTML=html+'<button class="full" id="cancel">Cancelar</button>';$('modal').showModal();$('cancel').onclick=()=>$('modal').close()}
function run(fn){return async e=>{e?.preventDefault();if(busy)return;busy=true;try{await fn();$('msg').textContent='';}catch(e){$('msg').textContent=e.message;alert(e.message)}finally{busy=false}}}
// Navegación por los títulos originales del catálogo Colven.
const categoryLabel=c=>({"CALIBRADOR DE NEUMATICOS":"Repuestos neumáticos","PROTECTOR DE MOTORES":"Repuestos motor","CLIMATIZACION":"Climatización","REPARACIONES Y CANJES":"Reparaciones y canjes","Vigía Neumáticos":"Equipos Vigía Neumáticos","Vigía Motor":"Equipos Vigía Motor"})[c]||String(c??"").toLocaleLowerCase("es").replace(/^./u,x=>x.toLocaleUpperCase("es"));
function sectionParts(p){
  return (p.section||'').replaceAll('ACOPLADO / SEMIRREMOLQUE','ACOPLADO ⁄ SEMIRREMOLQUE').replaceAll('SEMIREMOLQUE / TRAILER','SEMIREMOLQUE ⁄ TRAILER').split(' / ').filter(Boolean).map(x=>x.replaceAll('⁄','/')).filter((x,i)=>!(i===0&&x==='REPUESTOS'&&['CALIBRADOR DE NEUMATICOS','PROTECTOR DE MOTORES'].includes(p.category)));
}
function sectionMenu(list,cat){
  const matches=list.filter(p=>folder.every((x,i)=>sectionParts(p)[i]===x));
  const groups=new Map();
  for(const p of matches){const k=sectionParts(p)[folder.length];if(k)groups.set(k,(groups.get(k)||0)+1);}
  const crumbs=[btn('‹ Categorías','categoryhome'),btn(esc(categoryLabel(cat)),'folderback','0'),...folder.map((x,i)=>btn(esc(x),'folderback',String(i+1)))].join(' ');
  const cards=[...groups].map(([name,count])=>`<button class="card" style="text-align:left;min-height:105px;margin:0" data-a="folder" data-id="${esc(name)}"><small>SUBCATEGORÍA</small><h3>${esc(name)} →</h3><small>${count} productos</small></button>`).join('');
  return {html:`<div class="line info-panel breadcrumb-panel">${crumbs}</div>${cards?'<div class="grid" style="margin-bottom:22px">'+cards+'</div>':''}`,list:matches.filter(p=>sectionParts(p).length===folder.length)};
}
function equipmentCards(systems=false){const keys=systems?['externo','interno']:['Vigía Neumáticos','Vigía Motor'];return '<div class="grid equipment-grid">'+keys.map(c=>{const group=displayCatalog().filter(p=>systems?p.category==='Vigía Neumáticos'&&systemOf(p)===c:p.category===c),available=group.reduce((n,p)=>n+Math.max(0,stock(p.id).qty||0),0),label=systems?systemLabel(c):categoryLabel(c),split=!systems&&c==='Vigía Neumáticos';return `<div class="equipment-shell"><button class="card equipment-main" data-a="${systems?'systemopen':'equipmentopen'}" data-id="${esc(c)}"><span class="eq-icon">${c==='Vigía Motor'||c==='interno'?'⚙':'◉'}</span><span>${esc(label)}</span><div class="eq-counts"><div><strong>${available}</strong><small>Unidades con stock</small></div></div><span class="eq-link">${split?'Ver sistemas':'Ver equipos con stock'} →</span></button><button class="eq-missing" data-a="${systems?'systemmissing':'equipmentmissing'}" data-id="${esc(c)}">Ver equipos sin stock →</button></div>`}).join('')+'</div>'}
async function render(){const toolsEl=document.getElementById("tools"), headingEl=document.getElementById("heading");if(toolsEl&&headingEl&&headingEl.parentNode&&!toolsEl.contains(headingEl)&&toolsEl.nextElementSibling!==headingEl){try{headingEl.before(toolsEl);toolsEl.style.marginBottom="24px";}catch(e){console.warn("No se pudo mover el buscador",e);}}const inv=tab==='Inventario',products=tab==='Productos';$('heading').style.display=tab==='Historial'?'none':'';$('heading').textContent=({Inventario:'Inventario general',Carrito:'Repuestos para pedir',Historial:'Historial de movimientos',Productos:'Gestión de productos'})[tab];$('nav').innerHTML=tabs.map(t=>btn(t+(t==='Carrito'?` (${data.cart.length})`:''),'tab',t,t===tab?'active':'')).join('');$('tools').hidden=!(inv||products);$('tools').style.display=inv||products?'flex':'none';$('stats').innerHTML=inv?[['Stock',displayCatalog().filter(p=>stock(p.id).qty>0).length,'Con stock'],['Stock bajo',displayCatalog().filter(low).length,'Stock bajo'],['Agotados',displayCatalog().filter(p=>stock(p.id).qty===0).length,'Agotados']].map(([n,v,f])=>btn(`${n}<strong>${v}</strong>`,'filter',f,$('filter').value===f?'is-selected':'')).join(''):'';$('alert').innerHTML=inv&&displayCatalog().some(low)?'<div class="alert">⚠ Productos necesitan reposición · Stock mínimo: 2 unidades</div>':'';$('pages').innerHTML='';let html='';if(inv&&pneumaticMenu){$('content').innerHTML='<div class="card info-panel">'+btn('‹ Volver a equipos','equipmentmenu')+'<h2>Equipos Vigía Neumáticos</h2></div>'+equipmentCards(true);return;}if(inv&&equipmentMenu){$('content').innerHTML='<h3>Equipos Vigía</h3>'+equipmentCards();return;}if(inv||products){const q=normalizarBusqueda($('search').value),cat=$('category').value,f=$('filter').value;let list=displayCatalog().filter(p=>(!cat||p.category===cat)&&(!pneumaticSystem||p.category==='Vigía Neumáticos'&&systemOf(p)===pneumaticSystem)&&normalizarBusqueda(`${p.name} ${p.code} ${p.section||''} ${p.description||''}`).includes(q)&&(f==='Todos'||f==='Con stock'&&stock(p.id).qty>0||f==='Stock bajo'&&low(p)||f==='Agotados'&&stock(p.id).qty===0||f==='Sin contar'&&stock(p.id).qty==null||f==='Sin stock'&&!(stock(p.id).qty>0)));if(inv&&['Vigía Neumáticos','Vigía Motor'].includes(cat)){const group=displayCatalog().filter(p=>p.category===cat&&(!pneumaticSystem||systemOf(p)===pneumaticSystem));html+=`<div class="card info-panel">${pneumaticSystem?btn('‹ Volver a sistemas','pneumaticback'):btn('‹ Volver a equipos','equipmentmenu')}<h2>${esc(categoryLabel(cat))}${pneumaticSystem?' · '+systemLabel(pneumaticSystem):''}</h2><p>${esc(f==='Con stock'?'Equipos con stock':f==='Sin stock'?'Equipos sin stock (agotados y sin contar)':f)}</p><h3>${group.reduce((n,p)=>n+(stock(p.id).qty||0),0)} unidades disponibles</h3><p>Con stock: ${group.filter(p=>stock(p.id).qty>0).length} · Agotados: ${group.filter(p=>stock(p.id).qty===0).length} · Sin contar: ${group.filter(p=>stock(p.id).qty==null).length}</p></div>`;}if(inv&&!q.trim()&&f==='Todos'&&!['Vigía Neumáticos','Vigía Motor'].includes(cat)){
if(!cat){$('content').innerHTML='<h3>Equipos Vigía</h3>'+equipmentCards()+'<h3>Categorías de repuestos</h3><div class="grid">'+categories().filter(c=>!['Vigía Neumáticos','Vigía Motor'].includes(c)).map(c=>`<button class="card" style="text-align:left;min-height:105px;margin:0" data-a="categoryopen" data-id="${esc(c)}"><small>CATEGORÍA</small><h3>${esc(categoryLabel(c))} →</h3><small>${displayCatalog().filter(p=>p.category===c).length} productos</small></button>`).join('')+'</div>';return;}
const menu=sectionMenu(list,cat);html+=menu.html;list=menu.list;if(!list.length){$('content').innerHTML=html;return;}}
page=Math.min(page,Math.max(0,Math.ceil(list.length/24)-1));if(products)html+=btn('+ Agregar producto','new','','primary full');if(!list.length)html+='<div class="card info-panel">No hay equipos o productos para este filtro.</div>';html+='<div class="grid">'+list.slice(page*24,page*24+24).map(p=>{const n=stock(p.id).qty;return `<article class="card"><div class="producthead"><div class="photobox">${photo(p)}${btn((stock(p.id).photo||p.photo)?'Cambiar imagen':'Agregar imagen','photo',p.id)}</div><div><small>${esc(categoryLabel(p.category))}</small><h3>${esc(p.name)}</h3><small>Código: ${esc(p.code||'Sin código en PDF')}<br>${esc(p.section||'')}</small>${p.description?`<p>${esc(p.description)}</p>`:''}<p class="${n===0?'bad':low(p)?'low':'good'}">${n==null?'Sin contar':n===0?'AGOTADO':low(p)?'HAY QUE PEDIR':'Disponible'}</p></div></div>${inv?`<div class="stocktotal">Stock total disponible<strong>${n??'—'}</strong>Unidades</div><div class="line">Cantidad ${btn('−','dec')}<input class="amount" type="number" min="0" value="1">${btn('+','inc')}</div>${n==null?btn('Registrar conteo inicial','set',p.id,'green full'):btn('+ Agregar stock','plus',p.id,'green')+' '+btn('− Quitar stock','minus',p.id,'red',n===0)}${btn(cart(p.id)?'✓ Agregado al carrito':'Agregar al carrito','cart',p.id,'primary full',cart(p.id))}`:''}</article>`}).join('')+'</div>';$('pages').innerHTML=btn('Anterior','prev','','',page===0)+` Página ${page+1} · ${list.length} resultados `+btn('Siguiente','next','','',(page+1)*24>=list.length)}else if(tab==='Carrito'){html=data.cart.map(x=>{const p=prod(x.id);return p?`<div class="card producthead"><div class="photobox">${photo(p)}</div><div style="flex:1"><strong>${esc(p.name)}</strong><p>${esc(p.code)} · Stock: ${stock(p.id).qty??'Sin contar'}</p></div>${btn('Quitar','remove',p.id,'red')}</div>`:''}).join('')||'<div class="card info-panel">El carrito está vacío</div>';html+=`<div class="card info-panel">${btn('Copiar referencias','copy','','full')}<a href="https://web.colvennet.com/pedidos" target="_blank" rel="noopener"><button class="primary full">Ir a ColvenNet ↗</button></a><p>Las cantidades se deciden en ColvenNet.</p></div>`}else{html=historyView(await api('history'))}$('content').innerHTML=html}
function withdrawal(id,n){modal(`<h2>Retirar ${n} ${n===1?'unidad':'unidades'}</h2><form id="withdraw"><label>¿Quién retira?</label><select id="who" required><option value="">Seleccionar</option>${['Benjamín','Cristian','Norberto'].map(x=>`<option>${x}</option>`)}</select><label>Motivo</label><select id="reason" required><option value="">Seleccionar</option><option>Venta consumidor final</option><option>Cuenta corriente</option><option>Camión del taller</option><option>Corrección de conteo</option></select><div id="dest"></div><button id="withdrawconfirm" class="red full">Confirmar retiro</button></form>`);const dest=()=>{let r=$('reason').value;const correction=r==='Corrección de conteo';$('withdrawconfirm').textContent=correction?'Confirmar corrección':'Confirmar retiro';$('dest').innerHTML=correction?'<p>Se descontarán las unidades sin registrar un retiro en el historial.</p>':!r||r==='Camión del taller'?'':r==='Cuenta corriente'?`<label>Titular</label><select id="client" required><option value="">Seleccionar</option>${data.accounts.map(a=>`<option value="${esc(a.name)}">${esc(a.name)} · ${esc(a.type)}</option>`).join('')}</select><button type="button" id="newaccount" class="full">Agregar cliente a cuenta corriente</button><div id="truckfields"></div>`:`<label>Nombre del cliente</label><input id="client" required placeholder="Nombre del cliente">`;const fields=()=>{if(!$('truckfields'))return;const personal=r==='Cuenta corriente'&&data.accounts.find(a=>a.name===$('client').value)?.type==='Particular';$('truckfields').innerHTML=personal?'':`<label>Identificación</label><select id="trucktype"><option>Número de camión</option><option>Patente</option></select><input id="truck" required placeholder="027 o patente">`};if($('client'))$('client').onchange=fields;fields();if($('newaccount'))$('newaccount').onclick=()=>{const name=prompt('Nombre del titular');if(!name)return;const type=confirm('¿Es una empresa? Aceptar = empresa, Cancelar = particular / chofer')?'Empresa':'Particular';run(async()=>{await api('account',{name,type});data=await api('state');dest();$('client').value=name.trim();fields()})()}};$('reason').onchange=dest;$('withdraw').onsubmit=run(async()=>{if($('reason').value==='Corrección de conteo'){await api('correction',{id,delta:-n});$('modal').close();await load();return;}await api('delta',{id,delta:-n,responsible:$('who').value,reason:$('reason').value,client:$('client')?.value,truck:$('truck')?.value,truck_type:$('trucktype')?.value});$('modal').close();tab='Historial';await load()})}

let backgroundModule;

async function quitarFondo(blob) {
    if (!backgroundModule) {
        backgroundModule = import(
            'https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm'
        ).catch(error => {
            backgroundModule = null;
            throw error;
        });
    }

    const { removeBackground } = await backgroundModule;

    return await removeBackground(blob, {
        model: 'isnet_quint8',
        output: {
            format: 'image/png'
        }
    });
}

async function prepararImagen(blob, formato = 'image/webp') {
    const url = URL.createObjectURL(blob);

    try {
        const img = new Image();
        img.src = url;
        await img.decode();

        const canvas = document.createElement('canvas');

        let size = 600;

        while (size >= 100) {
            const scale = Math.min(
                1,
                size / Math.max(img.width, img.height)
            );

            canvas.width = Math.max(
                1, Math.round(img.width * scale)
            );

            canvas.height = Math.max(
                1, Math.round(img.height * scale)
            );

            const ctx = canvas.getContext('2d');

            ctx.clearRect(
                0, 0, canvas.width, canvas.height
            );

            ctx.drawImage(
                img, 0, 0, canvas.width, canvas.height
            );

            const result = canvas.toDataURL(
                formato, 0.85
            );

            if (result.length <= 490000) {
                return result;
            }

            size = Math.floor(size * 0.8);
        }

        throw new Error('La imagen es demasiado grande');

    } finally {
        URL.revokeObjectURL(url);
    }
}

function imageEditor(id) {

    modal(`
        <h2>Fotografía del producto</h2>

        <p>${esc(prod(id).name)}</p>

        <label>Cámara trasera</label>
        <input type="file"
               id="rear"
               accept="image/*"
               capture="environment">

        <label>Cámara frontal</label>
        <input type="file"
               id="front"
               accept="image/*"
               capture="user">

        <label>Elegir desde la galería</label>
        <input type="file"
               id="file"
               accept="image/*">

        <p id="photoStatus"
           style="text-align:center;
                  color:#358fc4;
                  font-weight:700">
            Seleccioná una fotografía
        </p>

        <img id="preview"
             style="width:100%;
                    max-height:240px;
                    object-fit:contain;
                    border-radius:14px;">

        <button id="savephoto"
                class="green full"
                disabled>
            Guardar imagen
        </button>
    `);

    let value = null;
    let processing = false;

    const preview = $('preview');
    const status = $('photoStatus');
    const save = $('savephoto');
    const inputs = [
        $('rear'),
        $('front'),
        $('file')
    ];

    const read = async e => {

        const file = e.target.files[0];

        if (!file || processing) return;

        processing = true;
        value = null;
        save.disabled = true;

        inputs.forEach(input => {
            input.disabled = true;
        });

        try {

            status.textContent =
                'Preparando fotografía...';

            const original = await prepararImagen(file);

            preview.src = original;

            status.textContent =
                'Eliminando fondo automáticamente...';

            try {

                const blob = await fetch(original)
                    .then(response => response.blob());

                const resultado = await quitarFondo(blob);

                value = await prepararImagen(resultado);

                preview.src = value;

                status.textContent =
                    '✓ Fondo eliminado correctamente';

                status.style.color = '#36765b';

            } catch (error) {

                console.error(error);

                value = original;

                status.textContent =
                    'No se pudo quitar el fondo. Se conserva la imagen original.';

                status.style.color = '#a66b18';
            }

            save.disabled = false;

        } catch (error) {

            status.textContent =
                'Error al procesar la fotografía';

            status.style.color = '#b93838';

            console.error(error);

        } finally {

            processing = false;

            inputs.forEach(input => {
                input.disabled = false;
            });
        }
    };

    inputs.forEach(input => {
        input.onchange = read;
    });

    save.onclick = run(async () => {

        if (!value || processing) return;

        await api('photo', {
            id,
            photo: value
        });

        $('modal').close();

        await load();
    });
}
let historyTab='taller';let historyCopies=[];
function historyView(rows){
 historyCopies=[];const group=(rs,key)=>rs.reduce((m,r)=>{const k=key(r);m.set(k,[...(m.get(k)||[]),r]);return m},new Map());
 const date=r=>{const d=new Date(String(r.at).replace(' ','T')+( /(?:Z|[+-]\d\d:\d\d)$/.test(r.at)?'':'Z'));return isNaN(d)?String(r.at):d.toLocaleString('es-AR',{timeZone:'America/Argentina/Buenos_Aires',dateStyle:'short',timeStyle:'short'})};
 const total=rs=>rs.reduce((n,r)=>n+Math.abs(Number(r.delta)),0);
 const item=r=>`<div class="hist-item"><div><b>${esc(prod(r.product)?.name||r.product)}</b><small>${esc(prod(r.product)?.code||'')}</small><div class="hist-meta">${r.responsible?`<div><b>Retiró:</b> ${esc(r.responsible)}</div>`:''}<div><b>Motivo:</b> ${esc(r.reason||(r.delta>0?'Entrada de stock':'Salida'))}</div><div><b>Fecha:</b> ${esc(date(r).split(',')[0])}</div><div><b>Hora:</b> ${esc(date(r).split(',').slice(1).join(',').trim()||'Sin dato')}</div></div></div><strong class="${r.delta>0?'hist-in':'hist-out'}">${r.delta>0?'+':''}${esc(r.delta)}</strong></div>`;
 const detail=rs=>{const message=rs.map(r=>{const p=prod(r.product),d=new Date(String(r.at).replace(' ','T')+(/(?:Z|[+-]\d\d:\d\d)$/.test(r.at)?'':'Z')),tz='America/Argentina/Buenos_Aires',n=Math.abs(Number(r.delta));return [`*Producto:* ${p?.name||r.product}`,`*Código:* ${p?.code||'Sin código'}`,`*Cantidad ${r.delta<0?'retirada':'ingresada'}:* ${n} ${n===1?'unidad':'unidades'}`,r.responsible?`*Retiró:* ${r.responsible}`:'',`*Motivo:* ${r.reason||(r.delta>0?'Entrada de stock':'Salida')}`,r.client?`*Cliente:* ${r.client}`:'',r.truck?`*${r.truck_type||'Camión'}:* ${r.truck}`:'',`*Fecha:* ${isNaN(d)?r.at:d.toLocaleDateString('es-AR',{timeZone:tz,day:'2-digit',month:'2-digit',year:'numeric'})}`,`*Hora:* ${isNaN(d)?'Sin dato':d.toLocaleTimeString('es-AR',{timeZone:tz,hour:'2-digit',minute:'2-digit',hour12:false})+' hs'}`].filter(Boolean).join('\n')}).join('\n\n────────────\n\n');const i=historyCopies.push('*DESIMONE ELECTRICIDAD – VIGÍA*\n\n'+message)-1;return rs.map(item).join('')+btn('Copiar detalle','histcopy',i,'primary full')};
 const sections=[['taller','Taller'],['final','Consumidor final'],['cuenta','Cuenta corriente'],['entradas','Entradas'],['anteriores','Anteriores']];
 const kind=r=>r.delta>0?'entradas':({'Camión del taller':'taller','Venta consumidor final':'final','Cuenta corriente':'cuenta'}[r.reason]||'anteriores');
 const tz='America/Argentina/Buenos_Aires';
 const parsed=r=>new Date(String(r.at).replace(' ','T')+(/(?:Z|[+-]\d\d:\d\d)$/.test(r.at)?'':'Z'));
 const day=r=>{const d=parsed(r);if(isNaN(d))return 'Sin fecha';const parts=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d);return ['year','month','day'].map(k=>parts.find(p=>p.type===k).value).join('-')};
 const label=k=>k==='Sin fecha'?k:new Date(k+'T12:00:00Z').toLocaleDateString('es-AR',{timeZone:tz,weekday:'long',day:'2-digit',month:'2-digit',year:'numeric'});
 let out='<div class="hist-wrap"><div class="hist-banner"><h2>↶ Historial de movimientos</h2><p>Registro diario de entradas y salidas</p></div><div class="hist-tabs">'+sections.filter(([k])=>k!=='anteriores'||rows.some(r=>kind(r)===k)).map(([k,v])=>btn(v,'histtab',k,historyTab===k?'primary hist-active':'')).join('')+'</div>';
 const selected=rows.filter(r=>kind(r)===historyTab);
 const days=[...group(selected,day)].sort(([a],[b])=>a==='Sin fecha'?1:b==='Sin fecha'?-1:b.localeCompare(a));
 for(const [k,rs] of days){out+=`<details class="hist-client hist-day"><summary><div><b>${esc(label(k))}</b><small>${rs.length} movimientos</small></div><strong>${total(rs)}<small>Unidades</small></strong></summary>`;
 if(historyTab==='entradas'||historyTab==='taller'||historyTab==='anteriores'){out+=`<div class="hist-truck hist-direct">${detail(rs)}</div>`;}
 else for(const [name,rr] of group(rs,r=>r.client||'Sin cliente')){out+=`<div class="hist-truck"><h3>${esc(name)}</h3>`;const direct=rr.filter(r=>!r.truck);if(direct.length)out+=detail(direct);for(const [truck,tt] of group(rr.filter(r=>r.truck),r=>`${r.truck_type==='Patente'?'Patente':'Camión'} ${r.truck}`))out+=`<details class="hist-truck hist-vehicle"><summary><b>${esc(truck)}</b><span>${total(tt)} unidades</span></summary>${detail(tt)}</details>`;out+='</div>';}
 out+='</details>';}
 return out+(selected.length?'':'<div class="hist-client">Sin movimientos en esta sección</div>')+'</div>';

}
(()=>{const st=document.createElement('style');st.textContent=`.hist-banner{background:#287eae!important;color:#fff!important;border-radius:20px;padding:24px;margin:0 0 8px;box-shadow:0 5px 18px #0002}.hist-banner h2{color:#fff!important;margin:0 0 6px;font-size:26px}.hist-banner p{color:#fff!important;margin:0;font-size:14px}.hist-client>summary>strong small{text-align:center!important;color:#62645f!important}.hist-wrap{display:grid;gap:12px}.hist-tabs{display:flex;gap:8px;flex-wrap:wrap}.hist-client{background:#fff!important;color:#343633!important;border-radius:18px;padding:16px;box-shadow:0 3px 12px #0001}.hist-client summary,.hist-truck summary{display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer}.hist-client summary:after,.hist-truck summary:after{content:'⌄'}.hist-client[open]>summary:after,.hist-truck[open]>summary:after{content:'⌃'}.hist-client summary strong{color:#358fc4;font-size:24px}.hist-wrap small{display:block;font-size:12px;font-weight:400;opacity:.85}.hist-truck{background:#62645f!important;color:white!important;padding:14px;border-radius:14px;margin-top:12px}.hist-item{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid #aaa5}.hist-item strong{font-size:22px}.hist-in{color:#287e5c!important}.hist-out{color:#b84242!important}.hist-truck .hist-out{color:#ffb4ae!important}.hist-truck .hist-item small{color:white!important}.hist-truck button{margin-top:12px}.hist-client>summary{display:grid!important;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:8px}.hist-client>summary>strong{text-align:center;justify-self:center;line-height:1.2}.hist-client>summary:after{justify-self:end}.hist-client>summary>div{min-width:0;overflow-wrap:anywhere}.hist-client>summary::-webkit-details-marker{display:none}`;document.head.append(st)})();
for(const id of ['search','category','filter'])$(id).oninput=()=>{equipmentMenu=false;pneumaticMenu=false;page=0;if(id==='category'){folder=[];pneumaticSystem='';}render()};document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id;const input=b.closest('article')?.querySelector('.amount');if(a==='inc'||a==='dec'){input.value=Math.max(0,Number(input.value)+(a==='inc'?1:-1));return}run(async()=>{if(a==='histtab'){historyTab=id;await render();return;}if(a==='histcopy'){await navigator.clipboard.writeText(historyCopies[Number(id)]||'');b.textContent='✓ Detalle copiado';b.classList.add('detail-copied');clearTimeout(b.copyTimer);b.copyTimer=setTimeout(()=>{b.textContent='Copiar detalle';b.classList.remove('detail-copied')},3000);return;}if(a==='equipmentmenu'){pneumaticMenu=false;pneumaticSystem='';equipmentMenu=!equipmentMenu;$('category').value='';$('filter').value='Todos';$('search').value='';page=0;folder=[];await render();return;}if(a==='pneumaticback'){pneumaticSystem='';pneumaticMenu=true;equipmentMenu=false;page=0;await render();return;}if(a==='systemopen'||a==='systemmissing'){pneumaticMenu=false;equipmentMenu=false;pneumaticSystem=id;$('category').value='Vigía Neumáticos';$('filter').value=a==='systemopen'?'Con stock':'Sin stock';$('search').value='';page=0;await render();return;}if(a==='equipmentopen'||a==='equipmentmissing'){pneumaticSystem='';if(id==='Vigía Neumáticos'){pneumaticMenu=true;equipmentMenu=false;$('category').value=id;$('filter').value=a==='equipmentopen'?'Con stock':'Sin stock';$('search').value='';page=0;await render();return;}pneumaticMenu=false;equipmentMenu=false;$('category').value=id;$('filter').value=a==='equipmentopen'?'Con stock':'Sin stock';$('search').value='';folder=[];page=0;await render();return;}if(a==='categoryopen'||a==='categoryhome'){ pneumaticMenu=false;pneumaticSystem='';$('category').value=a==='categoryopen'?id:'';folder=[];page=0;await render();return;}if(a==='folder'||a==='folderback'){folder=a==='folder'?[...folder,id]:folder.slice(0,Number(id));page=0;await render();return;}if(a==='tab'){equipmentMenu=false;pneumaticMenu=false;pneumaticSystem='';folder=[];tab=id;page=0;$('category').value='';$('search').value='';$('filter').value='Todos';await render();return}if(a==='filter'){equipmentMenu=false;pneumaticMenu=false;pneumaticSystem='';$('category').value='';$('filter').value=id;page=0;await render();return}if(a==='prev'||a==='next'){page+=a==='prev'?-1:1;await render();return}if(a==='copy'){await navigator.clipboard.writeText(data.cart.map(x=>`${prod(x.id)?.code||'SIN CÓDIGO'} | ${prod(x.id)?.name}`).join('\n'));return}if(a==='photo'){imageEditor(id);return}if(a==='new'){modal(`<h2>Agregar producto</h2><form id="newform"><label>Nombre original</label><input id="name" required><label>Código</label><input id="code" required><label>Categoría</label><select id="cat">${categories().map(c=>`<option value="${esc(c)}">${esc(categoryLabel(c))}</option>`).join('')}</select><label>Stock inicial (opcional)</label><input id="initial" type="number" min="0"><button class="green full">Guardar producto</button></form>`);$('newform').onsubmit=run(async()=>{const p=await api('product',{name:$('name').value,code:$('code').value,category:$('cat').value});if($('initial').value!=='')await api('stock',{id:p.id,qty:Number($('initial').value)});$('modal').close();await load();imageEditor(p.id)});return}if(a==='cart'||a==='remove')await api('cart',{id,qty:a==='cart'?1:0});else{const n=Number(input.value);if(!Number.isSafeInteger(n)||n<0||(a!=='set'&&n===0))throw Error('Cantidad inválida');if(a==='minus'){if(n>stock(id).qty)throw Error('Stock insuficiente');withdrawal(id,n);return}await api(a==='set'?'stock':'delta',a==='set'?{id,qty:n}:{id,delta:n})}await load()})()});load().catch(e=>{$('login').hidden=true;$('msg').textContent=e.message});setInterval(()=>{if(data&&!busy&&!$('modal').open&&!document.hidden&&tab!=='Historial'&&!document.activeElement?.matches('input,select'))load().catch(()=>{})},30000);
;(()=>{const style=document.createElement("style");style.textContent=`.hist-meta{display:grid;gap:6px;margin-top:10px;font-size:13px;line-height:1.5}.hist-meta b{font-weight:700}.hist-meta>div{display:block}.hist-truck .hist-meta{color:#fff}.hist-client>.hist-item .hist-meta{color:#343633}`;document.head.appendChild(style)})();

;(()=>{const st=document.createElement('style');st.textContent=`.equipment-shell{background:#62645f;border-radius:24px;padding:12px;display:flex;flex-direction:column;gap:10px;min-width:0}.equipment-shell .equipment-main{width:100%;flex:1;margin:0;min-width:0;padding:16px!important;gap:12px!important;box-shadow:none!important}.equipment-shell .equipment-main:before{display:none!important}.eq-icon{display:grid;place-items:center;background:#365b6d;color:#a9def6!important;border-radius:14px;width:48px;height:48px;font-size:28px}.eq-counts{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;text-align:center}.eq-counts>div{min-width:0;background:#343633;border-radius:12px;padding:8px 2px}.equipment-shell .eq-counts strong{font-size:clamp(20px,4vw,34px)!important;color:white!important}.equipment-shell .eq-counts small{border:0;padding:0;color:white!important;font-size:11px}.equipment-shell .eq-link,.equipment-shell .eq-missing{display:block;width:100%;box-sizing:border-box;text-align:center;padding:12px 6px;border-radius:12px;background:#358fc4;color:white;font-size:13px;font-weight:700}.equipment-shell .eq-missing{background:transparent;border:1px solid #ddd}.equipment-shell .equipment-main:hover .eq-counts strong,.equipment-shell .equipment-main:hover .eq-counts small{color:white!important}.equipment-shell .equipment-main:hover .eq-link{color:white!important}@media(max-width:480px){.equipment-shell{padding:6px}.equipment-shell .equipment-main{padding:8px!important}.equipment-shell .eq-link,.equipment-shell .eq-missing{font-size:11px}}`;document.head.append(st)})();

;(()=>{const st=document.createElement("style");st.textContent=`.equipment-shell .eq-counts{grid-template-columns:minmax(0,1fr)}.equipment-shell .eq-counts>div{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:16px 8px}.equipment-shell .eq-counts strong{display:block;line-height:1.1}.equipment-shell .eq-counts small{display:block;width:auto;line-height:1.4;color:#a7e4ca!important}.equipment-shell .equipment-main>span:not(.eq-icon):not(.eq-link){min-height:2.8em;display:flex;align-items:center}.equipment-shell .equipment-main:hover .eq-counts small{color:#a7e4ca!important}`;document.head.append(st)})();

;(()=>{const st=document.createElement('style');st.textContent=`#modal select{appearance:auto!important;-webkit-appearance:menulist!important;position:static!important;opacity:1!important;pointer-events:auto!important;width:100%!important;height:auto!important;min-height:48px!important;padding:12px!important;color:#343633!important;background:#f4f4f1!important;font-size:16px!important}#modal select option{color:#343633;background:#fff}#modal .custom-select>.custom-trigger,#modal .custom-select>.custom-options{display:none!important}#modal .custom-select{display:block!important;width:100%!important}`;document.head.appendChild(st);})();

;(()=>{const st=document.createElement("style");st.textContent=`.hist-tabs button.hist-active,.hist-tabs button.hist-active:hover{background:#358fc4!important;color:white!important}.hist-day>summary b{text-transform:capitalize}.hist-day>summary{min-height:48px}.hist-vehicle{border:1px solid #ffffff55}.hist-day .hist-truck h3{margin:0 0 8px;color:#b5dff0}`;document.head.append(st)})();

// Filtros nativos compatibles con iOS y Android.
(()=>{
 const style=document.createElement('style');style.textContent=`#tools .custom-select{position:relative;min-width:0;flex:1 1 180px}#tools .custom-select>.custom-trigger,#tools .custom-select>.custom-options{display:none!important}#tools select{position:static!important;opacity:1!important;pointer-events:auto!important;width:100%!important;height:auto!important;min-height:48px!important;padding:12px 16px!important;appearance:auto!important;-webkit-appearance:menulist!important;font-size:16px!important;color:#343633!important;background:#f4f4f1!important;border-radius:14px!important}#tools select option{color:#343633;background:white}@media(max-width:600px){#tools .custom-select{flex-basis:100%}}`;document.head.append(style);
 for(const id of ['category','filter']){const el=$(id);el.removeAttribute('aria-hidden');el.removeAttribute('tabindex');el.onchange=el.oninput;}
})();

;(()=>{const st=document.createElement('style');st.textContent='html body button.detail-copied,html body button.detail-copied:hover{background:#38816b!important;color:white!important;border-color:#38816b!important}';document.head.append(st)})();
