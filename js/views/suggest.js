// Förslag på artiklar: dialogen "Föreslå artikel" för besökare och sidan "Förslag" för inloggade.
import {F, P, addF} from '../data.js';
import {$, esc, now, rel, setP, today} from '../util.js';
import {authUI, closeD, dlg, showD, toast} from '../ui.js';
import {editor} from '../editor.js';

export function suggestDlg(k){
  dlg.className='dlg';
  dlg.innerHTML=`<h2>Föreslå artikel</h2><p style="margin:0;color:var(--mut)">Saknar du en artikel eller en beskrivning av en funktion? Tipsa oss, så tittar supporten på det.</p>
  <form id="sf" style="display:grid;gap:14px">
  <div class="f"><label for="sp">Del</label><select id="sp">${Object.keys(P).map(x=>`<option value="${x}"${x==k?' selected':''}>${P[x].name}</option>`).join('')}</select></div>
  <div class="f"><label for="st">Vad saknas?</label><input id="st" required maxlength="120" placeholder="T.ex. Så flyttar man en bokning"></div>
  <div class="f"><label for="sd">Beskriv gärna mer <span style="font-weight:400;color:var(--mut)">(valfritt)</span></label><textarea id="sd" rows="4" placeholder="Vad försökte du göra, och vad behöver artikeln förklara?"></textarea></div>
  <div class="f"><label for="sn">Ditt namn <span style="font-weight:400;color:var(--mut)">(valfritt)</span></label><input id="sn" autocomplete="name"></div>
  <div class="acts"><button type="button" class="btn" id="sx">Avbryt</button><button class="btn pri">Skicka förslag</button></div></form>`;
  showD();$('#st').focus();
  $('#sx').onclick=closeD;
  $('#sf').onsubmit=e=>{e.preventDefault();const t=$('#st').value.trim();if(!t){$('#st').focus();return}
    addF($('#sp').value,t,$('#sd').value.trim(),$('#sn').value.trim(),today(),now());closeD();authUI();toast('Tack! Förslaget är skickat.')};
}

export let fp='';
export function suggestView(fresh){
  setP(null);if(fresh)fp='';
  const all=[...F].sort((x,y)=>(y.date+y.time).localeCompare(x.date+x.time));
  const cnt=k=>all.filter(f=>f.p==k).length;
  if(fp&&!cnt(fp))fp='';
  const shown=fp?all.filter(f=>f.p==fp):all;
  $('#app').innerHTML=`<div class="band plain"><div class="wrap"><h1>Förslag</h1><p>Artiklar och funktioner som besökare saknar. Nyast först.</p></div></div>
  <div class="wrap below" style="padding-bottom:56px"><div class="bar"><span class="cnt">${shown.length} förslag${fp?` i ${P[fp].name}`:''}</span></div>
  <div class="pf" role="group" aria-label="Filtrera på del"><button class="pfb all${fp?'':' on'}" data-k="" aria-pressed="${!fp}">Alla <small>${all.length}</small></button>${Object.keys(P).map(k=>`<button class="pfb${fp==k?' on':''}" data-k="${k}" aria-pressed="${fp==k}" style="--c:${P[k].c};--on:${P[k].on}"${cnt(k)?'':' disabled'}>${P[k].name} <small>${cnt(k)}</small></button>`).join('')}</div>
  ${shown.length?`<ul class="rvlist sglist">${shown.map(f=>`<li><div><div class="t"><span class="pb" style="--c:${P[f.p].c};--on:${P[f.p].on}">${P[f.p].name}</span><b style="font-size:17px">${esc(f.title)}</b></div>${f.text?`<p class="txt">${esc(f.text)}</p>`:''}<div class="m">Föreslagen av ${f.name?esc(f.name):'Anonym'} · ${rel(f.date)}</div></div>
  <div class="act"><button class="btn small pri sgnew" data-id="${f.id}">Skapa artikel</button><button class="btn small sgdel" data-id="${f.id}">Ta bort</button></div></li>`).join('')}</ul>`:'<p class="empty">Inga förslag just nu.</p>'}</div>`;
  const drop=id=>{const i=F.findIndex(f=>f.id==id);if(i>=0)F.splice(i,1)};
  document.querySelectorAll('.pfb').forEach(b=>b.onclick=()=>{fp=fp==b.dataset.k?'':b.dataset.k;suggestView()});
  document.querySelectorAll('.sgdel').forEach(b=>b.onclick=()=>{drop(+b.dataset.id);suggestView();authUI();toast('Förslaget är borttaget')});
  document.querySelectorAll('.sgnew').forEach(b=>b.onclick=()=>{const f=F.find(x=>x.id==b.dataset.id);if(f)editor(null,f.p,{title:f.title,onSave:()=>drop(f.id)})});
}
