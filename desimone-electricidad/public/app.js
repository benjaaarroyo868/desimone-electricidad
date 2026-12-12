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

/* Encabezado fijo Volvo */
header{background:#343633 url(/fotos/encabezado-volvo.webp) center/100% 100% no-repeat!important;aspect-ratio:4.8/1;min-height:0!important;height:auto!important;padding:0!important;box-sizing:border-box;position:relative;overflow:hidden}header>.logo,header>div:not(.logo){opacity:0;pointer-events:none}header #exit:not([hidden]){position:absolute;right:10px;top:10px;z-index:2} @media(max-width:600px){header{aspect-ratio:4.8/1;border-radius:12px!important}}
`;document.head.appendChild(style);})();
const normalizarBusqueda = valor => String(valor ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const $=id=>document.getElementById(id), esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));let folder=[];let equipmentEmpty=false;let equipmentMenu=false;const legacyEquipment=p=>['CALIBRADOR DE NEUMATICOS','PROTECTOR DE MOTORES'].includes(p.category)&&/^EQUIPOS(?:\s*\/|$)/i.test(p.section||'');const displayCatalog=()=>data.catalog.flatMap(p=>!legacyEquipment(p)?[p]:stock(p.id).qty!=null||stock(p.id).photo||data.cart.some(x=>x.id===p.id)?[{...p,category:p.category==='CALIBRADOR DE NEUMATICOS'?'Vigía Neumáticos':'Vigía Motor'}]:[]);const equipmentType=p=>p.category==='Vigía Neumáticos'?'neumaticos':p.category==='Vigía Motor'?'motor':null;const equipmentTotal=t=>displayCatalog().filter(p=>equipmentType(p)&&( !t||equipmentType(p)===t)).reduce((a,p)=>a+(stock(p.id).qty||0),0);let data,tab='Inventario',page=0,busy=false;const tabs=['Inventario','Carrito','Historial','Productos'];const api=async(p,b)=>{const r=await fetch('/api/'+p,b===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});const v=await r.json();if(!r.ok)throw Error(v.error);return v};const stock=id=>data.stock.find(x=>x.id===id)||{},prod=id=>data.catalog.find(x=>x.id===id),cart=id=>data.cart.some(x=>x.id===id),low=p=>stock(p.id).qty>0&&stock(p.id).qty<=2;const btn=(t,a,id='',cls='',disabled=false)=>`<button data-a="${a}" data-id="${esc(id)}" class="${cls}" ${disabled?'disabled':''}>${t}</button>`;const photo=p=>`<div class="photo">${(stock(p.id).photo||p.photo)?`<img src="${esc(stock(p.id).photo||p.photo)}" alt="${esc(p.name)}">`:'▧ Sin imagen'}</div>`;const categories=()=>[...new Set(displayCatalog().map(p=>p.category))];async function load(){data=await api('state');$('login').hidden=true;$('app').hidden=false;$('exit').hidden=true;if($('category').options.length===1)for(const c of categories())$('category').add(new Option(categoryLabel(c),c));await render()}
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
  const cards=[...groups].map(([name,count])=>`<button class="card compact-category" data-a="folder" data-id="${esc(name)}"><span class="category-icon">${categoryIcon(cat)}</span><span class="category-name">${esc(name)}<small style="display:block;color:inherit">${count} productos</small></span><span class="category-arrow">›</span></button>`).join('');
  return {html:`<div class="line info-panel breadcrumb-panel">${crumbs}</div>${cards?'<div class="grid compact-categories" style="margin-bottom:22px">'+cards+'</div>':''}`,list:matches.filter(p=>sectionParts(p).length===folder.length)};
}
async function render(){const toolsEl=document.getElementById("tools"), headingEl=document.getElementById("heading");if(toolsEl&&headingEl&&headingEl.parentNode&&!toolsEl.contains(headingEl)&&toolsEl.nextElementSibling!==headingEl){try{headingEl.before(toolsEl);toolsEl.style.marginBottom="24px";}catch(e){console.warn("No se pudo mover el buscador",e);}}const inv=tab==='Inventario',products=tab==='Productos';$('heading').textContent=({Inventario:'Inventario general',Carrito:'Repuestos para pedir',Historial:'Historial de movimientos',Productos:'Gestión de productos'})[tab];$('nav').innerHTML=tabs.map(t=>btn(t+(t==='Carrito'?` (${data.cart.length})`:''),'tab',t,t===tab?'active':'')).join('');$('tools').hidden=!(inv||products);$('tools').style.display=inv||products?'flex':'none';$('stats').innerHTML='';$('alert').innerHTML='';$('pages').innerHTML='';let html='';if(inv&&equipmentMenu){equipmentMenu=false;$('category').value='';$('filter').value='Todos';}if(products){$('tools').style.display='none';$('content').innerHTML=btn('+ Agregar producto','new','','primary full');return;}if(inv||products){const q=normalizarBusqueda($('search').value),cat=$('category').value,f=$('filter').value;let list=displayCatalog().filter(p=>(!cat||p.category===cat)&&normalizarBusqueda(`${p.name} ${p.code} ${p.section||''} ${p.description||''}`).includes(q)&&(equipmentEmpty?!(stock(p.id).qty>0):(f==='Todos'||f==='Con stock'&&stock(p.id).qty>0||f==='Stock bajo'&&low(p)||f==='Agotados'&&stock(p.id).qty===0||f==='Sin contar'&&stock(p.id).qty==null)));if(inv&&['Vigía Neumáticos','Vigía Motor'].includes(cat)){const group=displayCatalog().filter(p=>p.category===cat);html+=`<div class="card info-panel">${btn('‹ Volver a equipos','equipmentmenu')}<h2>${esc(categoryLabel(cat))}</h2><h3>${equipmentTotal(cat==='Vigía Motor'?'motor':'neumaticos')} unidades disponibles</h3><p>Con stock: ${group.filter(p=>stock(p.id).qty>0).length} · Agotados: ${group.filter(p=>stock(p.id).qty===0).length} · Sin contar: ${group.filter(p=>stock(p.id).qty==null).length}</p></div>`;}if(inv&&!q.trim()&&f==='Todos'&&!['Vigía Neumáticos','Vigía Motor'].includes(cat)){
if(!cat){$('content').innerHTML='<h3>Equipos Vigía</h3><div class="grid equipment-grid">'+['Vigía Neumáticos','Vigía Motor'].map(c=>`<div class="card eq-summary"><strong>${equipmentTotal(c==='Vigía Motor'?'motor':'neumaticos')}</strong><h3>${esc(categoryLabel(c))}</h3><small>Unidades disponibles</small>${btn('Ver equipos con stock →','equipmentstock',c,'primary full')}${btn('Ver equipos sin stock →','equipmentempty',c,'full')}</div>`).join('')+'</div><div class="catalog-heading"><small>CATÁLOGO</small><h3>Categorías de repuestos</h3></div><div class="grid compact-categories">'+categories().filter(c=>!['Vigía Neumáticos','Vigía Motor'].includes(c)).map(c=>`<button class="card compact-category" data-a="categoryopen" data-id="${esc(c)}"><span class="category-icon" aria-hidden="true">${categoryIcon(c)}</span><span class="category-name">${esc(categoryLabel(c))}</span><span class="category-arrow" aria-hidden="true">›</span></button>`).join('')+'</div>';return;}
const menu=sectionMenu(list,cat);html+=menu.html;list=menu.list;if(!list.length){$('content').innerHTML=html;return;}}
page=Math.min(page,Math.max(0,Math.ceil(list.length/24)-1));if(products)html+=btn('+ Agregar producto','new','','primary full');html+='<div class="grid compact-products">'+list.slice(page*24,page*24+24).map(p=>{const n=stock(p.id).qty;return `<article class="card"><div class="producthead"><div class="photobox">${photo(p)}${btn((stock(p.id).photo||p.photo)?'Cambiar imagen':'Agregar imagen','photo',p.id)}</div><div><small>${esc(categoryLabel(p.category))}</small><h3>${esc(p.name)}</h3>${String(p.name||'').trim().toLowerCase()!==String(p.code||'').trim().toLowerCase()?`<small class="product-code">Código: ${esc(p.code||'Sin código en PDF')}</small>`:''}${p.section?`<small class="product-model">${esc(p.section)}</small>`:''}${p.description?`<p class="compat-direct">${esc(p.description)}</p>`:''}<p class="${n===0?'bad':low(p)?'low':'good'}">${n==null?'Sin contar':n===0?'AGOTADO':low(p)?'HAY QUE PEDIR':'Disponible'}</p></div></div>${inv?`<div class="stocktotal">Stock total disponible<strong>${n??'—'}</strong>Unidades</div><div class="line">Cantidad ${btn('−','dec')}<input class="amount" type="number" min="0" value="1">${btn('+','inc')}</div><div class="stock-actions">${n==null?btn('Registrar conteo inicial','set',p.id,'green full'):btn('+ Agregar stock','plus',p.id,'green')+' '+btn('− Quitar stock','minus',p.id,'red',n===0)}</div>${btn(cart(p.id)?'✓ Agregado al carrito':'Agregar al carrito','cart',p.id,'primary full',cart(p.id))}`:''}</article>`}).join('')+'</div>';$('pages').innerHTML=btn('Anterior','prev','','',page===0)+` Página ${page+1} · ${list.length} resultados `+btn('Siguiente','next','','',(page+1)*24>=list.length)}else if(tab==='Carrito'){html=data.cart.map(x=>{const p=prod(x.id);return p?`<div class="card producthead"><div class="photobox">${photo(p)}</div><div style="flex:1"><strong>${esc(p.name)}</strong><p>${esc(p.code)} · Stock: ${stock(p.id).qty??'Sin contar'}</p></div>${btn('Quitar','remove',p.id,'red')}</div>`:''}).join('')||'<div class="card info-panel">El carrito está vacío</div>';html+=`<div class="card info-panel">${btn('Copiar referencias','copy','','full')}<a href="https://web.colvennet.com/pedidos" target="_blank" rel="noopener"><button class="primary full">Ir a ColvenNet ↗</button></a><p>Las cantidades se deciden en ColvenNet.</p></div>`}else{html=historyView(await api('history'))}$('content').innerHTML=html}
function withdrawal(id,n){modal(`<h2>Retirar ${n} ${n===1?'unidad':'unidades'}</h2><form id="withdraw"><label>¿Quién retira?</label><select id="who" required><option value="">Seleccionar</option>${['Benjamín','Cristian','Norberto'].map(x=>`<option>${x}</option>`)}</select><label>Motivo</label><select id="reason" required><option value="">Seleccionar</option><option>Venta consumidor final</option><option>Cuenta corriente</option><option>Camión del taller</option></select><div id="dest"></div><button class="red full">Confirmar retiro</button></form>`);const dest=()=>{let r=$('reason').value;$('dest').innerHTML=!r||r==='Camión del taller'?'':r==='Cuenta corriente'?`<label>Titular</label><select id="client" required><option value="">Seleccionar</option>${data.accounts.map(a=>`<option value="${esc(a.name)}">${esc(a.name)} · ${esc(a.type)}</option>`).join('')}</select><button type="button" id="newaccount" class="full">Agregar cliente a cuenta corriente</button><div id="truckfields"></div>`:`<label>Nombre del cliente</label><input id="client" required placeholder="Nombre del cliente">`;const fields=()=>{if(!$('truckfields'))return;const personal=r==='Cuenta corriente'&&data.accounts.find(a=>a.name===$('client').value)?.type==='Particular';$('truckfields').innerHTML=personal?'':`<label>Identificación</label><select id="trucktype"><option>Número de camión</option><option>Patente</option></select><input id="truck" required placeholder="027 o patente">`};if($('client'))$('client').onchange=fields;fields();if($('newaccount'))$('newaccount').onclick=()=>{const name=prompt('Nombre del titular');if(!name)return;const type=confirm('¿Es una empresa? Aceptar = empresa, Cancelar = particular / chofer')?'Empresa':'Particular';run(async()=>{await api('account',{name,type});data=await api('state');dest();$('client').value=name.trim();fields()})()}};$('reason').onchange=dest;$('withdraw').onsubmit=run(async()=>{await api('delta',{id,delta:-n,responsible:$('who').value,reason:$('reason').value,client:$('client')?.value,truck:$('truck')?.value,truck_type:$('trucktype')?.value});$('modal').close();tab='Historial';await load()})}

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
let historyTab='clientes';let historyCopies=[];
function historyView(rows){
 historyCopies=[];const group=(rs,key)=>rs.reduce((m,r)=>{const k=key(r);m.set(k,[...(m.get(k)||[]),r]);return m},new Map());
 const date=r=>{const d=new Date(String(r.at).replace(' ','T')+( /(?:Z|[+-]\d\d:\d\d)$/.test(r.at)?'':'Z'));return isNaN(d)?String(r.at):d.toLocaleString('es-AR',{timeZone:'America/Argentina/Buenos_Aires',dateStyle:'short',timeStyle:'short'})};
 const total=rs=>rs.reduce((n,r)=>n+Math.abs(Number(r.delta)),0);
 const item=r=>`<div class="hist-item"><div><b>${esc(prod(r.product)?.name||r.product)}</b><small>${esc(prod(r.product)?.code||'')}</small><small>${esc(r.responsible||'')} · ${esc(r.reason||'')} · ${esc(date(r))}</small></div><strong class="${r.delta>0?'hist-in':'hist-out'}">${r.delta>0?'+':''}${esc(r.delta)}</strong></div>`;
 const detail=rs=>{const i=historyCopies.push(rs.map(r=>`${prod(r.product)?.code||''} ${prod(r.product)?.name||r.product} | ${r.delta} | ${r.responsible||''} | ${r.client||''} | ${r.truck||''} | ${date(r)}`).join('\n'))-1;return rs.map(item).join('')+btn('Copiar detalle','histcopy',i,'primary full')};
 let out='<div class="hist-wrap"><h2>Historial de movimientos</h2><div class="hist-tabs">'+[['clientes','Por cliente'],['recientes','Recientes'],['entradas','Entradas']].map(([k,v])=>btn(v,'histtab',k,historyTab===k?'primary':'')).join('')+'</div>';
 if(historyTab==='clientes'){for(const [name,rs] of group(rows.filter(r=>r.delta<0),r=>r.reason==='Camión del taller'?'Taller':r.client||'Sin cliente (anterior)')){out+=`<details class="hist-client"><summary><div><b>${esc(name)}</b><small>${esc(rs[0].reason||'Salida')}</small></div><strong>${total(rs)} <small>Unidades</small></strong></summary>`;for(const [truck,rr] of group(rs,r=>r.truck?`${r.truck_type==='Patente'?'Patente':'Camión'} ${r.truck}`:'Materiales retirados'))out+=`<details class="hist-truck"><summary><b>${esc(truck)}</b><span>${total(rr)} unidades</span></summary>${detail(rr)}</details>`;out+='</details>'}}
 else{const rs=historyTab==='entradas'?rows.filter(r=>r.delta>0):rows;if(historyTab==='entradas')out+=`<div class="hist-client">Unidades ingresadas (historial disponible)<h2>${total(rs)}</h2></div>`;for(const r of rs)out+=`<div class="hist-client">${item(r)}<small>${esc(r.client|| (r.delta>0?'Entrada de stock':r.reason||''))} ${esc(r.truck||'')}</small></div>`}
 return out+(rows.length?'':'<div class="hist-client">Sin movimientos</div>')+'</div>';
}
(()=>{const st=document.createElement('style');st.textContent=`.hist-wrap{display:grid;gap:12px}.hist-tabs{display:flex;gap:8px;flex-wrap:wrap}.hist-client{background:#fff!important;color:#343633!important;border-radius:18px;padding:16px;box-shadow:0 3px 12px #0001}.hist-client summary,.hist-truck summary{display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer}.hist-client summary:after,.hist-truck summary:after{content:'⌄'}.hist-client[open]>summary:after,.hist-truck[open]>summary:after{content:'⌃'}.hist-client summary strong{color:#358fc4;font-size:24px}.hist-wrap small{display:block;font-size:12px;font-weight:400;opacity:.85}.hist-truck{background:#62645f!important;color:white!important;padding:14px;border-radius:14px;margin-top:12px}.hist-item{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid #aaa5}.hist-item strong{font-size:22px}.hist-in{color:#287e5c!important}.hist-out{color:#b84242!important}.hist-truck .hist-out{color:#ffb4ae!important}.hist-truck .hist-item small{color:white!important}.hist-truck button{margin-top:12px}`;document.head.append(st)})();
for(const id of ['search','category','filter'])if($(id))$(id).oninput=()=>{equipmentEmpty=false;equipmentMenu=false;page=0;if(id==='category')folder=[];render()};document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id;const input=b.closest('article')?.querySelector('.amount');if(a==='inc'||a==='dec'){input.value=Math.max(0,Number(input.value)+(a==='inc'?1:-1));return}run(async()=>{if(a==='histtab'){historyTab=id;await render();return;}if(a==='histcopy'){await navigator.clipboard.writeText(historyCopies[Number(id)]||'');return;}if(a==='equipmentmenu'){equipmentEmpty=false;equipmentMenu=!equipmentMenu;$('category').value='';$('filter').value='Todos';$('search').value='';page=0;folder=[];await render();return;}if(['equipmentopen','equipmentstock','equipmentempty'].includes(a)){equipmentEmpty=a==='equipmentempty';equipmentMenu=false;$('category').value=id;$('filter').value=a==='equipmentstock'?'Con stock':'Todos';$('search').value='';folder=[];page=0;await render();return;}if(a==='categoryopen'||a==='categoryhome'){equipmentEmpty=false;$('filter').value='Todos'; $('category').value=a==='categoryopen'?id:'';folder=[];page=0;await render();return;}if(a==='folder'||a==='folderback'){folder=a==='folder'?[...folder,id]:folder.slice(0,Number(id));page=0;await render();return;}if(a==='tab'){equipmentEmpty=false;equipmentMenu=false;folder=[];tab=id;page=0;$('category').value='';$('search').value='';$('filter').value='Todos';await render();return}if(a==='filter'){equipmentMenu=false;$('category').value='';$('filter').value=id;page=0;await render();return}if(a==='prev'||a==='next'){page+=a==='prev'?-1:1;await render();return}if(a==='copy'){await navigator.clipboard.writeText(data.cart.map(x=>`${prod(x.id)?.code||'SIN CÓDIGO'} | ${prod(x.id)?.name}`).join('\n'));return}if(a==='photo'){imageEditor(id);return}if(a==='new'){modal(`<h2>Agregar producto</h2><form id="newform"><label>Nombre original</label><input id="name" required><label>Código</label><input id="code" required><label>Categoría</label><select id="cat">${categories().map(c=>`<option value="${esc(c)}">${esc(categoryLabel(c))}</option>`).join('')}</select><label>Stock inicial (opcional)</label><input id="initial" type="number" min="0"><button class="green full">Guardar producto</button></form>`);$('newform').onsubmit=run(async()=>{const p=await api('product',{name:$('name').value,code:$('code').value,category:$('cat').value});if($('initial').value!=='')await api('stock',{id:p.id,qty:Number($('initial').value)});$('modal').close();await load();imageEditor(p.id)});return}if(a==='cart'||a==='remove')await api('cart',{id,qty:a==='cart'?1:0});else{const n=Number(input.value);if(!Number.isSafeInteger(n)||n<0||(a!=='set'&&n===0))throw Error('Cantidad inválida');if(a==='minus'){if(n>stock(id).qty)throw Error('Stock insuficiente');withdrawal(id,n);return}await api(a==='set'?'stock':'delta',a==='set'?{id,qty:n}:{id,delta:n})}await load()})()});load().catch(e=>{console.error(e);if($('login'))$('login').hidden=true;if($('app'))$('app').hidden=false;const el=$('msg')||$('content');if(el){el.hidden=false;el.textContent='Error al cargar inventario: '+e.message;}else alert(e.message);});setInterval(()=>{if(data&&!busy&&!$('modal').open&&!document.hidden&&tab!=='Historial'&&!document.activeElement?.matches('input,select'))load().catch(()=>{})},30000);
function categoryIcon(c){const k=categoryLabel(c).toLowerCase();const paths=k.includes('neumático')?'<path d="M4 17a9 9 0 1 1 16 0M12 13l4-5"/><circle cx="12" cy="13" r="1"/>':k.includes('motor')?'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>':k.includes('fichas')?'<path d="M8 3v6m8-6v6M6 9h12v3a6 6 0 0 1-12 0zM12 18v4"/>':k.includes('calef')?'<path d="M12 2c3 6-3 7 1 10 2-1 3-3 3-5 7 8 3 15-4 15S2 14 8 9c-1 5 2 6 3 4"/>':k.includes('climat')?'<path d="M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3"/>':k.includes('gestya')?'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>':k.includes('boutique')?'<rect x="4" y="7" width="16" height="14" rx="3"/><path d="M8 7V5a4 4 0 0 1 8 0v2"/>':k.includes('reparaciones')?'<path d="M20 7a9 9 0 0 0-15 0L2 10m0-6v6h6m-4 7a9 9 0 0 0 15 0l3-3m0 6v-6h-6"/>':k.includes('accesorios')?'<path d="M14 6a5 5 0 0 0-6 6L3 17a3 3 0 0 0 4 4l6-6a5 5 0 0 0 6-6l-4 3-3-3z"/>':'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>';return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>';}

(()=>{const st=document.createElement('style');st.textContent=`
html body .grid.compact-categories{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
html body .compact-categories button.compact-category{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:12px!important;min-height:54px!important;padding:12px 16px!important;margin:0!important;border-radius:19px!important;background:#62645f!important;color:white!important;text-align:left!important;border:1px solid transparent!important;box-shadow:none!important}
html body .compact-category::before,html body .compact-category::after{display:none!important;content:none!important}
html body .compact-category .category-icon{color:#a9def6!important;display:flex;flex-shrink:0}html body .compact-category .category-name{flex:1;font-size:15px;font-weight:500;color:inherit!important}html body .compact-category .category-arrow{font-size:23px;color:inherit!important;margin-left:auto}
html body .compact-categories button.compact-category:hover,html body .compact-categories button.compact-category:focus-visible{background:#fff!important;color:#343633!important;transform:translateY(-2px);border-color:#a9def6!important}html body .compact-category:hover .category-icon{color:#358fc4!important}
.catalog-heading{margin:24px 0 12px}.catalog-heading small{font-size:11px;letter-spacing:1px;color:#454743}.catalog-heading h3{margin:4px 0;font-size:21px}
@media(max-width:480px){html body .grid.compact-categories{grid-template-columns:1fr!important}}
`;document.head.append(st)})();

(()=>{const st=document.createElement('style');st.textContent=`
#stats:empty,#alert:empty{display:none!important}
html body .compact-products{grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))!important;gap:12px!important}
html body .compact-products article.card{padding:14px!important;margin:0!important;min-width:0}
html body .compact-products .producthead{display:flex!important;flex-direction:column!important;gap:8px!important}
html body .compact-products .photobox{width:100%!important;max-width:none!important}
html body .compact-products .photobox img{width:100%!important;height:140px!important;object-fit:contain!important;background:#f5f5f2;border-radius:12px}
html body .compact-products .stocktotal{padding:8px!important;margin:8px 0!important;display:flex!important;align-items:center;justify-content:space-between;gap:6px;font-size:12px!important}
html body .compact-products .stocktotal strong{font-size:26px!important;color:white!important;margin:0!important}
html body .compact-products h3{font-size:15px!important;margin:5px 0!important}
`;document.head.append(st)})();

(()=>{const st=document.createElement('style');st.textContent='.eq-summary{display:grid;gap:12px;padding:20px;background:#62645f!important;color:white!important}.eq-summary>strong{font-size:40px;text-align:right;color:white}.eq-summary button{white-space:normal;color:white;background:#454743;border:1px solid #fff8}.eq-summary button.primary{background:#2583ba;color:white}';document.head.append(st)})();

(()=>{const st=document.createElement('style');st.textContent=`
html body .grid.compact-products{grid-template-columns:repeat(3,minmax(0,1fr))!important;align-items:stretch!important;gap:14px!important}
html body .compact-products article.card{display:flex!important;flex-direction:column!important;gap:10px!important;padding:14px!important;overflow-wrap:anywhere;min-width:0!important}
html body .compact-products .producthead{flex:1!important;min-width:0!important;margin:0!important}
html body .compact-products .producthead>div{min-width:0!important}
html body .compact-products .photobox img{height:125px!important}
html body .compact-products .photobox button{width:100%!important;margin:4px 0!important;font-size:12px!important}
html body .compact-products .compat{font-size:13px;line-height:1.45;margin:8px 0;}
html body .compact-products .compat summary{cursor:pointer;font-weight:600;color:inherit}
html body .compact-products .compat p{margin:8px 0;font-size:13px}
html body .compact-products .stocktotal{margin:0!important;min-height:58px!important;box-sizing:border-box;gap:8px!important}
html body .compact-products .line{display:grid!important;grid-template-columns:minmax(0,1fr) 40px minmax(42px,65px) 40px!important;align-items:center!important;gap:6px!important;margin:0!important;font-size:13px!important}
html body .compact-products .line input,html body .compact-products .line button{width:100%!important;min-width:0!important;margin:0!important;padding:8px 3px!important;box-sizing:border-box;height:44px!important}
html body .compact-products .stock-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
html body .compact-products .stock-actions button,html body .compact-products article>button{width:100%!important;min-width:0!important;white-space:normal!important;margin:0!important;min-height:44px!important;padding:8px 5px!important;font-size:13px!important;line-height:1.25!important}
html body .compact-products .stock-actions button:only-child{grid-column:1/-1}
@media(min-width:1450px){html body .grid.compact-products{grid-template-columns:repeat(4,minmax(0,1fr))!important}}
@media(max-width:1000px){html body .grid.compact-products{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(max-width:580px){html body .grid.compact-products{grid-template-columns:1fr!important}html body .compact-products .photobox img{height:150px!important}}
`;document.head.append(st)})();

(()=>{const st=document.createElement('style');st.textContent=`
html body .grid.compact-products{grid-template-columns:minmax(0,1fr)!important;gap:12px!important}
html body .compact-products article.card{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(220px,280px);grid-template-rows:auto auto auto auto;gap:8px 20px!important;align-items:center!important}
html body .compact-products .producthead{grid-column:1;grid-row:1/5;display:grid!important;grid-template-columns:120px minmax(0,1fr);align-items:start!important;gap:14px!important;align-self:start!important}
html body .compact-products .photobox{width:100%!important;min-width:0!important}
html body .compact-products .photobox img{height:110px!important;width:100%!important;object-fit:contain!important}
html body .compact-products .stocktotal,html body .compact-products .line,html body .compact-products .stock-actions,html body .compact-products article>button{grid-column:2!important;width:100%!important;box-sizing:border-box}
html body .compact-products .stocktotal{grid-row:1}html body .compact-products .line{grid-row:2}html body .compact-products .stock-actions{grid-row:3}html body .compact-products article>button{grid-row:4}
@media(max-width:760px){html body .compact-products article.card{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto!important;gap:10px!important}html body .compact-products .producthead{grid-column:1!important;grid-row:auto!important;grid-template-columns:90px minmax(0,1fr)!important}html body .compact-products .stocktotal,html body .compact-products .line,html body .compact-products .stock-actions,html body .compact-products article>button{grid-column:1!important;grid-row:auto!important}html body .compact-products .photobox img{height:85px!important}}
`;document.head.append(st)})();

(()=>{const st=document.createElement('style');st.textContent=`
html body .compact-products article.card .compat{background:#f5f5f2!important;color:#343633!important;margin:3px 0 6px!important;padding:9px 12px!important;border-radius:10px!important;line-height:1.4!important}
html body .compact-products article.card .compat summary,html body .compact-products article.card:hover .compat summary{color:#246c98!important;font-weight:600!important}
html body .compact-products article.card .compat p,html body .compact-products article.card:hover .compat p{color:#343633!important;margin:6px 0 0!important;opacity:1!important}
html body .compact-products .product-model,html body .compact-products .product-code{display:block!important;margin:0 0 2px!important;line-height:1.3!important}
html body .compact-products .producthead h3{margin:3px 0!important}
`;document.head.append(st)})();

;document.head.insertAdjacentHTML("beforeend",`<style>html body .compact-products article.card .compat-direct{color:#fff!important;background:transparent!important;margin:4px 0 8px!important;padding:0!important;font-size:14px!important;line-height:1.45!important;overflow-wrap:anywhere}html body .compact-products article.card:hover .compat-direct{color:#343633!important}</style>`);
