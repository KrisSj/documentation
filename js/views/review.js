// Sidan "Att se över" med markerade artiklar.
import {A, P} from '../data.js';
import {$, byId, esc, fmt, setP} from '../util.js';
import {authUI, toast} from '../ui.js';
import {rvWhen} from './article.js';

export let rp='';
export function reviewView(fresh){
  setP(null);if(fresh)rp='';
  const all=A.filter(a=>a.review).sort((x,y)=>(x.review.date+x.review.time).localeCompare(y.review.date+y.review.time));
  const cnt=k=>all.filter(a=>a.p==k).length;
  if(rp&&!cnt(rp))rp='';
  const shown=rp?all.filter(a=>a.p==rp):all;
  $('#app').innerHTML=`<div class="band plain"><div class="wrap"><h1>Att se över</h1><p>Artiklar som någon har markerat som inaktuella. Äldst markerade först.</p></div></div>
  <div class="wrap below" style="padding-bottom:56px"><div class="bar"><span class="cnt">${shown.length} artikl${shown.length==1?'':'ar'}${rp?` i ${P[rp].name}`:''}</span></div>
  <div class="pf" role="group" aria-label="Filtrera på del"><button class="pfb all${rp?'':' on'}" data-k="" aria-pressed="${!rp}">Alla <small>${all.length}</small></button>${Object.keys(P).map(k=>`<button class="pfb${rp==k?' on':''}" data-k="${k}" aria-pressed="${rp==k}" style="--c:${P[k].c};--on:${P[k].on}"${cnt(k)?'':' disabled'}>${P[k].name} <small>${cnt(k)}</small></button>`).join('')}</div>
  ${shown.length?`<ul class="rvlist">${shown.map(a=>`<li><div><div class="t"><span class="pb" style="--c:${P[a.p].c};--on:${P[a.p].on}">${P[a.p].name}</span><a href="#artikel-${a.id}">${esc(a.title)}</a></div>${a.review.note?`<p class="why">${esc(a.review.note)}</p>`:''}<div class="m">Markerad ${rvWhen(a.review)} · senast uppdaterad ${fmt(a.date)}</div></div>
  <div class="act"><a class="btn small" href="#artikel-${a.id}" style="text-decoration:none;display:inline-flex;align-items:center">Öppna</a><button class="btn small rvdone" data-id="${a.id}">Markera som översedd</button></div></li>`).join('')}</ul>`:'<p class="empty">Inget att se över just nu.</p>'}</div>`;
  document.querySelectorAll('.pfb').forEach(b=>b.onclick=()=>{rp=rp==b.dataset.k?'':b.dataset.k;reviewView()});
  document.querySelectorAll('.rvdone').forEach(b=>b.onclick=()=>{const a=byId(b.dataset.id);if(a)a.review=null;reviewView();authUI();toast('Markeringen är borttagen')});
}
