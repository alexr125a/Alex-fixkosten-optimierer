{
const DIV={m:1,q:3,y:12},IVL={m:'monatlich',q:'vierteljährlich',y:'jährlich'},IVC={m:'var(--blue)',q:'var(--amber)',y:'var(--red)'};
const CATS=['Wohnen','Mobilität','Versicherung','Abo & Medien','Handy & Internet','Sport & Freizeit','Sonstiges'];
const SAMPLE=[['Handyvertrag',20,'m','Handy & Internet'],['Spotify',12.99,'m','Abo & Medien'],['Fitnessstudio',35,'m','Sport & Freizeit'],['Kfz-Versicherung',540,'y','Versicherung'],['Kfz-Steuer',140,'y','Mobilität'],['Streaming-Paket',30,'q','Abo & Medien']];
const $=id=>document.getElementById(id);
const eur=new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR'});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{const n=parseFloat(String(v).replace(/\s/g,'').replace(',','.'));return isFinite(n)&&n>=0?n:0};
const fmtIn=n=>n==null?'':String(Math.round(n*100)/100).replace('.',',');
const uid=()=>Math.random().toString(36).slice(2,10);
let state={items:[]};
const mon=it=>num(it.amt)/DIV[it.iv];
const optMon=it=>it.off?0:(it.opt==null?num(it.amt):num(it.opt))/DIV[it.iv];
const sum=f=>state.items.reduce((a,it)=>a+f(it),0);

$('fCat').innerHTML=CATS.map(c=>`<option>${c}</option>`).join('');
const catOpts=sel=>CATS.map(c=>`<option${c===sel?' selected':''}>${esc(c)}</option>`).join('');
const ivOpts=sel=>Object.keys(IVL).map(k=>`<option value="${k}"${k===sel?' selected':''}>${IVL[k]}</option>`).join('');

function renderList(){
  const L=$('list');
  if(!state.items.length){L.innerHTML=`<div class="empty">Noch keine Fixkosten eingetragen.<br>Leg oben los – oder schau dir das Tool erst mit Beispielen an.<br><button class="btn ghost" id="sample" type="button">Beispiele laden</button></div>`;return}
  L.innerHTML=state.items.map(it=>`<div class="row" data-id="${esc(it.id)}">
    <span class="tag" style="background:${IVC[it.iv]}"></span>
    <input class="nm" data-f="name" value="${esc(it.name)}" aria-label="Bezeichnung">
    <input class="num" data-f="amt" inputmode="decimal" value="${esc(fmtIn(it.amt))}" aria-label="Betrag">
    <select data-f="iv" aria-label="Intervall">${ivOpts(it.iv)}</select>
    <select class="ct" data-f="cat" aria-label="Kategorie">${catOpts(it.cat)}</select>
    <button class="del" data-del aria-label="Löschen">×</button>
    ${it.iv!=='m'?`<div class="pm" data-pm>= ${eur.format(mon(it))} pro Monat</div>`:''}
  </div>`).join('')+`<p class="hint">Vierteljährliche Beträge werden durch 3 geteilt, jährliche durch 12.</p>`;
}
function renderTotals(){
  const t=sum(mon),by={m:0,q:0,y:0};state.items.forEach(it=>by[it.iv]+=mon(it));
  $('tot').textContent=eur.format(t);$('totY').textContent=eur.format(t*12);
  $('cnt').textContent=state.items.length?`${state.items.length} Posten`:'Noch nichts erfasst';
  $('ivBar').innerHTML=t?Object.keys(by).map(k=>`<span style="width:${by[k]/t*100}%;background:${IVC[k]}"></span>`).join(''):'';
  const lab={m:'Monatliche Kosten',q:'Vierteljährliche, umgerechnet',y:'Jährliche, umgerechnet'};
  $('ivLeg').innerHTML=Object.keys(by).map(k=>`<li><span class="dot" style="background:${IVC[k]}"></span>${lab[k]}<b class="num">${eur.format(by[k])}</b></li>`).join('');
}
function renderOpt(){
  const O=$('olist');
  if(!state.items.length){O.innerHTML=`<div class="empty">Erfasse zuerst deine Fixkosten – dann kannst du hier durchspielen, was sich sparen lässt.<br><a class="btn" style="display:inline-flex;align-items:center;text-decoration:none;margin-top:12px" href="#erfassen">Zum Erfassen</a></div>`}
  else O.innerHTML=state.items.map(it=>`<div class="orow${it.off?' off':''}" data-id="${esc(it.id)}">
    <label class="sw"><input type="checkbox" data-f="on"${it.off?'':' checked'} aria-label="${esc(it.name)} behalten"><span></span></label>
    <div><div class="nm2">${esc(it.name)}</div><div class="meta">${eur.format(num(it.amt))} ${IVL[it.iv]}</div></div>
    <input class="num oi" data-f="opt" inputmode="decimal" placeholder="${esc(fmtIn(num(it.amt)))}" value="${esc(fmtIn(it.opt))}" aria-label="Neuer Betrag ${IVL[it.iv]}"${it.off?' disabled':''}>
    <div class="num sv" data-sv></div>
  </div>`).join('');
  optTotals();
}
function optTotals(){
  document.querySelectorAll('.orow').forEach(r=>{const it=find(r.dataset.id);if(!it)return;const s=mon(it)-optMon(it),el=r.querySelector('[data-sv]');
    el.textContent=s>0.004?`−${eur.format(s)}/M`:s<-0.004?`+${eur.format(-s)}/M`:'–';el.className='num sv'+(s>0.004?'':' z')});
  const b=sum(mon),a=sum(optMon),s=b-a;
  $('sMon').textContent=eur.format(Math.max(s,0));$('sYr').textContent=s>0.004?`Das sind ${eur.format(s*12)} im Jahr`:'Spiel links mit Schaltern und Beträgen';
  $('cBefore').textContent=eur.format(b)+' / Monat';$('cAfter').textContent=eur.format(a)+' / Monat';
  $('bAfter').style.width=(b?Math.min(a/b,1)*100:0)+'%';
  const dirty=state.items.some(it=>it.off||it.opt!=null);$('apply').disabled=$('resetOpt').disabled=!dirty;
  $('apply').style.opacity=$('resetOpt').style.opacity=dirty?1:.45;
}
const find=id=>state.items.find(i=>i.id===id);
function renderAll(){renderList();renderTotals();renderOpt()}

/* Rückgängig */
let prev=null;
function snapshot(){prev=JSON.stringify(state);$('undo').hidden=false}
$('undo').addEventListener('click',()=>{if(!prev)return;state=JSON.parse(prev);prev=null;$('undo').hidden=true;renderAll();save()});

/* Erfassen */
$('addForm').addEventListener('submit',e=>{e.preventDefault();const name=$('fName').value.trim();if(!name)return;
  state.items.push({id:uid(),name,amt:num($('fAmt').value),iv:$('fIv').value,cat:$('fCat').value,opt:null,off:false});
  $('fName').value='';$('fAmt').value='';$('fName').focus();renderAll();save()});
$('list').addEventListener('input',e=>{const r=e.target.closest('.row');if(!r||e.target.tagName==='SELECT')return;const it=find(r.dataset.id),f=e.target.dataset.f;
  it[f]=f==='amt'?num(e.target.value):e.target.value;const pm=r.querySelector('[data-pm]');if(pm)pm.textContent=`= ${eur.format(mon(it))} pro Monat`;renderTotals();renderOpt();save()});
$('list').addEventListener('change',e=>{if(e.target.tagName!=='SELECT')return;const it=find(e.target.closest('.row').dataset.id);it[e.target.dataset.f]=e.target.value;renderAll();save()});
$('list').addEventListener('click',e=>{
  if(e.target.id==='sample'){state.items=SAMPLE.map(([name,amt,iv,cat])=>({id:uid(),name,amt,iv,cat,opt:null,off:false}));renderAll();save();return}
  const d=e.target.closest('[data-del]');if(!d)return;snapshot();state.items=state.items.filter(i=>i.id!==d.closest('.row').dataset.id);renderAll();save()});

/* Optimieren */
$('olist').addEventListener('input',e=>{const r=e.target.closest('.orow');if(!r)return;const it=find(r.dataset.id);
  if(e.target.dataset.f==='on'){it.off=!e.target.checked;r.classList.toggle('off',it.off);r.querySelector('.oi').disabled=it.off}
  else{const v=e.target.value.trim();it.opt=v===''?null:num(v)}
  optTotals();save()});
let armed=false;
$('apply').addEventListener('click',()=>{if(!armed){armed=true;$('apply').textContent='Sicher? Nochmal tippen';setTimeout(()=>{armed=false;$('apply').textContent='Als neue Fixkosten übernehmen'},4000);return}
  armed=false;$('apply').textContent='Als neue Fixkosten übernehmen';snapshot();
  state.items=state.items.filter(i=>!i.off).map(i=>({...i,amt:i.opt==null?i.amt:num(i.opt),opt:null}));renderAll();save()});
$('resetOpt').addEventListener('click',()=>{snapshot();state.items.forEach(i=>{i.opt=null;i.off=false});renderOpt();save()});

/* Ansichten */
function route(){const v=location.hash==='#optimieren'?'optimieren':'erfassen';
  $('v-erfassen').hidden=v!=='erfassen';$('v-optimieren').hidden=v!=='optimieren';
  document.querySelectorAll('.stop[data-v]').forEach(a=>a.dataset.v===v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
window.addEventListener('hashchange',route);route();

/* Speichern: Claude-Datenbank (privat, geräteübergreifend), sonst Browser */
const KEY='fixkosten-v1';let ref=null,mode='local',timer=null,busy=false,again=false;
const setS=t=>$('saveState').textContent=t;
function save(){clearTimeout(timer);setS('Ungespeichert…');timer=setTimeout(flush,600)}
async function flush(){if(busy){again=true;return}busy=true;
  try{if(ref){await ref.set({items:state.items,updated:Date.now()});setS('Gespeichert')}
    else{localStorage.setItem(KEY,JSON.stringify(state));setS('Nur in diesem Browser gespeichert')}}
  catch(err){setS('Speichern fehlgeschlagen')}
  busy=false;if(again){again=false;flush()}}
function loadLocal(){try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&Array.isArray(s.items))state=s}catch(e){}}
async function init(){
  let done=false;const to=setTimeout(()=>{if(!done){done=true;loadLocal();renderAll();setS('Offline – nur in diesem Browser')}},10000);
  try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
    if(db&&user){const id=await user.id();ref=db.collection('data/users/'+id).doc('fixkosten');
      mode='db';
      try{const snap=await ref.get();const d=snap&&(typeof snap.data==='function'?snap.data():(snap.data!==undefined?snap.data:snap));
        if(d&&Array.isArray(d.items))state={items:d.items}}catch(e){/* noch kein Dokument */}}
  }catch(e){ref=null}
  if(done)return;done=true;clearTimeout(to);
  if(mode!=='db')loadLocal();
  renderAll();setS(mode==='db'?'Gespeichert':'Nur in diesem Browser gespeichert')}
renderAll();
if(window.claude&&claude.use)init();else{loadLocal();renderAll();setS('Nur in diesem Browser gespeichert')}
}
