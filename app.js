const KEY='upkeep:data',CATS=['Casa','Perro','Coche','Personal'],TYPES=['Documento','Seguro','Garantía','Suscripción','Otro'];
// Tabler Icons (https://tabler.io/icons), MIT License, (c) Paweł Kuna
const ICONS={
 off:'<path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14"/>',
 on:'<path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14"/><path d="M9 12l2 2l4 -4"/>',
 trash:'<path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/>',
 edit:'<path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/>',
 x:'<path d="M18 6l-12 12"/><path d="M6 6l12 12"/>',
 set:'<path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065"/><path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/>',
 hoy:'<path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/><path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6"/>',
 reg:'<path d="M12 7v5l3 3"/><path d="M13 20.94a9 9 0 1 0 -4.087 -.49"/><path d="M4 21h5v-5"/>',
 ven:'<path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12"/><path d="M16 3v4"/><path d="M8 3v4"/><path d="M4 11h16"/><path d="M11 16a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>',
 hab:'<path d="M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.294 -2.333 5.588c0 3.704 3.134 6.706 7 6.706c3.866 0 7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235"/>',
 sup:'<path d="M4 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M15 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 17h-11v-14h-2"/><path d="M6 5l14 1l-1 7h-13"/>'};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;
const ACCENTS={Terracota:'#d97757',Azul:'#6ea8fe',Verde:'#7cc7a0',Morado:'#b197fc',Rosa:'#f28cb1',Amarillo:'#e5c15c',Turquesa:'#5ec8c4'};
const $=s=>document.querySelector(s);
let db={records:[],due:[],habits:[],items:[],accent:'Terracota',fuel:[],weights:[],food:null,lastBackup:null};
try{db=Object.assign(db,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
let tab='hoy',cat='Todo',view='list';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){alert('No se pudo guardar en este teléfono.')}render()};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>iso(new Date());
const num=s=>Date.parse(s+'T00:00:00Z')/864e5;
const diff=(a,b)=>Math.round(num(b)-num(a));
const fmt=s=>new Date(s+'T12:00').toLocaleDateString('es-MX',{day:'numeric',month:'short',year:'numeric'});
const days=n=>n+(n===1?' día':' días');
// day = original day of month, so 31 ene -> 28 feb -> 31 mar
function addMonths(s,n,day){const [y,m]=s.split('-').map(Number);const last=new Date(y,m-1+n+1,0).getDate();return iso(new Date(y,m-1+n,Math.min(day,last)))}
const last=r=>r.log.length?r.log[r.log.length-1]:null;
const recordDue=r=>r.every&&(!last(r)||diff(last(r),today())>=r.every);
const dueSoon=v=>diff(today(),v.date)<=v.warn;

function recordCard(r){
 const l=last(r);let t='Sin registro todavía',c='';
 if(l){const d=diff(l,today());t=d===0?'Hoy':'Hace '+days(d);
  if(r.every){const left=r.every-d;t+=left<0?' · atrasado '+days(-left):left===0?' · toca hoy':' · toca en '+days(left);c=left<0?'bad':left===0?'warn':''}}
 return `<div class="card"><div class="info" data-rec="${r.id}"><b>${esc(r.name)}</b><div class="sub ${c}">${r.cat} · ${t}</div></div><button data-done="${r.id}">Hecho</button></div>`}
function dueCard(v){
 const d=diff(today(),v.date);
 const t=d<0?'Venció hace '+days(-d):d===0?'Vence hoy':'Vence en '+days(d);
 return `<div class="card"><div class="info" data-due="${v.id}"><b>${esc(v.name)}</b><div class="sub ${d<0?'bad':d<=v.warn?'warn':''}">${v.type} · ${t} · ${fmt(v.date)}</div></div>${v.repeat&&dueSoon(v)?`<button data-renew="${v.id}">Renovado</button>`:''}</div>`}

const shift=(s,n)=>new Date((num(s)+n)*864e5).toISOString().slice(0,10);
// A streak stays alive until a full day is missed, so today may still be pending.
function streak(h){let d=h.log.includes(today())?today():shift(today(),-1),n=0;while(h.log.includes(d)){n++;d=shift(d,-1)}return n}
function habitCard(h){
 const done=h.log.includes(today());
 const week=[6,5,4,3,2,1,0].map(i=>`<i class="${h.log.includes(shift(today(),-i))?'on':''}"></i>`).join('');
 return `<div class="card"><div class="info" data-hab="${h.id}"><b>${esc(h.name)}</b><div class="sub">Racha: ${days(streak(h))}</div><div class="week">${week}</div></div><button class="${done?'sec':''}" data-check="${h.id}">${done?'✓ Hecho':'Marcar'}</button></div>`}
// Every item lives in the master list; buy = on this week's list, got = already in the cart.
const act=(attr,id,name,label)=>`<button class="ib" data-${attr}="${id}" aria-label="${label}">${icon(name)}</button>`;
const checkRow=(attr,i,checked,extra)=>`<div class="card ${attr==='got'&&checked?'done':''}"><button class="check" data-${attr}="${i.id}" aria-pressed="${checked}">${icon(checked?'on':'off')}<span>${esc(i.name)}</span></button>${extra}</div>`;

const dec=(n,d=1)=>n.toLocaleString('es-MX',{minimumFractionDigits:d,maximumFractionDigits:d});
const row=(attr,id,title,sub)=>`<div class="card"><div class="info" data-${attr}="${id}"><b>${title}</b><div class="sub">${sub}</div></div></div>`;
// Full-tank method: km since the previous full fill / liters added since then.
function fuelStats(){
 let prev=null,l=0,cost=0,km=0,liters=0,spent=0;const per={};
 for(const x of [...db.fuel].sort((a,b)=>a.km-b.km)){
  l+=x.liters;cost+=x.cost;
  if(!x.full)continue;
  if(prev!==null&&x.km>prev){per[x.id]=(x.km-prev)/l;km+=x.km-prev;liters+=l;spent+=cost}
  prev=x.km;l=0;cost=0;
 }
 return {per,avg:liters?km/liters:0,perKm:km?spent/km:0};
}
function fuelSection(){
 const s=fuelStats(),list=[...db.fuel].sort((a,b)=>b.km-a.km);
 let h='<h2>Gasolina</h2>';
 h+=s.avg?`<div class="card"><div class="info"><b>${dec(s.avg)} km/l en promedio</b><div class="sub">$${dec(s.perKm,2)} por km</div></div></div>`:'<div class="sub">El rendimiento sale a partir de la segunda carga con tanque lleno.</div>';
 h+=list.slice(0,10).map(x=>row('fuel',x.id,`${dec(x.liters)} L · $${dec(x.cost,2)}`,`${fmt(x.date)} · ${x.km.toLocaleString('es-MX')} km${s.per[x.id]?' · '+dec(s.per[x.id])+' km/l':''}${x.full?'':' · parcial'}`)).join('');
 return h+'<button class="sec wide" data-fuel="">+ Carga de gasolina</button>';
}
// Days of food left in the bag; negative means it should be gone already.
const foodLeft=()=>Math.floor(db.food.bag*1000/db.food.grams)-diff(db.food.opened,today());
function foodText(){const n=foodLeft();return n<=0?'Ya se debió acabar':'Alcanza para '+days(n)+' más'}
function dogSection(){
 const list=[...db.weights].sort((a,b)=>b.date.localeCompare(a.date));
 let h='<h2>Peso</h2>'+list.slice(0,10).map((x,i)=>{const p=list[i+1],d=p?x.kg-p.kg:0;return row('weight',x.id,dec(x.kg)+' kg',fmt(x.date)+(p?` · ${d>0?'+':''}${dec(d)} kg`:''))}).join('');
 h+='<button class="sec wide" data-weight="">+ Registrar peso</button><h2>Comida</h2>';
 if(db.food)h+=row('food','1',esc(db.food.name),`${db.food.grams} g al día · costal de ${db.food.bag} kg · ${foodText()}`);
 return h+`<button class="sec wide" data-food="">${db.food?'Abrí costal nuevo':'+ Agregar comida'}</button>`;
}

function render(){
 document.documentElement.style.setProperty('--ac',ACCENTS[db.accent]||ACCENTS.Terracota);
 let h='';
 const sorted=[...db.due].sort((a,b)=>a.date.localeCompare(b.date));
 if(tab==='hoy'){
  const v=sorted.filter(dueSoon),r=db.records.filter(recordDue);
  const p=db.habits.filter(x=>!x.log.includes(today())),buy=db.items.filter(i=>i.buy&&!i.got).length;
  const low=db.food&&foodLeft()<=7;
  h='<div class="top"><h1>Hoy</h1><button class="gear" data-tab="set" aria-label="Ajustes">'+icon('set')+'</button></div>';
  const n=(c,some,none)=>c?c+' '+some:none;
  h+='<div class="grid">'+[
   ['reg','Registro',n(r.length,r.length===1?'ya toca':'ya tocan','Al corriente')],
   ['ven','Vencimientos',n(v.length,'por atender','Nada próximo')],
   ['hab','Hábitos',n(p.length,p.length===1?'pendiente':'pendientes',db.habits.length?'Todo hecho':'Sin hábitos')],
   ['sup','Súper',n(buy,'por comprar','Lista vacía')]
  ].map(([k,name,sub])=>`<button class="tile" data-tab="${k}">${icon(k)}<b>${name}</b><span class="sub">${sub}</span></button>`).join('')+'</div>';
  if(low)h+=`<h2>Comida del perro</h2><div class="card"><div class="info" data-dog="1"><b>${esc(db.food.name)}</b><div class="sub warn">${foodText()} ›</div></div></div>`;
  if(v.length)h+='<h2>Vencimientos</h2>'+v.map(dueCard).join('');
  if(r.length)h+='<h2>Ya toca</h2>'+r.map(recordCard).join('');
  if(p.length)h+='<h2>Hábitos pendientes</h2>'+p.map(habitCard).join('');
 }else if(tab==='reg'){
  const list=db.records.filter(r=>cat==='Todo'||r.cat===cat).sort((a,b)=>(last(a)||'').localeCompare(last(b)||''));
  h='<h1>Registro</h1><div class="chips">'+['Todo',...CATS].map(c=>`<button class="${c===cat?'':'sec'}" data-cat="${c}">${c}</button>`).join('')+'</div>';
  h+=list.map(recordCard).join('')||'<div class="empty">¿Cuándo fue la última vez que cambiaste el aceite o desparasitaste al perro?</div>';
  h+='<button class="wide" data-rec="">+ Nuevo registro</button>';
  if(cat==='Coche')h+=fuelSection();
  if(cat==='Perro')h+=dogSection();
 }else if(tab==='ven'){
  h='<h1>Vencimientos</h1>'+(sorted.map(dueCard).join('')||'<div class="empty">Licencia, seguro, garantías, suscripciones…</div>')+'<button class="wide" data-due="">+ Nuevo vencimiento</button>';
 }else if(tab==='set'){
  // A custom menu: the native iOS one can't draw color circles.
  const sel=ACCENTS[db.accent]?db.accent:'Terracota',dot=n=>`<i style="background:${ACCENTS[n]}"></i>`;
  h='<h1>Ajustes</h1><h2>Color de acento</h2><details class="menu"><summary>'+dot(sel)+`<span>${sel}</span>⌄</summary><div>`+Object.keys(ACCENTS).map(n=>`<button data-accent="${n}" aria-pressed="${n===sel}">${dot(n)}<span>${n}</span>${n===sel?'✓':''}</button>`).join('')+'</div></details>';
  h+=`<h2>Respaldo</h2><div class="sub">${db.lastBackup?'Último: '+fmt(db.lastBackup):'Aún no has exportado un respaldo.'}</div><button class="sec wide" id="exp">Exportar respaldo</button><button class="sec wide" id="imp">Restaurar respaldo</button><input type="file" id="file" accept=".json,application/json" hidden><div class="sub">Versión 12</div>`;
 }else if(tab==='hab'){
  h='<h1>Hábitos</h1>'+(db.habits.map(habitCard).join('')||'<div class="empty">Agua, leer, caminar al perro…</div>')+'<button class="wide" data-hab="">+ Nuevo hábito</button>';
 }else{
  const list=[...db.items].sort((a,b)=>a.name.localeCompare(b.name,'es'));
  h='<h1>Súper</h1><div class="chips">'+[['list','Mi lista'],['master','Lista maestra']].map(([k,n])=>`<button class="${k===view?'':'sec'}" data-view="${k}">${n}</button>`).join('')+'</div>';
  h+=`<form id="add"><input name="item" placeholder="${view==='list'?'Agregar a mi lista':'Nuevo producto'}" autocomplete="off" enterkeyhint="done"><button>+</button></form>`;
  if(view==='master'){
   h+='<h2>Marca lo que necesitas</h2>'+(list.map(i=>checkRow('pick',i,!!i.buy,act('item',i.id,'edit','Editar')+act('del',i.id,'trash','Borrar'))).join('')||'<div class="empty">Agrega los productos que sueles comprar.</div>');
  }else{
   const todo=list.filter(i=>i.buy&&!i.got),got=list.filter(i=>i.buy&&i.got),row=i=>checkRow('got',i,!!i.got,act('unpick',i.id,'x','Quitar de mi lista'));
   h+='<h2>Por agarrar</h2>'+(todo.map(row).join('')||`<div class="empty">${got.length?'Ya tienes todo ✓':'Tu lista está vacía. Ármala desde la lista maestra.'}</div>`);
   if(got.length)h+='<h2>En el carrito</h2>'+got.map(row).join('')+'<button class="wide" id="finish">Terminar mandado</button>';
  }
 }
 $('#app').innerHTML=h;
 if(tab!=='hoy')$('#app').insertAdjacentHTML('afterbegin','<button class="back" data-tab="hoy">‹ Inicio</button>');
}

const opts=(list,sel)=>list.map(o=>{const [v,n]=Array.isArray(o)?o:[o,o];return `<option value="${v}" ${v==sel?'selected':''}>${n}</option>`}).join('');
function form(html,onSave,onDelete){
 const d=$('#dlg');
 d.innerHTML=`<form>${html}<div class="row">${onDelete?'<button type="button" class="del" id="del">Borrar</button>':''}<button type="button" class="sec" id="cancel">Cancelar</button><button>Guardar</button></div></form>`;
 d.querySelector('#cancel').onclick=()=>d.close();
 if(onDelete)d.querySelector('#del').onclick=()=>{if(confirm('¿Borrar? No se puede deshacer.')){onDelete();d.close();save()}};
 d.querySelector('form').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));if(!f.name.trim())return;onSave(f);d.close();save()};
 d.showModal();
}
function editRecord(id){
 const r=db.records.find(x=>x.id===id);
 const hist=r?[...r.log].reverse().slice(0,10).map(x=>`<div class="hist"><span>${fmt(x)}</span><button type="button" class="del" data-rmlog="${x}" data-id="${r.id}">Quitar</button></div>`).join(''):'';
 form(`<label>¿Qué es?</label><input name="name" required value="${r?esc(r.name):''}" placeholder="Cambio de aceite">
 <label>Categoría</label><select name="cat">${opts(CATS,r?r.cat:cat)}</select>
 <label>Repetir cada (días, opcional)</label><input name="every" type="number" inputmode="numeric" min="1" value="${r&&r.every||''}">
 <label>${r?'Agregar otra fecha':'Última vez (opcional)'}</label><input name="date" type="date" max="${today()}">
 ${hist?'<label>Historial</label>'+hist:''}`,
 f=>{const o=r||{id:uid(),log:[]};o.name=f.name.trim();o.cat=f.cat;o.every=Number(f.every)||0;if(f.date&&!o.log.includes(f.date))o.log=[...o.log,f.date].sort();if(!r)db.records.push(o)},
 r&&(()=>db.records=db.records.filter(x=>x!==r)));
}
function editDue(id){
 const v=db.due.find(x=>x.id===id);
 form(`<label>¿Qué vence?</label><input name="name" required value="${v?esc(v.name):''}" placeholder="Licencia de conducir">
 <label>Tipo</label><select name="type">${opts(TYPES,v&&v.type)}</select>
 <label>Fecha de vencimiento</label><input name="date" type="date" required value="${v?v.date:''}">
 <label>Avisarme antes</label><select name="warn">${opts([[7,'7 días'],[15,'15 días'],[30,'30 días'],[60,'60 días']],v?v.warn:30)}</select>
 <label>Se repite</label><select name="repeat">${opts([[0,'No'],[1,'Cada mes'],[12,'Cada año']],v?v.repeat:0)}</select>`,
 f=>{const o=v||{id:uid()};Object.assign(o,{name:f.name.trim(),type:f.type,date:f.date,day:Number(f.date.slice(8)),warn:Number(f.warn),repeat:Number(f.repeat)});if(!v)db.due.push(o)},
 v&&(()=>db.due=db.due.filter(x=>x!==v)));
}
function editHabit(id){
 const h=db.habits.find(x=>x.id===id);
 form(`<label>Hábito</label><input name="name" required value="${h?esc(h.name):''}" placeholder="Leer 10 minutos">`,
 f=>{if(h)h.name=f.name.trim();else db.habits.push({id:uid(),name:f.name.trim(),log:[]})},
 h&&(()=>db.habits=db.habits.filter(x=>x!==h)));
}
function editItem(id){
 const i=db.items.find(x=>x.id===id);
 form(`<label>Producto</label><input name="name" required value="${esc(i.name)}">`,
 f=>i.name=f.name.trim(),()=>db.items=db.items.filter(x=>x!==i));
}
const numInput=(name,label,value,step)=>`<label>${label}</label><input name="${name}" type="number" inputmode="decimal" min="${step}" step="${step}" required value="${value??''}">`;
const dateInput=(label,value)=>`<label>${label}</label><input name="date" type="date" required max="${today()}" value="${value}">`;
// form() requires a name field; these entries have no name of their own.
const noName='<input type="hidden" name="name" value="-">';
function editEntry(key,id,fields,read){
 const x=db[key].find(e=>e.id===id);
 form(noName+fields(x),f=>{const o=x||{id:uid()};Object.assign(o,read(f));if(!x)db[key].push(o)},x&&(()=>db[key]=db[key].filter(e=>e!==x)));
}
const editFuel=id=>editEntry('fuel',id,x=>dateInput('Fecha',x?x.date:today())+numInput('km','Kilometraje del tablero',x&&x.km,1)+numInput('liters','Litros',x&&x.liters,0.001)+numInput('cost','Total pagado ($)',x&&x.cost,0.01)+`<label>¿Llenaste el tanque?</label><select name="full">${opts([[1,'Sí, lleno'],[0,'No, parcial']],x&&!x.full?0:1)}</select>`,
 f=>({date:f.date,km:Number(f.km),liters:Number(f.liters),cost:Number(f.cost),full:f.full==='1'}));
const editWeight=id=>editEntry('weights',id,x=>dateInput('Fecha',x?x.date:today())+numInput('kg','Peso (kg)',x&&x.kg,0.1),f=>({date:f.date,kg:Number(f.kg)}));
function editFood(fresh){
 const x=db.food;
 form(`<label>Comida</label><input name="name" required value="${x?esc(x.name):''}" placeholder="Marca de croquetas">`+numInput('bag','Tamaño del costal (kg)',x&&x.bag,0.1)+numInput('grams','Gramos al día',x&&x.grams,1)+dateInput('Fecha en que abriste el costal',fresh||!x?today():x.opened),
 f=>db.food={name:f.name.trim(),bag:Number(f.bag),grams:Number(f.grams),opened:f.date},x&&!fresh&&(()=>db.food=null));
}
async function exportData(){
 const name='upkeep-respaldo-'+today()+'.json';
 const file=new File([JSON.stringify({...db,lastBackup:today()})],name,{type:'application/json'});
 try{
  if(navigator.canShare&&navigator.canShare({files:[file]}))await navigator.share({files:[file]});
  else{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;a.click()}
  db.lastBackup=today();save();
 }catch(e){}
}
async function importData(file){
 try{
  const d=JSON.parse(await file.text());
  const day=/^\d{4}-\d{2}-\d{2}$/;
  d.habits=d.habits||[];d.items=d.items||[];d.fuel=d.fuel||[];d.weights=d.weights||[];d.food=d.food||null;
  const pos=n=>Number.isFinite(n)&&n>0,entry=x=>/^\w+$/.test(x.id)&&day.test(x.date);
  const ok=Array.isArray(d.records)&&Array.isArray(d.due)
   &&d.records.every(r=>/^\w+$/.test(r.id)&&CATS.includes(r.cat)&&Array.isArray(r.log)&&r.log.every(x=>day.test(x)))
   &&d.due.every(v=>/^\w+$/.test(v.id)&&TYPES.includes(v.type)&&day.test(v.date))
   &&d.habits.every(h=>/^\w+$/.test(h.id)&&Array.isArray(h.log)&&h.log.every(x=>day.test(x)))
   &&d.items.every(i=>/^\w+$/.test(i.id)&&typeof i.name==='string')
   &&d.fuel.every(x=>entry(x)&&pos(x.km)&&pos(x.liters)&&pos(x.cost))
   &&d.weights.every(x=>entry(x)&&pos(x.kg))
   &&(!d.food||(typeof d.food.name==='string'&&pos(d.food.bag)&&pos(d.food.grams)&&day.test(d.food.opened)));
  if(!ok)throw 0;
  if(confirm('Esto reemplaza tus datos actuales. ¿Continuar?')){db=d;save()}
 }catch(e){alert('Ese archivo no es un respaldo de Upkeep.')}
}
document.addEventListener('click',e=>{
 const menu=$('.menu[open]');if(menu&&!menu.contains(e.target))menu.open=false;
 const t=e.target.closest('[data-tab],[data-cat],[data-done],[data-renew],[data-rec],[data-due],[data-hab],[data-check],[data-item],[data-view],[data-pick],[data-got],[data-unpick],[data-del],#finish,[data-fuel],[data-weight],[data-food],[data-dog],[data-accent],[data-rmlog],#exp,#imp');
 if(!t)return;const d=t.dataset;
 if(t.id==='exp')exportData();
 else if(t.id==='imp')$('#file').click();
 else if(d.rmlog){const r=db.records.find(x=>x.id===d.id);r.log=r.log.filter(x=>x!==d.rmlog);t.parentElement.remove();save()}
 else if(d.tab){tab=d.tab;render();scrollTo(0,0)}
 else if(d.cat){cat=d.cat;render()}
 else if(d.done){const r=db.records.find(x=>x.id===d.done);if(!r.log.includes(today())){r.log.push(today());r.log.sort();save()}}
 else if(d.renew){const v=db.due.find(x=>x.id===d.renew);if(confirm('¿Mover al siguiente periodo?')){v.date=addMonths(v.date,v.repeat,v.day);save()}}
 else if(d.check){const h=db.habits.find(x=>x.id===d.check),t=today();h.log=h.log.includes(t)?h.log.filter(x=>x!==t):[...h.log,t];save()}
 else if(d.view){view=d.view;render()}
 else if(d.pick){const i=db.items.find(x=>x.id===d.pick);i.buy=!i.buy;i.got=false;save()}
 else if(d.got){const i=db.items.find(x=>x.id===d.got);i.got=!i.got;save()}
 else if(d.unpick){const i=db.items.find(x=>x.id===d.unpick);i.buy=i.got=false;save()}
 else if(d.del){const i=db.items.find(x=>x.id===d.del);if(confirm('¿Borrar "'+i.name+'" de la lista maestra?')){db.items=db.items.filter(x=>x!==i);save()}}
 else if(t.id==='finish'){if(confirm('¿Terminar mandado? Lo del carrito sale de tu lista.')){db.items.forEach(i=>{if(i.got)i.buy=i.got=false});save()}}
 else if(d.item)editItem(d.item);
 else if('hab' in d)editHabit(d.hab);
 else if(d.accent){db.accent=d.accent;save()}
 else if(d.dog){tab='reg';cat='Perro';render()}
 else if('fuel' in d)editFuel(d.fuel);
 else if('weight' in d)editWeight(d.weight);
 else if('food' in d)editFood(!d.food);
 else if('rec' in d)editRecord(d.rec);
 else if('due' in d)editDue(d.due);
});
document.addEventListener('submit',e=>{
 if(e.target.id!=='add')return;e.preventDefault();
 const name=e.target.item.value.trim();if(!name)return;
 const old=db.items.find(i=>i.name.toLowerCase()===name.toLowerCase());
 const add=view==='list';
 if(old){if(add){old.buy=true;old.got=false}}else db.items.push({id:uid(),name,buy:add,got:false});
 save();$('#add input').focus();
});
document.addEventListener('change',e=>{if(e.target.id==='file'&&e.target.files[0])importData(e.target.files[0])});
let swipe=null;
const settle=()=>{swipe=null;$('#app').style.transform=''};
document.addEventListener('touchstart',e=>{const t=e.touches[0];swipe=e.touches.length===1&&t.clientX<=30&&tab!=='hoy'&&!$('#dlg').open?{x:t.clientX,y:t.clientY,dx:0}:null},{passive:true});
document.addEventListener('touchmove',e=>{
 if(!swipe)return;const t=e.touches[0],dx=t.clientX-swipe.x,dy=t.clientY-swipe.y;
 if(Math.abs(dy)>Math.abs(dx))return settle();
 e.preventDefault();swipe.dx=Math.max(0,dx);$('#app').style.transform=`translateX(${swipe.dx}px)`;
},{passive:false});
document.addEventListener('touchend',()=>{if(!swipe)return;const back=swipe.dx>80;settle();if(back){tab='hoy';render();scrollTo(0,0)}});
document.addEventListener('touchcancel',settle);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
render();
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});
