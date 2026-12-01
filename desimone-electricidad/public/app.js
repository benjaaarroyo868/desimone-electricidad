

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
for(const id of ['search','category','filter'])$(id).oninput=()=>{equipmentMenu=false;page=0;if(id==='category')folder=[];render()};document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id;const input=b.closest('article')?.querySelector('.amount');if(a==='inc'||a==='dec'){input.value=Math.max(0,Number(input.value)+(a==='inc'?1:-1));return}run(async()=>{if(a==='equipmentmenu'){equipmentMenu=!equipmentMenu;$('category').value='';$('filter').value='Todos';$('search').value='';page=0;folder=[];await render();return;}if(a==='equipmentopen'){equipmentMenu=false;$('category').value=id;$('filter').value='Todos';$('search').value='';folder=[];page=0;await render();return;}if(a==='categoryopen'||a==='categoryhome'){ $('category').value=a==='categoryopen'?id:'';folder=[];page=0;await render();return;}if(a==='folder'||a==='folderback'){folder=a==='folder'?[...folder,id]:folder.slice(0,Number(id));page=0;await render();return;}if(a==='tab'){equipmentMenu=false;folder=[];tab=id;page=0;$('category').value='';$('search').value='';$('filter').value='Todos';await render();return}if(a==='filter'){equipmentMenu=false;$('category').value='';$('filter').value=id;page=0;await render();return}if(a==='prev'||a==='next'){page+=a==='prev'?-1:1;await render();return}if(a==='copy'){await navigator.clipboard.writeText(data.cart.map(x=>`${prod(x.id)?.code||'SIN CÓDIGO'} | ${prod(x.id)?.name}`).join('\n'));return}if(a==='photo'){imageEditor(id);return}if(a==='new'){modal(`<h2>Agregar producto</h2><form id="newform"><label>Nombre original</label><input id="name" required><label>Código</label><input id="code" required><label>Categoría</label><select id="cat">${categories().map(c=>`<option>${esc(c)}</option>`).join('')}</select><label>Stock inicial (opcional)</label><input id="initial" type="number" min="0"><button class="green full">Guardar producto</button></form>`);$('newform').onsubmit=run(async()=>{const p=await api('product',{name:$('name').value,code:$('code').value,category:$('cat').value});if($('initial').value!=='')await api('stock',{id:p.id,qty:Number($('initial').value)});$('modal').close();await load();imageEditor(p.id)});return}if(a==='cart'||a==='remove')await api('cart',{id,qty:a==='cart'?1:0});else{const n=Number(input.value);if(!Number.isSafeInteger(n)||n<0||(a!=='set'&&n===0))throw Error('Cantidad inválida');if(a==='minus'){if(n>stock(id).qty)throw Error('Stock insuficiente');withdrawal(id,n);return}await api(a==='set'?'stock':'delta',a==='set'?{id,qty:n}:{id,delta:n})}await load()})()});load().catch(e=>{$('login').hidden=true;$('msg').textContent=e.message});setInterval(()=>{if(data&&!busy&&!$('modal').open&&!document.hidden&&tab!=='Historial'&&!document.activeElement?.matches('input,select'))load().catch(()=>{})},30000);
