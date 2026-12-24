const KEY='upkeep:data',CATS=['Casa','Perro','Coche','Personal'],TYPES=['Documento','Seguro','Garantía','Suscripción','Otro'];
const $=s=>document.querySelector(s);
let db={records:[],due:[],lastBackup:null};
try{db=Object.assign(db,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
let tab='hoy',cat='Todo';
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

function render(){
 let h='';
 const sorted=[...db.due].sort((a,b)=>a.date.localeCompare(b.date));
 if(tab==='hoy'){
  const v=sorted.filter(dueSoon),r=db.records.filter(recordDue);
  h='<h1>Hoy</h1>';
  if(v.length)h+='<h2>Vencimientos</h2>'+v.map(dueCard).join('');
  if(r.length)h+='<h2>Ya toca</h2>'+r.map(recordCard).join('');
  if(!v.length&&!r.length)h+=`<div class="empty">${db.due.length||db.records.length?'Todo al corriente ✓':'Agrega tu primer registro o vencimiento en las pestañas de abajo.'}</div>`;
  h+=`<h2>Respaldo</h2><div class="sub">${db.lastBackup?'Último: '+fmt(db.lastBackup):'Aún no has exportado un respaldo.'}</div><button class="sec wide" id="exp">Exportar respaldo</button><button class="sec wide" id="imp">Restaurar respaldo</button><input type="file" id="file" accept=".json,application/json" hidden>`;
 }else if(tab==='reg'){
  const list=db.records.filter(r=>cat==='Todo'||r.cat===cat).sort((a,b)=>(last(a)||'').localeCompare(last(b)||''));
  h='<h1>Registro</h1><div class="chips">'+['Todo',...CATS].map(c=>`<button class="${c===cat?'':'sec'}" data-cat="${c}">${c}</button>`).join('')+'</div>';
  h+=list.map(recordCard).join('')||'<div class="empty">¿Cuándo fue la última vez que cambiaste el aceite o desparasitaste al perro?</div>';
  h+='<button class="wide" data-rec="">+ Nuevo registro</button>';
 }else{
  h='<h1>Vencimientos</h1>'+(sorted.map(dueCard).join('')||'<div class="empty">Licencia, seguro, garantías, suscripciones…</div>')+'<button class="wide" data-due="">+ Nuevo vencimiento</button>';
 }
 $('#app').innerHTML=h;
 $('#nav').innerHTML=[['hoy','Hoy'],['reg','Registro'],['ven','Vencimientos']].map(([k,n])=>`<button class="${k===tab?'on':''}" data-tab="${k}">${n}</button>`).join('');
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
  const ok=Array.isArray(d.records)&&Array.isArray(d.due)
   &&d.records.every(r=>/^\w+$/.test(r.id)&&CATS.includes(r.cat)&&Array.isArray(r.log)&&r.log.every(x=>day.test(x)))
   &&d.due.every(v=>/^\w+$/.test(v.id)&&TYPES.includes(v.type)&&day.test(v.date));
  if(!ok)throw 0;
  if(confirm('Esto reemplaza tus datos actuales. ¿Continuar?')){db=d;save()}
 }catch(e){alert('Ese archivo no es un respaldo de Upkeep.')}
}
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-tab],[data-cat],[data-done],[data-renew],[data-rec],[data-due],[data-rmlog],#exp,#imp');
 if(!t)return;const d=t.dataset;
 if(t.id==='exp')exportData();
 else if(t.id==='imp')$('#file').click();
 else if(d.rmlog){const r=db.records.find(x=>x.id===d.id);r.log=r.log.filter(x=>x!==d.rmlog);t.parentElement.remove();save()}
 else if(d.tab){tab=d.tab;render()}
 else if(d.cat){cat=d.cat;render()}
 else if(d.done){const r=db.records.find(x=>x.id===d.done);if(!r.log.includes(today())){r.log.push(today());r.log.sort();save()}}
 else if(d.renew){const v=db.due.find(x=>x.id===d.renew);if(confirm('¿Mover al siguiente periodo?')){v.date=addMonths(v.date,v.repeat,v.day);save()}}
 else if('rec' in d)editRecord(d.rec);
 else if('due' in d)editDue(d.due);
});
document.addEventListener('change',e=>{if(e.target.id==='file'&&e.target.files[0])importData(e.target.files[0])});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
render();
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
