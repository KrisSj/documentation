// Hjälpfunktioner: DOM, text, datum, sök och gemensamma bitar som produktfärg och listrader.
import {A, P, TYPER} from './data.js';
import {tally} from './votes.js';

export const $=s=>document.querySelector(s);
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const two=n=>String(n).padStart(2,'0');
export const today=()=>{const d=new Date();return d.getFullYear()+'-'+two(d.getMonth()+1)+'-'+two(d.getDate())};
export const now=()=>{const d=new Date();return two(d.getHours())+':'+two(d.getMinutes())};
export const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
export const MON=['jan','feb','mar','apr','maj','jun','jul','aug','sep','okt','nov','dec'];
export const fmt=s=>{const d=pd(s);return d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear()};
export const rel=s=>{const n=Math.round((pd(today())-pd(s))/864e5);return n<=0?'idag':n==1?'igår':n<7?'för '+n+' dagar sedan':fmt(s)};
export const kb=n=>n<1024?n+' B':n<1048576?Math.round(n/1024)+' kB':(n/1048576).toFixed(1).replace('.',',')+' MB';
export const plain=b=>b.replace(/^###\s*/gm,'').replace(/^\[bild:[^\]]*\]$/gm,'').replace(/\n+/g,' ');
export const safeUrl=u=>/^https?:\/\//i.test(u||'')?u:'';
export const hl=(t,q)=>{t=esc(t);if(!q)return t;const w=q.trim().split(/\s+/).filter(Boolean).map(x=>esc(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));return w.length?t.replace(new RegExp('('+w.join('|')+')','gi'),'<mark>$1</mark>'):t};
export const MIN=3;
export const eff=q=>q.trim().length>=MIN?q:'';
export const hint=q=>{const n=q.trim().length;return n&&n<MIN?`Skriv minst ${MIN} tecken för att söka.`:''};
export const hay=a=>(a.title+' '+a.body+' '+a.tags.join(' ')+' '+a.links.map(l=>l.label||'').join(' ')+' '+a.files.map(f=>f.name).join(' ')).toLowerCase();
export const match=(a,q)=>{if(!q.trim())return true;const h=hay(a);return q.toLowerCase().trim().split(/\s+/).every(w=>h.includes(w))};
export const snip=(a,q)=>{const t=plain(a.body);const w=q.trim().split(/\s+/)[0];let i=w?t.toLowerCase().indexOf(w.toLowerCase()):-1;const s=Math.max(0,i-50);return (s?'… ':'')+t.slice(s,s+150)+(t.length>s+150?' …':'')};
export const chip=t=>`<span class="chip${TYPER.includes(t)?' typ':''}">${esc(t)}</span>`;
export const byDate=(x,y)=>(y.date+y.time).localeCompare(x.date+x.time);
export const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
export const byId=id=>A.find(x=>x.id==id);
export const setP=p=>{const r=document.documentElement.style;r.setProperty('--p',p?P[p].c:'var(--blue)');r.setProperty('--pd',p?P[p].cd:'var(--blue-d)');r.setProperty('--on',p?P[p].on:'#fff');r.setProperty('--ts',p&&P[p].on=='#fff'?'0 1px 2px rgba(0,0,0,.18)':'none')};
export const back=k=>`<a class="back" href="#${k}">← ${P[k].name}</a>`;
export function resRow(a,q,showP){
  const up=tally(a).upp;
  const extra=[up?`<span class="tup" aria-label="${up} tumme upp"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10v11H4V10z"/><path d="M7 10l4-7c1.4 0 2.5 1.2 2.2 2.6L12.6 9H19a2 2 0 0 1 2 2.3l-1.4 7.5A2.6 2.6 0 0 1 17 21H7"/></svg>${up}</span>`:'',a.files.length?`${a.files.length} bilag${a.files.length==1?'a':'or'}`:'',a.links.length?`${a.links.length} länk${a.links.length==1?'':'ar'}`:''].filter(Boolean).join(' · ');
  return `<li><a class="row" href="#artikel-${a.id}"><span style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${showP?`<span class="pb" style="--c:${P[a.p].c};--on:${P[a.p].on}">${P[a.p].name}</span>`:''}<span class="tt">${hl(a.title,q)}</span></span>
  <span class="when">${rel(a.date)}</span><span class="ex">${hl(snip(a,q),q)}</span><span class="chips">${a.review?'<span class="chip rvtag">Ses över</span>':''}${a.tags.map(chip).join('')}${extra?`<span class="chip" style="background:none;border-color:transparent;color:var(--mut)">${extra}</span>`:''}</span></a></li>`;
}

// Kompakt rad för startsidans två listor. mode 'upd' visar version och ändringsnotering, 'new' visar ett utdrag.
export const created=a=>a.versions[0]||a;
export const byCreated=(x,y)=>{const a=created(x),b=created(y);return (b.date+b.time).localeCompare(a.date+a.time)};
const relS=s=>{const n=Math.round((pd(today())-pd(s))/864e5),d=pd(s);return n<=0?'idag':n==1?'igår':n<7?n+' dagar sedan':d.getDate()+' '+MON[d.getMonth()]+(d.getFullYear()==pd(today()).getFullYear()?'':' '+d.getFullYear())};
export function miniRow(a,mode){
  const typ=a.tags.find(t=>TYPER.includes(t)),last=a.versions[a.versions.length-1];
  const meta=mode=='upd'
    ?[typ&&esc(typ),`v${a.versions.length}`,last&&last.note&&`<i>${esc(last.note)}</i>`]
    :[typ&&esc(typ),esc(a.body.split('\n').filter(l=>l.trim()&&!/^(###|- |\d+\. |\[bild:)/.test(l.trim())).join(' '))];
  return `<li><a class="mini" href="#artikel-${a.id}"><span class="mt"><span class="pb" style="--c:${P[a.p].c};--on:${P[a.p].on}">${P[a.p].name}</span><span class="tt">${esc(a.title)}</span>${a.review?'<span class="chip rvtag">Ses över</span>':''}<span class="when">${relS(mode=='upd'?a.date:created(a).date)}</span></span><span class="mm">${meta.filter(Boolean).join('<span class="sep"> · </span>')}</span></a></li>`;
}
