// Ljust och mörkt läge. Laddas i <head> före CSS:en, så att rätt tema syns direkt utan att sidan blinkar.
// Utan sparat val följer sidan systemets inställning. Knappen i sidhuvudet sätter data-theme och sparar valet.
(function(){
  var KEY='dok-tema',root=document.documentElement,mq=matchMedia('(prefers-color-scheme: dark)');
  function saved(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function cur(){return root.dataset.theme||(mq.matches?'dark':'light')}
  var s=saved();if(s=='light'||s=='dark')root.dataset.theme=s;
  function sync(){var b=document.getElementById('theme');if(!b)return;var d=cur()=='dark';
    b.setAttribute('aria-checked',d);b.title=d?'Byt till ljust läge':'Byt till mörkt läge'}
  // Byt tema med en kort övertoning: View Transitions där det finns, annars färgövergångar via klassen tfade.
  window.toggleTheme=function(){var t=cur()=='dark'?'light':'dark';
    function apply(){root.dataset.theme=t;try{localStorage.setItem(KEY,t)}catch(e){}sync()}
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return apply();
    if(document.startViewTransition){document.startViewTransition(apply);return}
    root.classList.add('tfade');apply();setTimeout(function(){root.classList.remove('tfade')},450)};
  mq.addEventListener('change',sync);
  document.addEventListener('DOMContentLoaded',function(){var b=document.getElementById('theme');if(b){b.onclick=window.toggleTheme;sync()}});
})();
