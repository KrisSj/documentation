// Redigera och skapa artiklar: rubrik, taggar, text, länkar och bilagor.
import {A, FI, LT, P, add, clone, snap} from './data.js';
import {$, esc, kb, now, today} from './util.js';
import {closeD, dlg, showD, toast} from './ui.js';
import {render} from './main.js';

export const MAXF=5*1048576;
export function editor(a,k,pre={}){
  const tags=[...new Set(A.filter(x=>x.p==k).flatMap(x=>x.tags))];
  let ls=a?clone(a.links):[],fs=a?a.files.map(f=>({...f})):[];
  dlg.className='dlg wide';
  dlg.innerHTML=`<h2>${a?'Redigera artikel':'Ny artikel i '+P[k].name}</h2>
  <div class="f"><label for="et">Rubrik</label><input id="et" value="${a?esc(a.title):esc(pre.title||'')}" placeholder="Beskriv problemet som man söker på det"></div>
  <div class="f"><label for="eg">Taggar</label><input id="eg" list="tl" value="${a?esc(a.tags.join(', ')):''}" placeholder="Felsökning, Inloggning"><datalist id="tl">${tags.map(t=>`<option value="${esc(t)}">`).join('')}</datalist>
  <small>Separera med komma. Befintliga: ${tags.map(esc).join(', ')}</small></div>
  <div class="f"><label for="eb">Innehåll</label><textarea id="eb" rows="10">${a?esc(a.body):'Kort beskrivning av problemet.\n### Lösning\n1. Första steget\n2. Andra steget'}</textarea>
  <small>### ger en underrubrik, 1. en numrerad lista, - en punktlista. Klistra in en bild direkt i texten med Ctrl+V.</small></div>
  <div class="f"><label>Bilder och bilagor</label><label class="drop" id="dz"><input type="file" id="fi" multiple hidden>Dra filer hit eller <u>välj filer</u><br><small>Högst 5 MB per fil i skissen</small></label><div id="fl"></div></div>
  <div class="f"><label>Relaterade länkar</label><div id="ll" style="display:grid;gap:8px"></div><div><button type="button" class="btn small" id="la">+ Lägg till länk</button></div></div>
  ${a&&a.review?`<label class="ck"><input type="checkbox" id="rc" checked> Artikeln är översedd, ta bort markeringen "Behöver ses över"</label>`:''}
  <div class="f"><label for="en">Vad ändrades? <span style="font-weight:400;color:var(--mut)">(valfritt, syns i versionshistoriken)</span></label><input id="en" placeholder="t.ex. Lade till steg för låst konto"></div>
  <div class="acts"><button class="btn" id="ex">Avbryt</button><button class="btn pri" id="es">Spara</button></div>`;
  showD();$('#et').focus();
  const arts=A.filter(x=>!a||x.id!=a.id).sort((x,y)=>(x.p+x.title).localeCompare(y.p+y.title,'sv'));
  const readLinks=()=>{ls=[...document.querySelectorAll('.lrow')].map((r,i)=>{
    const type=r.querySelector('.lt').value,u=r.querySelector('.lu'),old=ls[i]||{};
    const isSel=u&&u.tagName=='SELECT';
    const label=r.querySelector('.lb')?r.querySelector('.lb').value.trim():(old.label||'');
    const url=u&&!isSel?u.value.trim():(old.url||'');
    const ref=isSel?(+u.value||null):(old.ref||null);
    return type=='art'?{type,ref,label,url}:{type,label,url,ref};
  })};
  const drawLinks=()=>{
    $('#ll').innerHTML=ls.map((l,i)=>`<div class="lrow" data-i="${i}"><select class="lt" aria-label="Typ av länk">${Object.entries(LT).map(([t,x])=>`<option value="${t}"${l.type==t?' selected':''}>${x.n}</option>`).join('')}</select>
      ${l.type=='art'?`<select class="lu" aria-label="Artikel" style="grid-column:span 2"><option value="">Välj artikel…</option>${arts.map(x=>`<option value="${x.id}"${l.ref==x.id?' selected':''}>${P[x.p].name}: ${esc(x.title)}</option>`).join('')}</select>`
      :`<input class="lb" aria-label="Etikett" placeholder="${esc(LT[l.type].ph)}" value="${esc(l.label||'')}"><input class="lu" type="url" aria-label="Adress" placeholder="https://…" value="${esc(l.url||'')}">`}
      <button type="button" class="x" aria-label="Ta bort länk">×</button></div>`).join('')||'<small style="color:var(--mut)">Inga länkar än.</small>';
    document.querySelectorAll('.lrow .lt').forEach(s=>s.onchange=()=>{readLinks();drawLinks()});
    document.querySelectorAll('.lrow .x').forEach(b=>b.onclick=()=>{readLinks();ls.splice(+b.closest('.lrow').dataset.i,1);drawLinks()});
  };
  const insertAt=t=>{const ta=$('#eb'),s=ta.selectionStart??ta.value.length,e=ta.selectionEnd??s;const pre=ta.value.slice(0,s),post=ta.value.slice(e);const ins=(pre&&!pre.endsWith('\n')?'\n':'')+t+'\n';ta.value=pre+ins+post;ta.focus();ta.selectionStart=ta.selectionEnd=pre.length+ins.length};
  const uniq=n=>{if(!fs.some(f=>f.name==n))return n;const m=n.match(/^(.*?)(\.[^.]*)?$/);let i=2;while(fs.some(f=>f.name==`${m[1]} (${i})${m[2]||''}`))i++;return `${m[1]} (${i})${m[2]||''}`};
  const drawFiles=()=>{
    $('#fl').innerHTML=fs.map((f,i)=>`<div class="ef">${/^image\//.test(f.type)?`<img src="${esc(f.url)}" alt="">`:`<span class="ic">${FI}</span>`}<span>${esc(f.name)} <small style="color:var(--mut)">${kb(f.size)}</small></span>
      ${/^image\//.test(f.type)?`<button type="button" class="btn small ins" data-i="${i}">Infoga i texten</button>`:''}<button type="button" class="x rm" data-i="${i}" aria-label="Ta bort ${esc(f.name)}">×</button></div>`).join('');
    document.querySelectorAll('#fl .ins').forEach(b=>b.onclick=()=>insertAt(`[bild: ${fs[+b.dataset.i].name}]`));
    document.querySelectorAll('#fl .rm').forEach(b=>b.onclick=()=>{fs.splice(+b.dataset.i,1);drawFiles()});
  };
  const addFiles=(list,insert)=>{for(const file of list){
    if(file.size>MAXF){toast(`${file.name} är större än 5 MB`);continue}
    const r=new FileReader();r.onload=()=>{const name=uniq(file.name||'inklistrad-bild.png');fs.push({id:'f'+Date.now()+Math.random().toString(36).slice(2,6),name,type:file.type||'application/octet-stream',size:file.size,url:r.result});drawFiles();if(insert&&/^image\//.test(file.type))insertAt(`[bild: ${name}]`)};r.readAsDataURL(file)}};
  $('#fi').onchange=e=>{addFiles([...e.target.files]);e.target.value=''};
  const dz=$('#dz');
  dz.ondragover=e=>{e.preventDefault();dz.classList.add('over')};dz.ondragleave=()=>dz.classList.remove('over');
  dz.ondrop=e=>{e.preventDefault();dz.classList.remove('over');addFiles([...e.dataTransfer.files])};
  $('#eb').addEventListener('paste',e=>{const im=[...(e.clipboardData?.files||[])].filter(f=>/^image\//.test(f.type));if(im.length){e.preventDefault();addFiles(im,true)}});
  $('#la').onclick=()=>{readLinks();ls.push({type:'dev',label:'',url:''});drawLinks();const r=document.querySelectorAll('.lrow');r[r.length-1]?.querySelector('.lb,.lu')?.focus()};
  drawLinks();drawFiles();
  $('#ex').onclick=closeD;
  $('#es').onclick=()=>{
    const t=$('#et').value.trim();if(!t){$('#et').focus();return}
    readLinks();
    const links=ls.filter(l=>l.type=='art'?l.ref:(l.label||l.url));
    const tg=[...new Set($('#eg').value.split(',').map(x=>x.trim()).filter(Boolean))];
    const note=$('#en').value.trim();
    const clearRv=a&&a.review&&$('#rc')&&$('#rc').checked;
    const body=$('#eb').value.replace(/\s+$/,'');
    if(a){Object.assign(a,{title:t,tags:tg,body,links,files:fs,date:today(),time:now()});snap(a,note||'Ändrad');if(clearRv)a.review=null}
    else{a=add(k,t,tg,today(),body,{time:now(),l:links,f:fs,note:note||'Skapad'});pre.onSave&&pre.onSave(a)}
    closeD();toast(`Sparad som version ${a.versions.length}`);
    if(location.hash=='#artikel-'+a.id)render(true);else location.hash='artikel-'+a.id;
  };
}
