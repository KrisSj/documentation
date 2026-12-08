// Versionshistorik med jämförelse och återställning.
import {P, clone, snap} from '../data.js';
import {$, back, byId, chip, esc, fmt, now, rel, setP, today} from '../util.js';
import {closeD, dlg, showD, toast} from '../ui.js';
import {linkHtml, md} from './article.js';

export function lcs(a,b){
  const n=a.length,m=b.length,d=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)d[i][j]=a[i]===b[j]?d[i+1][j+1]+1:Math.max(d[i+1][j],d[i][j+1]);
  const out=[];let i=0,j=0;
  while(i<n&&j<m){if(a[i]===b[j]){out.push(['same',a[i]]);i++;j++}else if(d[i+1][j]>=d[i][j+1])out.push(['del',a[i++]]);else out.push(['add',b[j++]])}
  while(i<n)out.push(['del',a[i++]]);while(j<m)out.push(['add',b[j++]]);
  return out;
}
export const lkKey=l=>l.type=='art'?(byId(l.ref)?.title||'artikel'):(l.label||l.url||'');
export function changes(o,v){
  const c=[];
  if(!o)return ['<li>Första versionen av artikeln.</li>'];
  if(o.title!==v.title)c.push(`<li>Rubrik: <del>${esc(o.title)}</del> → <ins>${esc(v.title)}</ins></li>`);
  const ta=v.tags.filter(t=>!o.tags.includes(t)),tr=o.tags.filter(t=>!v.tags.includes(t));
  if(ta.length||tr.length)c.push(`<li>Taggar: ${ta.map(t=>`<ins>+ ${esc(t)}</ins>`).join(' ')} ${tr.map(t=>`<del>${esc(t)}</del>`).join(' ')}</li>`);
  const ok=o.links.map(l=>l.type+':'+lkKey(l)),vk=v.links.map(l=>l.type+':'+lkKey(l));
  const la=v.links.filter((l,i)=>!ok.includes(vk[i])),lr=o.links.filter((l,i)=>!vk.includes(ok[i]));
  if(la.length||lr.length)c.push(`<li>Länkar: ${la.map(l=>`<ins>+ ${esc(lkKey(l))}</ins>`).join(', ')} ${lr.map(l=>`<del>${esc(lkKey(l))}</del>`).join(', ')}</li>`);
  const on=o.files.map(f=>f.name),vn=v.files.map(f=>f.name);
  const fa=vn.filter(x=>!on.includes(x)),fr=on.filter(x=>!vn.includes(x));
  if(fa.length||fr.length)c.push(`<li>Bilagor: ${fa.map(x=>`<ins>+ ${esc(x)}</ins>`).join(', ')} ${fr.map(x=>`<del>${esc(x)}</del>`).join(', ')}</li>`);
  return c;
}
export function historyView(a,sel){
  const p=P[a.p];setP(a.p);
  const vs=a.versions,cur=vs.length;
  sel=sel||cur;
  const v=vs[sel-1],o=vs[sel-2];
  const d=lcs(o?o.body.split('\n'):[],v.body.split('\n'));
  const ch=changes(o,v);
  const nChanged=d.filter(x=>x[0]!='same').length;
  $('#app').innerHTML=`<div class="wrap hist"><aside><a href="#artikel-${a.id}" class="clear" style="display:inline-block;margin-bottom:10px;text-decoration:none">← Tillbaka till artikeln</a>
    <h2>Versioner (${cur})</h2><ul class="vl">${[...vs].reverse().map(x=>`<li><button class="vb${x.n==sel?' on':''}" data-n="${x.n}" aria-pressed="${x.n==sel}"><b>Version ${x.n}${x.n==cur?'<span class="cur">Nuvarande</span>':''}</b><small>${rel(x.date)} ${esc(x.time)}</small><span>${esc(x.note||'Ingen notering')}</span></button></li>`).join('')}</ul></aside>
    <section>${back(a.p)}<h1 style="font-size:clamp(26px,3vw,34px);margin:0 0 6px">${esc(a.title)}</h1>
    <p class="am" style="margin:0 0 18px">Version ${v.n} · ${fmt(v.date)} ${esc(v.time)}${o?` · jämförs med version ${o.n}`:''}</p>
    <div class="bar" style="margin-bottom:16px">${v.n<cur?`<button class="btn pri" id="rs">Återställ version ${v.n}</button>`:''}<button class="btn" id="full">Visa hela versionen</button></div>
    ${ch.length?`<ul class="chg">${ch.join('')}</ul>`:''}
    <h2 style="font-size:17px">Text${o?` · ${nChanged} ändrade rader`:''}</h2>
    <div class="diff">${d.map(([t,l])=>`<div class="dl ${t}"><i>${t=='add'?'+':t=='del'?'−':''}</i><span>${esc(l)||' '}</span></div>`).join('')}</div></section></div>`;
  document.querySelectorAll('.vb').forEach(b=>b.onclick=()=>historyView(a,+b.dataset.n));
  $('#full').onclick=()=>{dlg.className='dlg wide';dlg.innerHTML=`<h2>Version ${v.n}: ${esc(v.title)}</h2><div class="chips">${v.tags.map(chip).join('')}</div><div class="body">${md(v.body,v.files)}</div>${v.links.length?`<h2 style="font-size:17px">Relaterat</h2><ul class="links">${v.links.map(linkHtml).join('')}</ul>`:''}<div class="acts"><button class="btn" id="bx">Stäng</button></div>`;showD();$('#bx').onclick=closeD};
  if($('#rs'))$('#rs').onclick=()=>{
    Object.assign(a,{title:v.title,tags:[...v.tags],body:v.body,links:clone(v.links),files:v.files.map(f=>({...f})),date:today(),time:now()});
    snap(a,`Återställd från version ${v.n}`);toast(`Version ${v.n} är återställd som version ${a.versions.length}`);historyView(a);
  };
}
