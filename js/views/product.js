// Produktsida med sökning, taggfilter och lista.
import {A, P, TYPER} from '../data.js';
import {st} from '../state.js';
import {$, byDate, eff, esc, hint, icon, match, resRow, setP} from '../util.js';
import {needLogin, user} from '../ui.js';
import {suggestDlg} from './suggest.js';
import {editor} from '../editor.js';
import {byTop} from '../votes.js';

const BUBBLE='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/><path d="M12 7.5a3 3 0 0 1 2.6 1.5"/></svg>';
export function product(k,roll){
  const p=P[k];setP(k);
  $('#app').innerHTML=`<div class="band${roll?' roll':''}"><div class="wrap"><h1>${p.name}</h1><p>${p.d}</p>
    <div class="search">${icon}<input id="ps" type="search" placeholder="Sök i ${p.name}: titel, innehåll eller tagg" aria-label="Sök i ${p.name}" value="${esc(st.q)}"></div><p class="hint" id="ph" aria-live="polite"></p></div></div>
    <div class="wrap prod"><aside class="side" id="side"></aside><section><div class="bar"><span class="cnt" id="cnt"></span><button class="clear" id="clr" hidden>Rensa filter</button><span class="sp"></span>
    <select id="sort" aria-label="Sortering"><option value="date">Senast uppdaterad</option><option value="top">Mest uppskattade</option><option value="az">A–Ö</option></select>
    ${user?'<button class="btn ptc" id="new">+ Ny artikel</button>':`<button class="btn ptc sug" id="sug">${BUBBLE}Föreslå artikel</button>`}</div><div id="res"></div></section></div>`;
  $('#sort').value=st.sort;
  const draw=()=>{
    const all=A.filter(a=>a.p==k);
    const q=eff(st.q);
    const base=all.filter(a=>match(a,q));
    const r=base.filter(a=>st.tags.every(t=>a.tags.includes(t))).sort(st.sort=='az'?(x,y)=>x.title.localeCompare(y.title,'sv'):st.sort=='top'?byTop:byDate);
    const tags=[...new Set(all.flatMap(a=>a.tags))];
    const grp=(n,l)=>l.length?`<h3>${n}</h3><div class="grp">${l.map(t=>`<button class="tag${st.tags.includes(t)?' on':''}" data-t="${esc(t)}" aria-pressed="${st.tags.includes(t)}"><span>${esc(t)}</span><small>${base.filter(a=>a.tags.includes(t)).length}</small></button>`).join('')}</div>`:'';
    $('#side').innerHTML=grp('Typ',TYPER.filter(t=>tags.includes(t)))+grp('Ämne',tags.filter(t=>!TYPER.includes(t)).sort((x,y)=>x.localeCompare(y,'sv')));
    $('#cnt').textContent=r.length+(r.length==1?' artikel':' artiklar');
    $('#clr').hidden=!(st.q||st.tags.length);
    $('#ph').textContent=hint(st.q);
    $('#res').innerHTML=r.length?`<ul class="list">${r.map(a=>resRow(a,q,false)).join('')}</ul>`:'<p class="empty">Inga artiklar matchar. Prova att ta bort en tagg eller ändra sökningen.</p>';
    $('#side').querySelectorAll('.tag').forEach(b=>b.onclick=()=>{const t=b.dataset.t;st.tags=st.tags.includes(t)?st.tags.filter(x=>x!=t):[...st.tags,t];draw()});
  };
  draw();
  $('#ps').addEventListener('input',e=>{st.q=e.target.value;draw()});
  $('#sort').onchange=e=>{st.sort=e.target.value;draw()};
  $('#clr').onclick=()=>{st.q='';st.tags=[];$('#ps').value='';draw()};
  if(user)$('#new').onclick=()=>needLogin(()=>editor(null,k));else $('#sug').onclick=()=>suggestDlg(k);
}
