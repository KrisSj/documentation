// Dialoger, inloggning, sidhuvudets högra del och toast-meddelanden.
import {A, F} from './data.js';
import {$} from './util.js';
import {render} from './main.js';

export let user=null;
export const ov=document.getElementById('ov'),dlg=document.getElementById('dlg');
export const closeD=()=>ov.classList.remove('open');
export const showD=()=>{if(!dlg.querySelector('.dx'))dlg.insertAdjacentHTML('afterbegin','<button type="button" class="dx" aria-label="Stäng"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>');dlg.querySelector('.dx').onclick=closeD;ov.classList.add('open')};
ov.addEventListener('click',e=>{if(e.target==ov)closeD()});
addEventListener('keydown',e=>{if(e.key=='Escape')closeD()});

export function needLogin(fn){if(user)fn();else login(fn)}
export function login(after){
  dlg.className='dlg';
  dlg.innerHTML=`<h2>Logga in</h2><p style="margin:0;color:var(--mut)">Inloggning krävs för att skriva, kommentera och se versionshistorik.</p>
  <form id="lf" style="display:grid;gap:14px"><div class="f"><label for="lp">Teamets lösenord</label><input id="lp" type="password" autocomplete="current-password"></div>
  <div class="acts"><button type="button" class="btn" id="lx">Avbryt</button><button class="btn pri">Logga in</button></div>
  <small style="color:var(--mut)">Skiss: valfritt lösenord fungerar, inget skickas.</small></form>`;
  showD();$('#lp').focus();
  $('#lx').onclick=closeD;
  $('#lf').onsubmit=e=>{e.preventDefault();user='team';closeD();render(true);toast('Inloggad');after&&after()};
}
export function authUI(){
  $('#auth').innerHTML=user?`<div class="user"><a class="btn rvl" href="#forslag" title="Förslag från besökare" aria-label="Förslag, ${F.length}"><span class="lbl">Förslag</span> <span class="fgn">${F.length}</span></a><a class="btn rvl" href="#oversyn" title="Artiklar att se över" aria-label="Att se över, ${A.filter(a=>a.review).length}"><span class="lbl">Att se över</span> <span class="rvn">${A.filter(a=>a.review).length}</span></a><span class="dot" style="background:#1fae6b"></span><span>Inloggad</span><button class="btn" id="lo">Logga ut</button></div>`:`<button class="btn" id="li">Logga in</button>`;
  if(user)$('#lo').onclick=()=>{user=null;closeD();render(true);toast('Utloggad')};else $('#li').onclick=()=>login();
}

export let tt;
export function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2400)}
