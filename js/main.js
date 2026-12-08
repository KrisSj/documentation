// Startpunkt: väljer vy utifrån adressens #-del och startar appen.
import {P} from './data.js';
import {st} from './state.js';
import {byId} from './util.js';
import {authUI, user} from './ui.js';
import {start} from './views/start.js';
import {product} from './views/product.js';
import {article} from './views/article.js';
import {historyView} from './views/history.js';
import {reviewView} from './views/review.js';
import {suggestView} from './views/suggest.js';
import './duck.js';
import './palette.js';
import {loadVotes} from './votes.js';

export let lastView='';
export function render(keep){
  const h=location.hash.slice(1)||'start';
  const prev=lastView;lastView=h;
  let m;
  if(P[h]){if(keep!==true)Object.assign(st,{q:'',tags:[],sort:'date'});product(h,prev!==h)}
  else if((m=h.match(/^artikel-(\d+)$/))&&byId(m[1]))article(byId(m[1]),keep===true);
  else if((m=h.match(/^historik-(\d+)$/))&&byId(m[1])){if(user)historyView(byId(m[1]));else{history.replaceState(null,'','#artikel-'+m[1]);article(byId(m[1]),keep===true)}}
  else if(h=='oversyn'||h=='forslag'){if(user)(h=='oversyn'?reviewView:suggestView)(prev!==h);else{history.replaceState(null,'','#start');lastView='start';start(null)}}
  else start(P[prev]?prev:null);
  authUI();
  if(keep!==true&&prev!==h&&!/^artikel-/.test(h))scrollTo(0,0);
}
addEventListener('hashchange',()=>render());
loadVotes().then(()=>render());
