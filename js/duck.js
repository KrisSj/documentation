// Påskägget: en anka dyker upp ur sökrutan när man söker på "anka".

export const DUCK=`<div class="dk-b"><svg class="dk-side" viewBox="0 0 120 130"><ellipse cx="66" cy="124" rx="30" ry="4" fill="rgba(0,0,0,.14)"/>
<g class="lg"><path d="M64 108v13h7" stroke="#f5b40a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g><g class="lg"><path d="M76 108v13h7" stroke="#f5b40a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>
<path d="M44 90C32 88 22 80 22 70c6 5 10 5 13 4-5-5-7-12-4-19 3 7 8 11 14 12-3-5-2-10 1-14 2 8 6 12 12 15z" fill="#fbfbf8" stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M66 64C64 52 62 40 66 30c4-12 24-14 28 0 2 8-2 16-6 24-2 6 0 10 4 16 12 14 8 38-16 43-20 4-36-3-40-17-3-10 2-20 12-26 8-4 14-4 18-6z" fill="#fbfbf8" stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M54 86c8-5 18-2 21 6-8 5-17 3-21-6z" fill="#eeeee8" stroke="#2b2b2b" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M92 33c8-2 18 0 20 4-4 5-14 5-20 4z" fill="#f5b40a" stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M68 29c-8-1-15 2-17 7 7 0 13-2 18-4z" fill="#3a9ea5" stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M65 29c0-14 22-19 29-7 1 4-2 6-6 6z" fill="#fbfbf8" stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M75 14c6-1 11 1 14 5l-3 8-11-1z" fill="#e0602f"/><path d="M65 29c0-14 22-19 29-7 1 4-2 6-6 6z" fill="none" stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="85" cy="33" r="2.3" fill="#2b2b2b"/></svg>
<svg class="dk-front" viewBox="0 0 120 130"><ellipse cx="60" cy="124" rx="30" ry="4" fill="rgba(0,0,0,.14)"/>
<path d="M51 112v9h-6M69 112v9h6" stroke="#f5b40a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M34 92c-8-2-12-8-12-14 5 3 8 3 10 2-3-4-3-9-1-13 2 6 6 9 10 10z" fill="#fbfbf8" stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M60 64c-20 0-30 20-28 34 2 14 16 20 28 20s26-6 28-20c2-14-8-34-28-34z" fill="#fbfbf8" stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M37 86c-3 6-2 12 2 16M83 86c3 6 2 12-2 16" fill="none" stroke="#2b2b2b" stroke-width="1.8" stroke-linecap="round"/>
<g class="dk-head"><path d="M50 16c3-9 17-9 20 0z" fill="#3a9ea5" stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="60" cy="34" r="19" fill="#fbfbf8" stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M51 73c-2-10-1-18 1-23h16c2 5 3 13 1 23z" fill="#fbfbf8"/><path d="M52 50c-1.5 7-2 14-1 21M68 50c1.5 7 2 14 1 21" fill="none" stroke="#2b2b2b" stroke-width="2.4" stroke-linecap="round"/>
<path d="M45 24c0-14 30-14 30 0-9-2.5-21-2.5-30 0z" fill="#fbfbf8" stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M56.5 11.2c2.3-.4 4.7-.4 7 0v11c-2.3-.2-4.7-.2-7 0z" fill="#e0602f"/><path d="M45 24c0-14 30-14 30 0-9-2.5-21-2.5-30 0z" fill="none" stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<g class="dk-eyes"><circle cx="52.5" cy="34" r="2.6" fill="#2b2b2b"/><circle cx="67.5" cy="34" r="2.6" fill="#2b2b2b"/></g>
<path d="M48.5 30q3-1.6 6-.6M65 27.6q4-3 8 0" fill="none" stroke="#2b2b2b" stroke-width="1.8" stroke-linecap="round"/>
<path d="M49 42c0-3 22-3 22 0 0 4.5-5.5 7-11 7s-11-2.5-11-7z" fill="#f5b40a" stroke="#2b2b2b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M56.5 41.5h.1M63.5 41.5h.1" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/></g></svg><div class="dk-q">?</div></div>`;
export const wait=ms=>new Promise(r=>setTimeout(r,ms));
export let duckOn=false;
document.addEventListener('input',e=>{const t=e.target;if(!(t instanceof HTMLInputElement)||t.type!='search')return;const hit=/(^|\s)anka(\s|$)/i.test(t.value.trim()),was=t.dataset.dk=='1';t.dataset.dk=hit?'1':'';if(hit&&!was&&!duckOn)duck(t)});
export async function duck(t){
  duckOn=true;const r=t.getBoundingClientRect();
  const box=document.createElement('div');box.className='duckpop';box.setAttribute('aria-hidden','true');
  box.style.left=(r.left+scrollX+Math.max(8,Math.min(r.width-150,r.width*.62)))+'px';const H=124;box.style.height=H+'px';box.style.top=(r.bottom+scrollY-2-H)+'px';
  box.innerHTML=`<div class="duck">${DUCK}</div>`;document.body.append(box);
  const d=box.firstChild,q=s=>d.querySelector(s),qm=q('.dk-q'),head=q('.dk-head'),eyes=q('.dk-eyes'),F={fill:'forwards'};
  const up=`translateY(${H-90}px)`,down=`translateY(${H+6}px)`,over=`translateY(${H-97}px)`,dip=`translateY(${H-93}px)`;
  try{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){
      d.style.transform=up;await d.animate([{opacity:0},{opacity:1}],{duration:300,...F}).finished;
      qm.style.opacity=1;await wait(2000);await d.animate([{opacity:1},{opacity:0}],{duration:300,...F}).finished;
    }else{
      await d.animate([{transform:down},{transform:over,offset:.7},{transform:up}],{duration:1050,easing:'cubic-bezier(.3,.7,.4,1)',...F}).finished;
      qm.animate([{opacity:0,transform:'scale(.3) translateY(10px)'},{opacity:1,transform:'scale(1.15)',offset:.6},{opacity:1,transform:'none'}],{duration:380,delay:100,...F});
      head.animate([{transform:'none'},{transform:'rotate(-14deg)',offset:.18},{transform:'rotate(-14deg)',offset:.55},{transform:'rotate(11deg)',offset:.7},{transform:'rotate(11deg)',offset:.92},{transform:'none'}],{duration:2000,easing:'ease-in-out',...F});
      eyes.animate([{transform:'none'},{transform:'scaleY(.1)'},{transform:'none'}],{duration:200,delay:950});
      await wait(2000);
      qm.animate([{opacity:1},{opacity:0}],{duration:150,...F});
      await d.animate([{transform:up},{transform:dip,offset:.25},{transform:down}],{duration:900,easing:'ease-in',...F}).finished;
    }
  }finally{box.remove();duckOn=false}
}
