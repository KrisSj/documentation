// Startsidan med rutor och den gemensamma sökningen.
import {A, P} from '../data.js';
import {byTop} from '../votes.js';
import {$, byCreated, byDate, created, eff, esc, hint, icon, match, miniRow, pd, rel, resRow, setP, today} from '../util.js';

export let gq='',gp='',gs='date';
export function start(from){
  setP(null);
  const tiles=Object.entries(P).map(([k,p])=>{const l=A.filter(a=>a.p==k).sort(byDate);return `<a class="tile" href="#${k}" style="--c:${p.c};--on:${p.on};--ts:${p.on=='#fff'?'0 1px 2px rgba(0,0,0,.18)':'none'}">
    <b>${p.name}</b><div><div class="n">${l.length}<span>artiklar</span></div><div class="meta">Senast uppdaterad<br><span class="nw">${l.length?rel(l[0].date):'aldrig'}</span></div><div class="go">Öppna ${p.name} →</div></div></a>`}).join('');
  $('#app').innerHTML=`<div class="band plain${from?' unroll':''}"${from?` style="--uc:${P[from].c}"`:''}><div class="wrap"><h1>Supportdokumentation</h1><p>Sök i alla delar, eller välj en nedan.</p>
    <div class="search">${icon}<input id="gs" type="search" placeholder="Sök i alla delar" aria-label="Sök i alla delar" value="${esc(gq)}"></div><p class="hint" id="gh" aria-live="polite"></p></div></div>
    <div class="wrap"><div id="gres" class="below"></div></div>`;
  const draw=()=>{
    const q=eff(gq);$('#gh').textContent=hint(gq);
    if(!q){
      const week=d=>(pd(today())-pd(d))/864e5<7;
      const upd=[...A].sort(byDate),nyss=[...A].sort(byCreated);
      const n1=upd.filter(a=>week(a.date)).length,n2=nyss.filter(a=>week(created(a).date)).length;
      const box=(h,n,l,mode)=>`<section class="sec"><div class="sh"><h2>${h}</h2><span>${n} senaste veckan</span></div><ul class="list">${l.slice(0,5).map(a=>miniRow(a,mode)).join('')}</ul></section>`;
      $('#gres').innerHTML=`<div class="tiles">${tiles}</div><div class="duo">${box('Senast uppdaterat',n1,upd,'upd')}${box('Nyligt skapat',n2,nyss,'new')}</div>`;
    }else{
      const r=A.filter(a=>match(a,q)).sort(gs=='top'?byTop:gs=='az'?(x,y)=>x.title.localeCompare(y.title,'sv'):byDate);
      const cnt=k=>r.filter(a=>a.p==k).length;
      if(gp&&!cnt(gp))gp='';
      const shown=gp?r.filter(a=>a.p==gp):r;
      const pf=`<div class="pf" role="group" aria-label="Filtrera på del"><button class="pfb all${gp?'':' on'}" data-k="" aria-pressed="${!gp}">Alla <small>${r.length}</small></button>${Object.keys(P).map(k=>`<button class="pfb${gp==k?' on':''}" data-k="${k}" aria-pressed="${gp==k}" style="--c:${P[k].c};--on:${P[k].on}"${cnt(k)?'':' disabled'}>${P[k].name} <small>${cnt(k)}</small></button>`).join('')}</div>`;
      $('#gres').innerHTML=`<section class="sec" style="padding-top:0"><div class="bar"><span class="cnt">${shown.length} träff${shown.length==1?'':'ar'}${gp?` i ${P[gp].name}`:''}</span><span class="sp"></span><select id="gsort" aria-label="Sortering"><option value="date">Senast uppdaterad</option><option value="top">Mest uppskattade</option><option value="az">A–Ö</option></select></div>${pf}
      ${shown.length?`<ul class="list">${shown.map(a=>resRow(a,q,true)).join('')}</ul>`:`<p class="empty">Inga träffar på "${esc(q)}".</p>`}</section>`;
      $('#gsort').value=gs;$('#gsort').onchange=e=>{gs=e.target.value;draw();$('#gsort').focus()};
      $('#gres').querySelectorAll('.pfb').forEach(b=>b.onclick=()=>{gp=gp==b.dataset.k?'':b.dataset.k;draw()});
    }
  };
  draw();
  $('#gs').addEventListener('input',e=>{gq=e.target.value;draw()});
}
