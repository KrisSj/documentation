// Artikelsidan, liknande artiklar och markering för översyn.
import {A, FI, LT, P, TYPER} from '../data.js';
import {st} from '../state.js';
import {$, back, byDate, byId, chip, esc, fmt, kb, now, rel, safeUrl, setP, today} from '../util.js';
import {authUI, closeD, dlg, needLogin, showD, toast, user} from '../ui.js';
import {render} from '../main.js';
import {editor} from '../editor.js';
import {bindVotes, voteHtml} from '../votes.js';

export function md(b,files){
  let h='',list=null;
  const close=()=>{if(list){h+=`</${list}>`;list=null}};
  for(const raw of b.split('\n')){
    const l=raw.trim();let m;
    if(!l){close();continue}
    if(m=l.match(/^\[bild:\s*(.+?)\]$/)){close();const f=(files||[]).find(x=>x.name==m[1].trim()&&/^image\//.test(x.type));h+=f?`<figure><img src="${esc(f.url)}" alt="${esc(f.name)}"><figcaption>${esc(f.name)}</figcaption></figure>`:`<p style="color:var(--mut)">[Bild saknas: ${esc(m[1])}]</p>`}
    else if(m=l.match(/^###\s*(.*)/)){close();h+=`<h3>${esc(m[1])}</h3>`}
    else if(m=l.match(/^\d+\.\s+(.*)/)){if(list!='ol'){close();h+='<ol>';list='ol'}h+=`<li>${esc(m[1])}</li>`}
    else if(m=l.match(/^[-*]\s+(.*)/)){if(list!='ul'){close();h+='<ul>';list='ul'}h+=`<li>${esc(m[1])}</li>`}
    else{close();h+=`<p>${esc(l)}</p>`}
  }
  close();return h;
}

export function linkHtml(l){
  const t=LT[l.type]||LT.ext;
  if(l.type=='art'){const x=byId(l.ref);if(!x)return '';return `<li><a class="lk" href="#artikel-${x.id}" style="--lc:${t.c}"><span class="li">${t.i}</span><span><b>${esc(x.title)}</b><small>${t.n} · ${P[x.p].name}</small></span></a></li>`}
  const u=safeUrl(l.url);let host='';try{host=u?new URL(u).host:''}catch(e){}
  const inner=`<span class="li">${t.i}</span><span><b>${esc(l.label||host||'Länk')}</b><small>${t.n}${host?' · '+esc(host):''}</small></span>`;
  return `<li>${u?`<a class="lk" href="${esc(u)}" target="_blank" rel="noopener" style="--lc:${t.c}">${inner}</a>`:`<div class="lk" style="--lc:${t.c}">${inner}</div>`}</li>`;
}
export function filesHtml(fs){
  const im=fs.filter(f=>/^image\//.test(f.type)),ot=fs.filter(f=>!/^image\//.test(f.type));
  return (im.length?`<div class="thumbs">${im.map(f=>`<button class="th" data-f="${esc(f.id)}"><img src="${esc(f.url)}" alt=""><span>${esc(f.name)}</span></button>`).join('')}</div>`:'')+
    ot.map(f=>`<a class="fr" href="${esc(f.url)}" download="${esc(f.name)}">${FI}<b>${esc(f.name)}</b><small>${kb(f.size)}</small></a>`).join('');
}

export function article(a,keep){
  const p=P[a.p];setP(a.p);
  const v=a.versions[a.versions.length-1];
  $('#app').innerHTML=`<div class="wrap art"><article>
    ${back(a.p)}
    <div class="chips">${a.tags.map(t=>`<a href="#${a.p}" data-t="${esc(t)}" class="tl" style="text-decoration:none">${chip(t)}</a>`).join('')}</div>
    <h1>${esc(a.title)}</h1>
    <div class="am">Senast uppdaterad ${fmt(a.date)}</div>
    ${a.review?`<div class="rvb" role="note"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.5v.01"/></svg><div><b>Behöver ses över</b> · markerad ${rvWhen(a.review)}${a.review.note?`<br><span>${esc(a.review.note)}</span>`:''}</div>${user?'<button class="btn small" id="rvok">Markera som översedd</button>':''}</div>`:''}
    <div class="body">${md(a.body,a.files)}</div>
    ${a.links.length?`<section class="sub"><h2>Relaterat</h2><ul class="links">${a.links.map(linkHtml).join('')}</ul></section>`:''}
    ${a.files.length?`<section class="sub"><h2>Bilagor (${a.files.length})</h2>${filesHtml(a.files)}</section>`:''}
    ${simHtml(a)}
    <section class="cm"><h2>Kommentarer (${a.comments.length})</h2>
      ${a.comments.map(c=>`<div class="c"><div class="av" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h16v11H9l-5 4z"/></svg></div><div><div class="who">Kommentar<span>${rel(c.date)}</span></div><p>${esc(c.t)}</p></div></div>`).join('')||'<p style="color:var(--mut)">Inga kommentarer än.</p>'}
      <div class="f" style="margin-top:12px"><label for="ct">Lägg till information</label><textarea id="ct" rows="3" placeholder="Något som saknas eller har ändrats?"></textarea></div>
      <div class="acts" style="justify-content:flex-start;margin-top:10px"><button class="btn pri" id="cb">Kommentera</button></div>
    </section></article>
    <aside class="box"><button class="btn pri" id="ed">Redigera artikel</button><a class="btn" href="#${a.p}" style="text-align:center;text-decoration:none">Tillbaka till ${p.name}</a>
    <div style="color:var(--mut);font-size:14px">${a.comments.length} kommentar${a.comments.length==1?'':'er'} · ${a.files.length} bilag${a.files.length==1?'a':'or'} · ${a.links.length} länk${a.links.length==1?'':'ar'}</div>
    <button class="btn" id="rvm">${a.review?'Ändra markering':'Markera för översyn'}</button>
    ${user?`<div class="ver"><b>Version ${v.n}</b> · ändrad ${rel(v.date)} ${esc(v.time)}</div><a class="btn" href="#historik-${a.id}" style="text-align:center;text-decoration:none">Versionshistorik</a>`:''}
    ${voteHtml(a)}
    </aside></div>`;
  document.querySelectorAll('.tl').forEach(l=>l.onclick=e=>{e.preventDefault();Object.assign(st,{q:'',tags:[l.dataset.t],sort:'date'});history.pushState(null,'','#'+a.p);render(true)});
  document.querySelectorAll('.th').forEach(b=>b.onclick=()=>{const f=a.files.find(x=>x.id==b.dataset.f);if(!f)return;dlg.className='dlg wide';dlg.innerHTML=`<h2 style="overflow-wrap:anywhere">${esc(f.name)}</h2><img class="big" src="${esc(f.url)}" alt="${esc(f.name)}"><div class="acts"><button class="btn" id="bx">Stäng</button></div>`;showD();$('#bx').onclick=closeD});
  bindVotes(a);
  $('#ed').onclick=()=>needLogin(()=>editor(a,a.p));
  $('#rvm').onclick=()=>needLogin(()=>markReview(a));
  if($('#rvok'))$('#rvok').onclick=()=>{a.review=null;article(a,true);authUI();toast('Markeringen är borttagen')};
  $('#cb').onclick=()=>{const t=$('#ct').value.trim();if(!t){$('#ct').focus();return}needLogin(()=>{a.comments.push({date:today(),t});article(a,true);toast('Kommentaren är tillagd')})};
  if(!keep)scrollTo(0,0);
}

export function rvWhen(r){const d=rel(r.date);return /^(idag|igår)$/.test(d)?d+' '+esc(r.time):d}
export function simHtml(a){
  const lk=new Set(a.links.filter(l=>l.type=='art').map(l=>l.ref));
  const sc=A.filter(x=>x.id!=a.id).map(x=>{let n=0;for(const t of x.tags)if(a.tags.includes(t))n+=TYPER.includes(t)?1:2;if(x.p==a.p)n+=1;if(lk.has(x.id))n+=3;return [n,x]}).filter(([n])=>n>=2).sort((u,w)=>w[0]-u[0]||byDate(u[1],w[1])).slice(0,4);
  if(!sc.length)return '';
  return `<section class="sub"><h2>Liknande artiklar</h2><ul class="sim">${sc.map(([,x])=>`<li><a href="#artikel-${x.id}"><span class="pb" style="--c:${P[x.p].c};--on:${P[x.p].on}">${P[x.p].name}</span><span class="tt">${esc(x.title)}</span>${x.review?'<span class="chip rvtag">Ses över</span>':''}<small>${rel(x.date)}</small></a></li>`).join('')}</ul></section>`;
}
export function markReview(a){
  dlg.className='dlg';
  dlg.innerHTML=`<h2>${a.review?'Ändra markering':'Markera för översyn'}</h2><p style="margin:0;color:var(--mut)">Artikeln visas på sidan "Att se över" och får en gul markering tills någon har uppdaterat den.</p>
  <div class="f"><label for="rn">Vad behöver ses över? <span style="font-weight:400;color:var(--mut)">(valfritt)</span></label><textarea id="rn" rows="3" placeholder="t.ex. Menyvalen har bytt namn i senaste versionen">${a.review?esc(a.review.note||''):''}</textarea></div>
  <div class="acts">${a.review?'<button class="btn" id="rvx" style="margin-right:auto">Ta bort markering</button>':''}<button class="btn" id="rva">Avbryt</button><button class="btn pri" id="rvs">${a.review?'Spara':'Markera'}</button></div>`;
  showD();$('#rn').focus();
  $('#rva').onclick=closeD;
  if($('#rvx'))$('#rvx').onclick=()=>{a.review=null;closeD();article(a,true);authUI();toast('Markeringen är borttagen')};
  $('#rvs').onclick=()=>{a.review={date:today(),time:now(),note:$('#rn').value.trim()};closeD();article(a,true);authUI();toast('Artikeln är markerad för översyn')};
}
