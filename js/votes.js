// Tumme upp/ner på artiklarna. Med den interna servern (server/server.js) räknas allas röster.
// Utan server (GitHub Pages, Claude-artefakten) sparas bara den egna rösten i webbläsaren.
import {$} from './util.js';
import {toast} from './ui.js';

export let live=false;
let V={};
const KEY='dok-roster';
const local=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const saveLocal=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};

export async function loadVotes(){
  try{
    if(!document.querySelector('meta[name=dok-api]'))throw 0; // ingen server: skissläge utan anrop
    const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),1000);
    const r=await fetch('/api/votes',{signal:ctl.signal,headers:{Accept:'application/json'}});clearTimeout(t);
    if(!r.ok||!(r.headers.get('content-type')||'').includes('json'))throw 0;
    V=await r.json();live=true;
  }catch(e){live=false;const l=local();V={};for(const id in l)V[id]={min:l[id]}}
}

// Antalet tummar för en artikel. Med servern: allas röster. I skissen: exempelrösterna plus den egna.
export function tally(a){
  if(live)return V[a.id]||{upp:0,ner:0,min:0};
  const min=(V[a.id]||{}).min||0,s=a.seed||{upp:0,ner:0};
  return {upp:s.upp+(min==1?1:0),ner:s.ner+(min==-1?1:0),min};
}
// Mest uppskattade: flest tumme upp först, vid lika många den senast uppdaterade.
export const byTop=(x,y)=>tally(y).upp-tally(x).upp||(y.date+y.time).localeCompare(x.date+x.time);

const UP='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10v11H4V10z"/><path d="M7 10l4-7c1.4 0 2.5 1.2 2.2 2.6L12.6 9H19a2 2 0 0 1 2 2.3l-1.4 7.5A2.6 2.6 0 0 1 17 21H7"/></svg>';
const DOWN=UP.replace('aria-hidden="true">','aria-hidden="true" style="transform:scaleY(-1)">');

export function voteHtml(a){
  const s=tally(a),n=k=>`<span class="vn">${s[k]}</span>`;
  const lab=(t,k)=>`${t}, ${s[k]} ${s[k]==1?'röst':'röster'}`;
  return `<section class="votes" id="votes" aria-labelledby="vh"><h2 id="vh">Var artikeln till hjälp?</h2><div class="vrow">
  <button class="vbtn" data-v="1" aria-pressed="${s.min==1}" aria-label="${lab('Tumme upp','upp')}">${UP}<span>Ja</span>${n('upp')}</button>
  <button class="vbtn" data-v="-1" aria-pressed="${s.min==-1}" aria-label="${lab('Tumme ner','ner')}">${DOWN}<span>Nej</span>${n('ner')}</button>
</div><p class="sr" aria-live="polite" id="vlive"></p></section>`;
}

export function bindVotes(a){
  const box=$('#votes');if(!box)return;
  const redraw=msg=>{box.outerHTML=voteHtml(a);bindVotes(a);if(msg)$('#vlive').textContent=msg};
  box.querySelectorAll('.vbtn').forEach(b=>b.onclick=async()=>{
    const before=V[a.id],old=tally(a),pick=+b.dataset.v,v=old.min==pick?0:pick;
    if(live){const nu={...old,min:v};if(old.min==1)nu.upp--;if(old.min==-1)nu.ner--;if(v==1)nu.upp++;if(v==-1)nu.ner++;V[a.id]=nu}
    else V[a.id]={min:v};
    const msg=v?(v==1?'Tack! Du röstade tumme upp.':'Tack! Du röstade tumme ner.'):'Din röst är borttagen.';
    redraw(msg);
    if(!live){const l=local();if(v)l[a.id]=v;else delete l[a.id];saveLocal(l);return}
    try{
      const r=await fetch('/api/votes/'+a.id,{method:'POST',headers:{'Content-Type':'application/json','X-Requested-With':'dok'},body:JSON.stringify({v})});
      if(!r.ok)throw 0;V[a.id]=await r.json();redraw();
    }catch(e){V[a.id]=before;redraw();toast('Rösten kunde inte sparas, försök igen')}
  });
}
