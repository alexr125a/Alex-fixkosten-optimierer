{
const DIV={m:1,q:3,y:12},IVL={m:'monatlich',q:'vierteljährlich',y:'jährlich'},IVC={m:'var(--accent)',q:'var(--teal)',y:'var(--violet)'};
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
  renderCats(); // Kuchendiagramm bei jeder Änderung mitziehen
}

/* Kuchendiagramm (Ring) nach Kategorien – zeigt die Kosten NACH der Optimierung.
   Trick: Jedes Kategorie-Stück ist ein Kreis, von dem nur ein Teil der Linie
   gezeichnet wird (stroke-dasharray). stroke-dashoffset schiebt das Stück an seine Stelle. */
const R=60, RING=2*Math.PI*R, GAP=2;   // Radius, Umfang, Lücke zwischen den Stücken
const donutParts=CATS.map((c,i)=>{
  const circle=document.createElementNS('http://www.w3.org/2000/svg','circle');
  circle.setAttribute('cx',80);circle.setAttribute('cy',80);circle.setAttribute('r',R);
  circle.setAttribute('fill','none');circle.setAttribute('stroke-width',24);
  circle.setAttribute('stroke',`var(--cat-${i+1})`);
  const title=document.createElementNS('http://www.w3.org/2000/svg','title'); // Tooltip beim Drüberfahren
  circle.appendChild(title);
  return {circle,title};
});
const donutEmpty=`<circle cx="80" cy="80" r="${R}" fill="none" stroke="var(--line)" stroke-width="24"/>`;
$('donut').innerHTML=donutEmpty;
donutParts.forEach(p=>$('donut').appendChild(p.circle));

function renderCats(){
  // 1. Monatliche Kosten pro Kategorie zusammenzählen (nach Optimierung)
  const perCat=CATS.map(c=>state.items.filter(it=>it.cat===c).reduce((a,it)=>a+optMon(it),0));
  const total=perCat.reduce((a,v)=>a+v,0);
  const used=perCat.filter(v=>v>0).length;
  // 2. Ringstücke setzen – immer in derselben Reihenfolge, damit jede Kategorie ihre Farbe behält
  let offset=0;
  perCat.forEach((v,i)=>{
    const part=donutParts[i], len=total?v/total*RING:0;
    const dash=v>0?(used>1?Math.max(len-GAP,0.5):len):0;   // 2px Lücke zwischen den Stücken
    part.circle.style.strokeDasharray=`${dash} ${RING}`;
    part.circle.style.strokeDashoffset=-offset;
    part.title.textContent=`${CATS[i]}: ${eur.format(v)} pro Monat (${total?Math.round(v/total*100):0} %)`;
    offset+=len;
  });
  $('donutTot').textContent=eur.format(total);
  // 3. Legende darunter: Name, Betrag, Anteil – nur Kategorien mit Kosten
  $('catLeg').innerHTML=perCat.map((v,i)=>v>0?`<li><span class="dot" style="background:var(--cat-${i+1})"></span>${esc(CATS[i])}<b class="num">${eur.format(v)}</b><span class="pct">${Math.round(v/total*100)} %</span></li>`:'').join('')
    ||'<li class="lbl">Noch keine Kosten</li>';
}
const find=id=>state.items.find(i=>i.id===id);
function renderAll(){renderList();renderTotals();renderOpt();renderBackup()}

/* Schalter „Kategorien“: ein = Kategorie-Felder + Diagramm, aus = alles ausgeblendet.
   Die Kategorien der Posten bleiben dabei erhalten – sie werden nur nicht angezeigt.
   Die Einstellung merkt sich der Browser extra (nicht in der Speichern-Datei). */
const CAT_KEY='fixkosten-kategorien';
let showCats=true;
try{showCats=localStorage.getItem(CAT_KEY)!=='aus'}catch(err){}
function applyCats(){
  document.body.classList.toggle('no-cats',!showCats); // CSS blendet je nach Klasse aus
  $('catToggle').checked=showCats;
}
$('catToggle').addEventListener('change',e=>{
  showCats=e.target.checked;
  try{localStorage.setItem(CAT_KEY,showCats?'an':'aus')}catch(err){}
  applyCats();
});
applyCats();

/* Rückgängig */
let prev=null;
function snapshot(){prev=JSON.stringify(state);$('undo').hidden=false}
$('undo').addEventListener('click',()=>{if(!prev)return;state=JSON.parse(prev);prev=null;$('undo').hidden=true;$('exportInfo').textContent='';renderAll();save()});

/* Erfassen */
$('addForm').addEventListener('submit',e=>{e.preventDefault();const name=$('fName').value.trim();if(!name)return;
  state.items.push({id:uid(),name,amt:num($('fAmt').value),iv:$('fIv').value,cat:showCats?$('fCat').value:'Sonstiges',opt:null,off:false});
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

/* Sichern: Backup als Datei herunterladen */
const LAST_KEY='fixkosten-letztes-backup'; // merkt sich, wann zuletzt gesichert wurde

// Datum von heute als 2026-12-06 – für den Dateinamen
function today(){
  const d=new Date();
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}

// Zeigt unten an, wann zuletzt gesichert wurde
function renderBackup(){
  let last=null;
  try{last=localStorage.getItem(LAST_KEY)}catch(err){}
  $('bkLast').textContent=last?new Date(last).toLocaleDateString('de-DE'):'noch nie';
  $('exportBtn').disabled=!state.items.length; // ohne Posten gibt es nichts zu sichern
}

$('exportBtn').addEventListener('click',()=>{
  // 1. Alles, was ins Backup soll, in ein Objekt packen
  const backup={
    app:'fixkosten-optimierer',      // daran erkennt der Import später eine passende Datei
    version:1,                       // falls sich das Format einmal ändert
    exportiert:new Date().toISOString(),
    items:state.items
  };
  // 2. Daraus Text machen und als Datei (Blob) verpacken
  const text=JSON.stringify(backup,null,2); // null,2 = schön eingerückt, gut lesbar
  const file=new Blob([text],{type:'application/json'});
  // 3. Unsichtbaren Download-Link bauen, anklicken, wieder entfernen
  const url=URL.createObjectURL(file);
  const a=document.createElement('a');
  a.href=url;
  a.download=`fixkosten-${today()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000); // Speicher wieder freigeben
  // 4. Merken, wann gesichert wurde
  try{localStorage.setItem(LAST_KEY,new Date().toISOString())}catch(err){}
  renderBackup();
  $('exportInfo').textContent=`Gespeichert als „${a.download}“ – du findest die Datei in deinen Downloads.`;
});

/* Sichern: Backup-Datei wieder laden (Import) */

// „Laden“ drückt das unsichtbare Datei-Feld → die Dateiauswahl geht auf
$('importBtn').addEventListener('click',()=>$('importFile').click());

// Ein Posten aus der Datei wird geprüft und aufgeräumt, bevor er übernommen wird.
// So kann eine kaputte oder veränderte Datei das Tool nicht durcheinanderbringen.
function cleanItem(it){
  return {
    id:typeof it.id==='string'&&it.id?it.id:uid(),
    name:String(it.name??'').slice(0,100),
    amt:num(it.amt),
    iv:it.iv in DIV?it.iv:'m',                  // unbekanntes Intervall → monatlich
    cat:CATS.includes(it.cat)?it.cat:'Sonstiges',
    opt:it.opt==null?null:num(it.opt),
    off:it.off===true
  };
}

$('importFile').addEventListener('change',async()=>{
  const file=$('importFile').files[0];
  $('importFile').value='';                      // damit man dieselbe Datei nochmal wählen kann
  if(!file)return;                               // Auswahl abgebrochen
  const info=$('exportInfo');

  // 1. Datei lesen und prüfen, ob es ein Backup von diesem Tool ist
  let backup;
  try{backup=JSON.parse(await file.text())}catch(err){backup=null}
  if(!backup||backup.app!=='fixkosten-optimierer'||!Array.isArray(backup.items)){
    info.textContent=`„${file.name}“ ist keine Datei von diesem Tool – nichts geändert.`;
    return;
  }

  // 2. Nachfragen, bevor die aktuellen Daten ersetzt werden
  const n=backup.items.length;
  const when=backup.exportiert?` vom ${new Date(backup.exportiert).toLocaleDateString('de-DE')}`:'';
  const ok=confirm(`Gespeicherte Daten${when} mit ${n} Posten laden?\n\n`+
    (state.items.length?`Deine aktuellen ${state.items.length} Posten werden dabei ersetzt.`:'Aktuell ist noch nichts erfasst.'));
  if(!ok){info.textContent='Laden abgebrochen – nichts geändert.';return}

  // 3. Übernehmen – vorher Zwischenstand merken, damit „Rückgängig“ funktioniert
  snapshot();
  state={items:backup.items.map(cleanItem)};
  renderAll();
  save();
  info.textContent=`${n} Posten aus „${file.name}“ geladen. Oben auf „Rückgängig“ tippen, um den vorherigen Stand zurückzuholen.`;
});

/* Ansichten: Eingeben oder Optimieren.
   Die Adresse endet auf #optimieren, wenn man den Button drückt –
   so funktioniert auch die Zurück-Taste vom Browser/iPhone. */
const VIEWS=['erfassen','optimieren'];
function route(){
  const wanted=location.hash.slice(1);                 // "#optimieren" → "optimieren"
  const v=VIEWS.includes(wanted)?wanted:'erfassen';    // alles andere → Eingeben
  VIEWS.forEach(name=>$('v-'+name).hidden=name!==v);   // nur die gewählte Ansicht zeigen
  window.scrollTo(0,0);                                // neue Ansicht von oben zeigen
}
window.addEventListener('hashchange',route);route();

/* Speichern: nur im Browser auf diesem Gerät (localStorage).
   Kein Server, kein Konto – niemand außer dir sieht die Daten.
   Der Schlüssel bleibt "fixkosten-v1", damit schon gespeicherte Daten erhalten bleiben. */
const KEY='fixkosten-v1';
// Oben neben dem Namen erscheint nur etwas, wenn das Speichern NICHT klappt
const setS=t=>$('saveState').textContent=t;

// Wird nach jeder Änderung aufgerufen und schreibt alles sofort in den Browser-Speicher.
function save(){
  try{
    localStorage.setItem(KEY,JSON.stringify(state));
    setS(''); // alles gut → kein Hinweis nötig
  }catch(err){
    // z. B. privater Modus in Safari oder Speicher voll
    setS('Speichern nicht möglich');
  }
}

// Wird einmal beim Start aufgerufen und holt die gespeicherten Daten zurück.
function load(){
  try{
    const saved=JSON.parse(localStorage.getItem(KEY)||'null');
    if(saved&&Array.isArray(saved.items))state={items:saved.items};
    setS(''); // alles gut → kein Hinweis nötig
  }catch(err){
    setS('Speichern nicht möglich');
  }
}

load();
renderAll();
}
