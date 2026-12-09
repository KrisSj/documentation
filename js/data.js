// Produkter, taggtyper, länktyper, ikoner och exempelartiklarna. Byt mot en riktig datakälla här.

export const P={
  welib:{name:'WeLib',c:'var(--welib)',cd:'var(--welib-d)',on:'#fff',d:'Kunskapsbas för supporten av WeLib.'},
  arena:{name:'Arena',c:'var(--arena)',cd:'var(--arena-d)',on:'#1d3a24',d:'Kunskapsbas för supporten av Arena.'},
  bookit:{name:'Book-IT',c:'var(--bookit)',cd:'var(--bookit-d)',on:'#fff',d:'Kunskapsbas för supporten av Book-IT.'},
  quria:{name:'Quria',c:'var(--quria)',cd:'var(--quria-d)',on:'#fff',d:'Kunskapsbas för supporten av Quria.'}
};
export const TYPER=['Felsökning','Rutin','FAQ','Känt fel','Kontakt','Kund'];
// Taggar är inte skiftlägeskänsliga: de sparas med stor första bokstav och resten små ("felsökning" blir "Felsökning").
// Typerna ovan behåller sin egen stavning, så "faq" blir "FAQ". Dubbletter som bara skiljer sig i versaler slås ihop.
export const normTag=t=>{t=t.trim().replace(/\s+/g,' ');if(!t)return '';const k=TYPER.find(x=>x.toLocaleLowerCase('sv')==t.toLocaleLowerCase('sv'));return k||t[0].toLocaleUpperCase('sv')+t.slice(1).toLocaleLowerCase('sv')};
export const normTags=l=>[...new Set(l.map(normTag).filter(Boolean))];
export const SV=(p,o)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${o||''}>${p}</svg>`;
export const LT={
  dev:{n:'Utvecklingsärende',c:'#7a4fd0',ph:'t.ex. DEV-1423',i:SV('<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>')},
  case:{n:'Kundärende',c:'#d9822b',ph:'t.ex. Ärende 88412',i:SV('<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>')},
  art:{n:'Annan artikel',c:'#2D95D7',ph:'Visas som artikelns rubrik',i:SV('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>')},
  ext:{n:'Extern länk',c:'#3f8f5a',ph:'t.ex. Leverantörens dokumentation',i:SV('<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5H5V6h5"/>')}
};
export const FI=SV('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>');
export const IMGI=SV('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-8 8"/>');

export let nid=1;
export const A=[];
export const clone=x=>JSON.parse(JSON.stringify(x));
export function snap(a,note){a.versions.push({n:a.versions.length+1,date:a.date,time:a.time,note,title:a.title,tags:[...a.tags],body:a.body,links:clone(a.links),files:a.files.map(f=>({...f}))})}
export function add(p,title,tags,date,body,o={}){
  tags=normTags(tags);
  const a={id:nid++,p,title,tags,date,time:o.time||'10:00',body,comments:o.c||[],links:o.l||[],files:o.f||[],versions:[],review:o.r||null};
  for(const h of o.h||[])a.versions.push({n:a.versions.length+1,date:h.date,time:h.time,note:h.note,title:h.title||title,tags:h.tags||[...tags],body:h.body,links:clone(h.links||[]),files:(h.files||[]).map(f=>({...f}))});
  snap(a,o.note||'Skapad');A.push(a);return a;
}
export const svgUrl=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
export const txtUrl=s=>'data:text/plain;charset=utf-8,'+encodeURIComponent(s);
export const bytes=s=>new TextEncoder().encode(s).length;
export const SHOT=`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="380" viewBox="0 0 640 380" font-family="Arial,sans-serif"><rect width="640" height="380" fill="#f3f4f6"/><rect width="640" height="44" fill="#952834"/><text x="20" y="28" fill="#fff" font-size="16" font-weight="700">WeLib · Administration</text><rect x="20" y="64" width="600" height="296" rx="8" fill="#fff" stroke="#d9dce1"/><text x="44" y="102" font-size="20" font-weight="700" fill="#14161a">Användare: exempel.anvandare</text><text x="44" y="146" font-size="15" fill="#5d636d">E-post</text><text x="200" y="146" font-size="15" fill="#14161a">exempel@bibliotek.example</text><text x="44" y="184" font-size="15" fill="#5d636d">Senaste inloggning</text><text x="200" y="184" font-size="15" fill="#14161a">2026-12-06 08:41</text><text x="44" y="222" font-size="15" fill="#5d636d">Kontostatus</text><rect x="196" y="204" width="74" height="26" rx="13" fill="#fdeaea"/><text x="212" y="222" font-size="14" font-weight="700" fill="#b42318">Låst</text><text x="44" y="260" font-size="15" fill="#5d636d">Misslyckade försök</text><text x="200" y="260" font-size="15" fill="#14161a">5</text><rect x="44" y="292" width="150" height="40" rx="8" fill="#7f1f2b"/><text x="68" y="317" font-size="15" font-weight="700" fill="#fff">Lås upp konto</text><circle cx="119" cy="312" r="46" fill="none" stroke="#e5484d" stroke-width="3"/></svg>`;
export const LOG=`2026-12-06 08:41:02 INFO  auth  login attempt user=exempel.anvandare
2026-12-06 08:41:03 WARN  auth  invalid credentials (attempt 4/5)
2026-12-06 08:41:19 WARN  auth  invalid credentials (attempt 5/5)
2026-12-06 08:41:19 INFO  auth  account locked user=exempel.anvandare reason=max_attempts
2026-12-06 08:42:40 INFO  auth  login rejected user=exempel.anvandare reason=locked`;

add('welib','Användare kan inte logga in efter lösenordsbyte',['Felsökning','Inloggning'],'2026-12-07',
`Användaren byter lösenord men får därefter meddelandet "Felaktiga uppgifter".
### Orsak
Webbläsaren har kvar en gammal inloggningssession i cache. Efter fem misslyckade försök låses kontot.
### Lösning
1. Be användaren logga ut helt och stänga alla flikar.
2. Rensa cookies för sajten, eller testa i ett privat fönster.
3. Fungerar det inte: kontrollera att kontot inte är låst i administrationen.
Så här ser ett låst konto ut:
[bild: kontostatus-last.png]`,
{time:'11:05',note:'Lade till skärmbild, loggfil och länkar',
 c:[{date:'2026-12-08',t:'Gäller även appen. Där räcker det att logga ut och in igen.'}],
 l:[{type:'dev',label:'DEV-1423',url:'https://example.com/dev/DEV-1423'},{type:'case',label:'Ärende 88412',url:'https://example.com/arenden/88412'},{type:'art',ref:'Skapa nytt administratörskonto'},{type:'ext',label:'Statussida för WeLib',url:'https://example.com/status'}],
 f:[{id:'f1',name:'kontostatus-last.png',type:'image/svg+xml',size:bytes(SHOT),url:svgUrl(SHOT)},{id:'f2',name:'inloggning-2026-12-06.log',type:'text/plain',size:bytes(LOG),url:txtUrl(LOG)}],
 h:[{date:'2026-10-14',time:'09:12',note:'Första versionen',body:`Användaren byter lösenord men får därefter meddelandet "Felaktiga uppgifter".
### Lösning
1. Be användaren logga ut och in igen.`},
 {date:'2026-11-20',time:'15:41',note:'Lade till orsak och kontroll av låst konto',body:`Användaren byter lösenord men får därefter meddelandet "Felaktiga uppgifter".
### Orsak
Webbläsaren har kvar en gammal inloggningssession i cache.
### Lösning
1. Be användaren logga ut helt och stänga alla flikar.
2. Rensa cookies för sajten, eller testa i ett privat fönster.
3. Fungerar det inte: kontrollera att kontot inte är låst i administrationen.`,links:[{type:'dev',label:'DEV-1423',url:'https://example.com/dev/DEV-1423'}]}]});
add('welib','Skapa nytt administratörskonto',['Rutin','Behörighet'],'2026-11-28',
`Gäller när en kund beställer ett nytt administratörskonto.
### Steg
1. Kontrollera att beställaren står som kontaktperson för kunden.
2. Gå till Administration och välj Användare, sedan Ny användare.
3. Välj rollen Administratör och spara.
4. Notera kontot i ärendet och stäng ärendet.`,{time:'14:20'});
add('welib','Import av fil avbryts utan felmeddelande',['Känt fel','Import'],'2026-11-19',
`Import av stora filer avbryts tyst efter ett par minuter.
### Workaround
- Dela upp filen i delar om högst 5 000 rader.
- Importera delarna en i taget.
### Status
Felrapporterat till utveckling. Rättning planerad till nästa version.`,{l:[{type:'dev',label:'DEV-1388',url:'https://example.com/dev/DEV-1388'}]});
add('welib','Vilka webbläsare stöds?',['FAQ'],'2026-10-02',
`De två senaste versionerna av Chrome, Edge, Firefox och Safari stöds. Internet Explorer stöds inte.`);
add('welib','Kontaktvägar till utveckling och drift',['Kontakt'],'2026-09-14',
`### Utveckling
Ärenden skickas via ärendekön för WeLib, med prioritet enligt eskaleringsrutinen.
### Drift, akuta fel
Ring jouren. Numret finns i teamets kontaktlista.`);
add('arena','Låntagare ser inte sina lån på Mina sidor',['Felsökning','Mina sidor','Inloggning'],'2026-12-06',
`Låntagaren är inloggad men listan över lån är tom.
### Kontrollera
1. Att låntagaren loggat in med rätt kort eller personnummer.
2. Att lånen syns i biblioteksystemet för samma låntagare.
3. Att kopplingen mot biblioteksystemet svarar (se statussidan).
### Lösning
Om kopplingen ligger nere: eskalera till drift. Annars be låntagaren logga ut och in igen.`,
{time:'16:02',c:[{date:'2026-12-06',t:'Vi hade samma sak i förra veckan för flera kunder samtidigt. Kolla statussidan först!'}],
 l:[{type:'case',label:'Ärende 88530',url:'https://example.com/arenden/88530'},{type:'ext',label:'Statussida för Arena',url:'https://example.com/status'}]});
add('arena','Ändra öppettider som visas på webbplatsen',['Rutin','Innehåll'],'2026-12-01',
`1. Logga in som redaktör.
2. Gå till sidan för biblioteket och välj Redigera.
3. Uppdatera öppettiderna och publicera.
Ändringen syns direkt, men kan ta upp till 15 minuter att slå igenom i cache.`);
add('arena','Sökresultat saknar omslagsbilder',['Känt fel','Sök'],'2026-11-22',
`Vissa titlar visar en grå platshållare i stället för omslag.
### Workaround
Ingen åtgärd behövs hos kunden. Bilderna hämtas igen vid nästa natts körning.`,{l:[{type:'dev',label:'DEV-1402',url:'https://example.com/dev/DEV-1402'}]});
add('arena','Hur reserverar man en titel som är utlånad?',['FAQ','Reservationer'],'2026-11-03',
`Låntagaren söker fram titeln, väljer Reservera och anger vilket bibliotek boken ska hämtas på. Ett meddelande skickas när boken finns att hämta.`);
add('arena','Reservation kan inte göras: "Ej tillåtet"',['Felsökning','Reservationer'],'2026-10-18',
`### Vanliga orsaker
- Låntagaren har för höga avgifter.
- Kortet har gått ut.
- Max antal reservationer är nått.
### Lösning
Kontrollera låntagarens status i biblioteksystemet och hänvisa till biblioteket vid avgifter.`);
add('bookit','Utlån registreras inte i självbetjäningsautomaten',['Felsökning','Självbetjäning'],'2026-12-08',
`Låntagaren lånar i automaten men lånet syns inte på kontot.
### Kontrollera
1. Att automaten har kontakt med Book-IT (grön status i automatens meny).
2. Att låntagaren inte har en spärr, till exempel för obetalda avgifter.
3. Att exemplaret inte är reserverat för någon annan.
### Lösning
Starta om automatens tjänst. Hjälper inte det, registrera lånet manuellt i disken och felanmäl automaten.`,{time:'09:47'});
add('bookit','Avier skrivs inte ut',['Felsökning','Utskrift'],'2026-12-04',
`Avier om reservationer och påminnelser blir liggande med status "Väntar".
### Lösning
1. Kontrollera att skrivaren är på och har papper.
2. Rensa utskriftskön i Book-IT under Utskrifter.
3. Skriv ut avierna igen från Avier > Ej utskrivna.`,
{time:'13:15',note:'Lade till rensning av kön',c:[{date:'2026-12-05',t:'Om flera bibliotek har problem samtidigt, kontrollera utskriftsservern innan ni rensar köer.'}],
 l:[{type:'case',label:'Ärende 88377',url:'https://example.com/arenden/88377'}],
 h:[{date:'2026-11-02',time:'08:30',note:'Första versionen',body:`Avier om reservationer och påminnelser blir liggande med status "Väntar".
### Lösning
1. Kontrollera att skrivaren är på och har papper.
2. Skriv ut avierna igen från Avier > Ej utskrivna.`}]});
add('bookit','Reservation hamnar på fel hämtställe',['Felsökning','Reservationer'],'2026-11-30',
`Låntagaren har valt ett hämtställe men reservationen skickas till ett annat.
### Kontrollera
1. Vilket hämtställe som står på reservationen, inte på låntagarposten.
2. Att hämtstället är öppet för reservationer under Administration > Enheter.
### Lösning
Ändra hämtställe på reservationen. Är hämtstället stängt för reservationer, öppna det eller hänvisa till närmaste filial.`,{time:'11:05'});
add('bookit','Lägga upp en ny självbetjäningsautomat',['Rutin','Självbetjäning'],'2026-11-25',
`1. Registrera automaten under Administration > Självbetjäning.
2. Ange enhet och vilka funktioner den ska ha: lån, återlämning, förnyelse.
3. Ange automatens adress och nyckel i automatens inställningar.
4. Testa att låna och återlämna ett exemplar.`);
add('bookit','Byta lånekort för en låntagare',['Rutin','Låntagare'],'2026-11-16',
`1. Sök upp låntagaren med personnummer.
2. Välj Ändra > Nytt lånekort.
3. Läs in det nya kortet. Det gamla kortet spärras automatiskt.
4. Be låntagaren välja en ny PIN-kod vid nästa lån.`,{time:'14:30'});
add('bookit','Förnyelse misslyckas trots att lånet går att förnya',['Känt fel','Cirkulation'],'2026-11-11',
`Förnyelse via webben ger ett felmeddelande för vissa materialtyper, trots att reglerna tillåter det.
### Workaround
Förnya lånet i disken i stället.`,{l:[{type:'dev',label:'DEV-1351',url:'https://example.com/dev/DEV-1351'}]});
add('bookit','Statistikrapporten räknar återlämningar dubbelt',['Känt fel','Statistik'],'2026-10-28',
`Återlämningar i automater räknas både på automaten och på enheten.
### Workaround
Filtrera bort automaterna i rapporten när du räknar återlämningar per enhet.`,{time:'10:20',l:[{type:'dev',label:'DEV-1389',url:'https://example.com/dev/DEV-1389'}]});
add('bookit','Kan låntagare låna utan lånekort?',['FAQ','Låntagare'],'2026-10-09',
`Ja, om biblioteket har aktiverat inloggning med personnummer och PIN-kod i automaterna. I disken går det alltid med legitimation.`);
add('bookit','Hur många reservationer får en låntagare ha?',['FAQ','Reservationer'],'2026-09-26',
`Standard är 20 aktiva reservationer. Biblioteket kan ändra gränsen per låntagarkategori under Administration > Regler.`,{time:'15:40'});
add('bookit','Vilka avgifter kan Book-IT ta ut?',['FAQ','Avgifter'],'2026-12-05',
`Förseningsavgifter, reservationsavgifter, ersättning för förlorat material och administrativa avgifter. Vilka som används bestäms av biblioteket.`,{time:'09:10'});
add('bookit','Kontaktvägar för Book-IT-ärenden',['Kontakt'],'2026-12-03',
`### Under kontorstid
Lägg ärendet i ärendesystemet med kategori Book-IT.
### Utanför kontorstid
Ring jouren. Numret finns i teamets kontaktlista.`,{time:'10:00'});
add('quria','Återlämning registreras inte i kassan',['Felsökning','Cirkulation'],'2026-12-06',
`Exemplaret piper vid återlämning men står kvar som utlånat på låntagarens konto.
### Kontrollera
1. Att kassan är inloggad på rätt filial.
2. Att exemplaret inte har en spärr, till exempel "Saknas" eller "Under lagning".
3. Att streckkoden inte är registrerad på två exemplar.
### Lösning
Återlämna exemplaret manuellt under Cirkulation > Återlämning. Står det fortfarande kvar, kontakta utveckling med exemplarnumret.`,
{time:'15:10',note:'Lade till kontroll av dubbla streckkoder',c:[{date:'2026-12-06',t:'Hos ett av biblioteken berodde det på att två exemplar fått samma streckkod vid inläsningen.'}],
 l:[{type:'case',label:'Ärende 88611',url:'https://example.com/arenden/88611'},{type:'art',ref:'Streckkod finns redan vid registrering av exemplar'}],
 h:[{date:'2026-10-21',time:'11:02',note:'Första versionen',body:`Exemplaret piper vid återlämning men står kvar som utlånat på låntagarens konto.
### Lösning
Återlämna exemplaret manuellt under Cirkulation > Återlämning.`},
 {date:'2026-11-15',time:'09:40',note:'Lade till kontroller',body:`Exemplaret piper vid återlämning men står kvar som utlånat på låntagarens konto.
### Kontrollera
1. Att kassan är inloggad på rätt filial.
2. Att exemplaret inte har en spärr, till exempel "Saknas" eller "Under lagning".
### Lösning
Återlämna exemplaret manuellt under Cirkulation > Återlämning.`}]});
add('quria','Lånetid blir fel för en materialtyp',['Felsökning','Cirkulation'],'2026-12-05',
`Ett utlån får en annan lånetid än vad biblioteket har bestämt, till exempel 28 dagar i stället för 14 för filmer.
### Kontrollera
1. Vilken materialtyp exemplaret har.
2. Lånereglerna under Administration > Låneregler. Regler på filialnivå går före regler för hela organisationen.
3. Om låntagarkategorin har en egen regel.
### Lösning
Rätta regeln på den nivå där den är fel. Redan gjorda lån ändras inte, men man kan förlänga eller korta dem manuellt.`,{time:'10:25'});
add('quria','Påminnelser skickas inte ut',['Felsökning','Låntagare'],'2026-12-03',
`Låntagare får inga påminnelser om att lånetiden går ut.
### Kontrollera
1. Att låntagaren har en giltig e-postadress och har valt e-post som kontaktsätt.
2. Att den nattliga körningen av påminnelser gick igenom (Administration > Schemalagda jobb).
3. Att e-postservern inte har stoppat utskicket, se loggen för jobbet.
### Lösning
Kör jobbet manuellt om det har misslyckats. Om e-postservern stoppat utskicken, eskalera till drift.`,
{time:'08:50',l:[{type:'ext',label:'Statussida för Quria',url:'https://example.com/status/quria'}]});
add('quria','Låntagare kan inte logga in med BankID',['Felsökning','Låntagare','Inloggning'],'2026-11-27',
`Låntagaren får "Ingen användare hittades" efter att ha legitimerat sig med BankID.
### Orsak
Personnumret i låntagarposten saknas eller är registrerat i fel format.
### Lösning
1. Sök upp låntagaren med lånekortsnummer.
2. Kontrollera att personnumret har tolv siffror utan bindestreck.
3. Spara och be låntagaren försöka igen.`,{time:'14:05'});
add('quria','Rapporten "Utlån per månad" är tom',['Felsökning','Rapporter'],'2026-11-21',
`Rapporten visar inga rader trots att det finns utlån under perioden.
### Kontrollera
1. Att perioden är vald med både start- och slutdatum.
2. Att rätt filialer är markerade. Standardvalet är bara den egna filialen.
3. Att statistikjobbet har körts. Rapporten bygger på data från natten innan.
### Lösning
Ändra urvalet. Saknas data för gårdagen, vänta till nästa natt eller kör statistikjobbet manuellt.`,{time:'13:30'});
add('quria','Beställning fastnar som "Skickad"',['Felsökning','Förvärv'],'2026-11-13',
`En beställning till leverantören står kvar som "Skickad" och får aldrig någon orderbekräftelse.
### Kontrollera
1. Att leverantören har rätt kundnummer i Quria.
2. Att EDI-kopplingen är aktiv för leverantören.
3. Loggen för EDI under Förvärv > Meddelanden.
### Lösning
Skicka om beställningen. Om felet kvarstår, kontakta leverantören med beställningsnumret.`,
{time:'11:45',c:[{date:'2026-11-14',t:'Leverantören bytte EDI-adress i november. Kontrollera adressen först.'}]});
add('quria','Fjärrlånebeställning syns inte hos det långivande biblioteket',['Felsökning','Fjärrlån'],'2026-10-30',
`Biblioteket har skickat en fjärrlånebeställning, men det långivande biblioteket ser den inte.
### Kontrollera
1. Att beställningen har status "Skickad" och inte "Utkast".
2. Att det långivande biblioteket är valt med rätt biblioteksid.
### Lösning
Öppna beställningen, kontrollera biblioteksid och skicka igen.`,{time:'09:15'});
add('quria','Katalogposten visas inte i webbkatalogen',['Felsökning','Katalog'],'2026-10-12',
`En ny post är sparad i Quria men syns inte när man söker i webbkatalogen.
### Kontrollera
1. Att posten har minst ett exemplar som inte är dolt.
2. Att posten inte är markerad som "Visas inte för allmänheten".
3. Att indexeringen har gått klart. Det kan ta upp till 15 minuter.
### Lösning
Visa exemplaret eller ta bort markeringen. Syns posten fortfarande inte efter en timme, kontakta utveckling.`,{time:'10:50'});
add('quria','Skapa en ny filial',['Rutin','Behörighet'],'2026-12-02',
`### Förberedelser
- Filialens namn, adress och öppettider.
- Vilka låneregler som ska gälla.
### Steg
1. Gå till Administration > Organisation > Filialer och välj Ny filial.
2. Fyll i namn, kort kod och adress.
3. Koppla filialen till rätt låneregler.
4. Ge personalen behörighet till filialen.
5. Kontrollera att filialen syns i webbkatalogen.`,{time:'16:20'});
add('quria','Importera MARC-poster',['Rutin','Katalog','Integration'],'2026-11-24',
`### Steg
1. Gå till Katalog > Import.
2. Välj filen och profilen för leverantören.
3. Kör först en testimport och läs igenom rapporten.
4. Kör den riktiga importen.
### Att tänka på
Dubbletter matchas på ISBN. Poster utan ISBN läggs alltid in som nya poster.`,
{time:'10:10',l:[{type:'ext',label:'Leverantörens importprofiler',url:'https://example.com/docs/marc'}]});
add('quria','Lägga upp en ny låntagarkategori',['Rutin','Låntagare'],'2026-11-08',
`1. Gå till Administration > Låntagarkategorier och välj Ny kategori.
2. Ange namn och åldersgräns.
3. Välj vilka låneregler och avgifter som ska gälla.
4. Spara och testa med en låntagare i den nya kategorin.`,{time:'15:35'});
add('quria','Makulera exemplar',['Rutin','Katalog'],'2026-10-25',
`1. Sök upp exemplaret med streckkoden.
2. Välj Åtgärder > Makulera.
3. Ange orsak, till exempel "Sliten" eller "Förlorad".
4. Om exemplaret är det sista, välj om posten ska döljas i webbkatalogen.`,{time:'09:05'});
add('quria','Ta emot leverans',['Rutin','Förvärv'],'2026-10-16',
`1. Gå till Förvärv > Mottagning.
2. Läs in följesedeln eller sök fram beställningen.
3. Bocka av de titlar som kommit.
4. Läs in streckkoder på exemplaren.
5. Spara. Exemplaren får status "Under behandling" tills de ställs upp.`,{time:'13:55'});
add('quria','Månadsrapport till kommunen',['Rutin','Rapporter'],'2026-09-30',
`### Steg
1. Gå till Rapporter > Statistik.
2. Välj mallen "Månadsrapport kommun".
3. Välj förra månaden och alla filialer.
4. Exportera till Excel och skicka till kontaktpersonen på kommunen.`,{time:'08:40'});
add('quria','Hur slår man ihop två låntagarposter?',['FAQ','Låntagare'],'2026-11-29',
`Ja, det går. Gå till den post som ska finnas kvar och välj Åtgärder > Slå ihop. Lån, reservationer och avgifter flyttas över, och den andra posten tas bort.
### Att tänka på
Kontrollera att det verkligen är samma person, till exempel med personnummer.`,{time:'11:20'});
add('quria','Kan en låntagare ha flera lånekort?',['FAQ','Låntagare'],'2026-11-04',
`Nej. Varje låntagare har ett aktivt lånekort. Ett gammalt kort spärras automatiskt när ett nytt registreras.`,{time:'14:15'});
add('quria','Hur länge sparas lånehistoriken?',['FAQ','Cirkulation'],'2026-10-20',
`Lånehistoriken sparas bara om låntagaren själv har valt det på Mina sidor. Annars tas uppgiften om vem som lånat bort när exemplaret lämnas tillbaka.`,{time:'10:30'});
add('quria','Vilka rapporter kan biblioteket ta fram själv?',['FAQ','Rapporter'],'2026-09-24',
`Under Rapporter finns färdiga mallar för utlån, besök, förvärv och avgifter. Biblioteket kan själv välja period och filialer.
### Egna rapporter
Rapporter som inte finns som mall beställs via supporten. Räkna med ett par veckor.`,{time:'15:00'});
add('quria','Vem får ändra låneregler?',['FAQ','Behörighet'],'2026-09-11',
`Bara användare med rollen Systemadministratör. Be bibliotekets kontaktperson om behörighet om det behövs.`,{time:'09:25'});
add('quria','Streckkod finns redan vid registrering av exemplar',['Känt fel','Katalog'],'2026-11-17',
`När ett exemplar registreras kan Quria svara att streckkoden redan finns, trots att den inte gör det.
### Workaround
Ladda om sidan och läs in streckkoden igen. Rättning planerad till nästa version.`,
{time:'12:40',l:[{type:'dev',label:'DEV-1440',url:'https://example.com/dev/DEV-1440'}]});
add('quria','Avgifter avrundas fel på kvittot',['Känt fel','Cirkulation'],'2026-11-02',
`Summan på kvittot kan skilja en krona mot summan i Quria när flera avgifter betalas samtidigt.
### Workaround
Ta betalt för avgifterna en i taget tills felet är rättat.`,
{time:'16:05',c:[{date:'2026-11-03',t:'Gäller bara kassor med kortterminal.'}],l:[{type:'dev',label:'DEV-1417',url:'https://example.com/dev/DEV-1417'}]});
add('quria','Export till bibliotekskatalogen tar lång tid',['Känt fel','Integration'],'2026-10-06',
`Den nattliga exporten tar ibland flera timmar, så ändringar syns först vid lunch dagen efter.
### Workaround
Ingen åtgärd behövs hos kunden. Brådskande ändringar kan exporteras manuellt under Katalog > Export.`,
{time:'08:15',l:[{type:'dev',label:'DEV-1392',url:'https://example.com/dev/DEV-1392'}]});
add('quria','Sökningen ignorerar å, ä och ö i vissa fält',['Känt fel','Katalog'],'2026-08-28',
`Sökning på till exempel "Åsa" hittar inte poster där namnet står i fältet för medarbetare.
### Workaround
Sök på titel eller ISBN i stället.`,
{time:'11:00',h:[{date:'2026-08-14',time:'13:20',note:'Första versionen',body:`Sökning på till exempel "Åsa" hittar inte alla poster.`}]});
add('quria','Kontaktvägar för Quria-ärenden',['Kontakt'],'2026-08-20',
`### Under kontorstid
Lägg ärendet i ärendesystemet med kategori Quria. Brådskande ärenden: ring utvecklingsteamets kontaktperson.
### Utanför kontorstid
Ring jouren. Numret finns i teamets kontaktlista.`,{time:'10:00'});
for(const a of A)for(const v of [a,...a.versions])for(const l of v.links)if(l.type=='art'&&typeof l.ref=='string'){const t=A.find(x=>x.title==l.ref);l.ref=t?t.id:null}
for(const [t,r] of [['Vilka webbläsare stöds?',{date:'2026-11-12',time:'10:14',note:'Safari-versionerna behöver kontrolleras mot senaste release.'}],['Ändra öppettider som visas på webbplatsen',{date:'2026-12-03',time:'14:20',note:'Menyvalen har bytt namn i senaste versionen.'}],['Lägga upp en ny självbetjäningsautomat',{date:'2026-12-07',time:'09:05',note:'Automaterna kräver numera en licensnyckel, det saknas i stegen.'}],['Månadsrapport till kommunen',{date:'2026-12-01',time:'10:40',note:'Kommunen vill ha rapporten som CSV från januari.'}],['Ta emot leverans',{date:'2026-11-26',time:'13:05',note:'Mottagningen har flyttat till en ny meny.'}]]){const a=A.find(x=>x.title==t);if(a)a.review=r}

// Ge några artiklar ett tidigare skapandedatum, så att "Nyligt skapat" och "Senast uppdaterat" skiljer sig.
// Första versionen saknar sista raden, och den nuvarande versionen får en ändringsnotering.
for(const [t,cr,crt,note] of [
  ['Utlån registreras inte i självbetjäningsautomaten','2026-09-22','13:40','Lade till kontroll av spärrar'],
  ['Låntagare ser inte sina lån på Mina sidor','2026-10-27','10:05','Lade till fallet med e-legitimation'],
  ['Skapa nytt administratörskonto','2026-10-20','14:10','Lade till behörighetsnivåer'],
  ['Ändra öppettider som visas på webbplatsen','2026-06-11','11:30','Nya namn på menyvalen'],
  ['Lägga upp en ny självbetjäningsautomat','2026-07-08','08:50','Förtydligade steg 3'],
  ['Reservation hamnar på fel hämtställe','2026-10-14','10:30','Lade till kontroll av enheten'],
  ['Lånetid blir fel för en materialtyp','2026-09-03','09:30','Lade till regler per låntagarkategori'],
  ['Påminnelser skickas inte ut','2026-10-08','14:00','Lade till kontroll av e-postservern'],
  ['Skapa en ny filial','2026-08-25','11:10','Lade till steget om webbkatalogen'],
  ['Låntagare kan inte logga in med BankID','2026-10-02','15:45','Förtydligade formatet för personnummer']]){
  const a=A.find(x=>x.title==t);if(!a||a.versions.length!=1)continue;
  const v=a.versions[0],parts=v.body.split('\n');
  a.versions.unshift({...v,date:cr,time:crt,note:'Skapad',body:parts.length>1?parts.slice(0,-1).join('\n'):v.body,tags:[...v.tags],links:clone(v.links),files:v.files.map(f=>({...f}))});
  v.note=note;a.versions.forEach((x,i)=>x.n=i+1);
}

// Exempelröster för skissen (tumme upp 3–22, tumme ner 0–4). Används bara när den interna servern saknas.
for(const a of A)a.seed=a.id%6==0?{upp:0,ner:0}:{upp:3+(a.id*7)%20,ner:(a.id*3)%5};

// Förslag på artiklar som saknas, från besökare som inte är inloggade. Sparas bara i minnet, som allt annat i skissen.
export const F=[];
let nfid=1;
export function addF(p,title,text,name,date,time){const f={id:nfid++,p,title,text,name,date,time};F.push(f);return f}
addF('welib','Hur kopplar man ett nytt lånekort till ett befintligt konto?','Vi får ofta frågan från bibliotekarier, men hittar ingen rutin för det.','Anna','2026-12-07','14:22');
addF('bookit','Kvitto vid återlämning','Kan automaten skriva ut ett kvitto på återlämnade böcker? Vad svarar vi kunden?','','2026-12-05','09:48');
addF('quria','Massändra lånetid för en materialtyp','Vi behöver ändra lånetiden på många pågående lån samtidigt, går det?','Maria','2026-12-04','11:12');
addF('welib','Felkoder vid import','En lista över felkoderna i importloggen och vad de betyder.','Jonas','2026-11-29','16:05');
