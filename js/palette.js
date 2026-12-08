// Snabbsök: Ctrl+K (⌘K på Mac) eller / öppnar en sökruta ovanpå sidan, var man än är.
import {A, P, TYPER} from './data.js';
import {$, esc, hl, match, snip, rel, byDate, byId, MIN, icon} from './util.js';
import {user, needLogin} from './ui.js';
import {editor} from './editor.js';

const mac=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent);
const recent=[];
const LIMIT=8;
let open=false,items=[],sel=0,back=null;

const notePage=()=>{const m=location.hash.match(/^#artikel-(\d+)$/);if(!m)return;const id=+m[1];const i=recent.indexOf(id);if(i>=0)recent.splice(i,1);recent.unshift(id);recent.length=Math.min(recent.length,5)};
addEventListener('hashchange',notePage);notePage();

const pb=k=>`<span class="pb" style="--c:${P[k].c};--on:${P[k].on}">${P[k].name}</span>`;
const go=h=>()=>{location.hash=h};
function commands(){
  const c=[{label:'Startsidan',hint:'Gå till',run:go('start')},
    ...Object.keys(P).map(k=>({label:P[k].name,hint:'Gå till',dot:k,run:go(k)}))];
  c.push({label:document.documentElement.dataset.theme=='dark'||(!document.documentElement.dataset.theme&&matchMedia('(prefers-color-scheme: dark)').matches)?'Ljust läge':'Mörkt läge',hint:'Byt tema',run:()=>window.toggleTheme()});
  if(user)c.push({label:'Förslag',hint:'Gå till',run:go('forslag')},{label:'Att se över',hint:'Gå till',run:go('oversyn')});
  for(const k of Object.keys(P))c.push({label:`Ny artikel i ${P[k].name}`,hint:'Skapa',dot:k,run:()=>needLogin(()=>editor(null,k))});
  return c;
}
function build(q){
  const t=q.trim().toLowerCase();
  let arts,head;
  if(!t){arts=recent.map(byId).filter(Boolean);head='Senast visade'}
  else if(t.length<MIN){arts=A.filter(a=>a.title.toLowerCase().includes(t)).sort(byDate);head='Artiklar'}
  else{arts=A.filter(a=>match(a,q)).sort(byDate);head='Artiklar'}
  const cmd=commands().filter(c=>!t||c.label.toLowerCase().includes(t)).slice(0,t?6:5);
  const list=[];
  if(arts.length)list.push({group:head,count:arts.length>LIMIT?`${LIMIT} av ${arts.length}`:''},...arts.slice(0,LIMIT).map(a=>({art:a,run:go('artikel-'+a.id)})));
  if(cmd.length)list.push({group:t?'Kommandon':'Gå till'},...cmd);
  return list;
}
function row(it,i){
  if(it.group)return `<li class="pg" role="presentation">${it.group}${it.count?`<small>${it.count}</small>`:''}</li>`;
  const q=$('#pq').value,eq=q.trim().length>=MIN?q:'';
  if(it.art){const a=it.art,typ=a.tags.find(x=>TYPER.includes(x));
    return `<li class="po" id="po-${i}" role="option" aria-selected="${i==sel}" data-i="${i}"><span class="pt">${pb(a.p)}<b>${hl(a.title,q.trim().length?q.trim():'')}</b>${a.review?'<span class="chip rvtag">Ses över</span>':''}<span class="pw">${typ?esc(typ)+' · ':''}${rel(a.date)}</span></span>${eq?`<span class="ps">${hl(snip(a,eq),eq)}</span>`:''}</li>`}
  return `<li class="po pc" id="po-${i}" role="option" aria-selected="${i==sel}" data-i="${i}"><span class="pt">${it.dot?`<span class="pd" style="--c:${P[it.dot].c}"></span>`:'<span class="pd home"></span>'}<b>${esc(it.label)}</b><span class="pw">${it.hint}</span></span></li>`;
}
function draw(){
  items=build($('#pq').value);
  const sels=items.map((x,i)=>x.group?-1:i).filter(i=>i>=0);
  if(!sels.includes(sel))sel=sels[0]??-1;
  $('#pl').innerHTML=items.length?items.map(row).join(''):`<li class="pe">Inga träffar på "${esc($('#pq').value)}".</li>`;
  $('#pq').setAttribute('aria-activedescendant',sel>=0?'po-'+sel:'');
  $('#pl .po[aria-selected="true"]')?.scrollIntoView({block:'nearest'});
}
function move(d){const sels=items.map((x,i)=>x.group?-1:i).filter(i=>i>=0);if(!sels.length)return;const j=sels.indexOf(sel);sel=sels[(j+d+sels.length)%sels.length];draw()}
function choose(i){const it=items[i];if(!it||it.group)return;close();it.run()}
export function openPalette(){
  if(open)return;if($('#ov').classList.contains('open'))return;
  open=true;back=document.activeElement;sel=0;
  const el=document.createElement('div');el.className='pal';el.id='pal';
  el.innerHTML=`<div class="pbox" role="dialog" aria-modal="true" aria-label="Snabbsök"><div class="pin">${icon}<input id="pq" type="search" role="combobox" aria-expanded="true" aria-controls="pl" aria-autocomplete="list" placeholder="Sök artiklar eller gå till…" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>
  <ul class="pl" id="pl" role="listbox" aria-label="Träffar"></ul>
  <div class="pf2"><span><kbd>↑</kbd><kbd>↓</kbd> välj</span><span><kbd>Enter</kbd> öppna</span><span><kbd>Esc</kbd> stäng</span><span class="sp"></span><span>${mac?'⌘K':'Ctrl K'} öppnar var du än är</span></div></div>`;
  document.body.append(el);
  const pq=$('#pq');pq.focus();draw();
  pq.addEventListener('input',()=>{sel=0;draw()});
  pq.addEventListener('keydown',e=>{
    if(e.key=='ArrowDown'){e.preventDefault();move(1)}
    else if(e.key=='ArrowUp'){e.preventDefault();move(-1)}
    else if(e.key=='Enter'){e.preventDefault();choose(sel)}
    else if(e.key=='Escape'){e.preventDefault();e.stopPropagation();close(true)}
  });
  el.addEventListener('mousedown',e=>{if(e.target==el){e.preventDefault();close(true)}});
  $('#pl').addEventListener('mousemove',e=>{const o=e.target.closest('.po');if(o&&+o.dataset.i!=sel){sel=+o.dataset.i;$('#pl').querySelectorAll('.po').forEach(x=>x.setAttribute('aria-selected',x==o));pq.setAttribute('aria-activedescendant',o.id)}});
  $('#pl').addEventListener('click',e=>{const o=e.target.closest('.po');if(o)choose(+o.dataset.i)});
}
function close(restore){
  if(!open)return;open=false;$('#pal')?.remove();
  if(restore&&back&&document.contains(back))back.focus();
}
addEventListener('keydown',e=>{
  const typing=/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)||document.activeElement?.isContentEditable;
  if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()=='k'){e.preventDefault();open?close(true):openPalette()}
  else if(e.key=='/'&&!typing&&!open&&!e.ctrlKey&&!e.metaKey){e.preventDefault();openPalette()}
});
