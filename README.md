# Dokumentation – skiss

Klickbar skiss av en intern dokumentation för supporten av WeLib, Arena, Book-IT och Quria.
Innehållet är påhittat exempelinnehåll. Ändringar och kommentarer sparas inte.

Sidan publiceras med GitHub Pages och behöver inget byggsteg.

## Filer

```
index.html            HTML-skalet: sidhuvud, huvudyta, dialog och toast
css/
  base.css            färger (tokens), typsnitt, grundelement, knappar
                      supportblå #2D95D7 finns sparad som --supportbla (och --supportbla-d)
  components.css      sök, listor, chips, filter, dialoger, länkar, bilagor, editor
  layout.css          sidhuvud, logga, färgband, rutor, produkt- och artikelsida
  features.css        markering för översyn, liknande artiklar, versionshistorik
  responsive.css      små skärmar och minskad rörelse (laddas efter de andra)
  duck.css            påskägget
  palette.css         snabbsöket (Ctrl+K)
js/
  main.js             startpunkt: väljer vy utifrån adressens #-del
  data.js             produkter, taggtyper, länktyper och exempelartiklar
  state.js            delat tillstånd för produktsidans sök och filter
  util.js             hjälpfunktioner: text, datum, sök, listrader
  ui.js               dialoger, inloggning, sidhuvudets högra del, toast
  editor.js           redigera och skapa artiklar
  duck.js             påskägget (sök på "anka")
  palette.js          snabbsök: Ctrl+K, ⌘K eller / öppnar sökrutan var man än är
  votes.js            tumme upp/ner på artiklarna (räknas med servern, annars bara egen röst)
  theme.js            ljust/mörkt läge: switchen i sidhuvudet, valet sparas (vanligt skript i <head>)
  views/
    start.js          startsidan och den gemensamma sökningen
    product.js        produktsida med sök och taggfilter
    article.js        artikel, liknande artiklar, markering för översyn
    history.js        versionshistorik och återställning
    review.js         sidan "Att se över"
    suggest.js        "Föreslå artikel" för besökare och sidan Förslag (#forslag) för inloggade
designs/              tre fristående designförslag (A, B, C) att jämföra med
ideer/                sparade idéer som inte är byggda än (ideer/support: fyra sätt att visa Support)
```

CSS-filerna laddas i ordningen ovan i `index.html`. Ordningen spelar roll när två regler är lika specifika.

JavaScript-filerna är ES-moduler: varje fil importerar det den använder och exporterar det andra filer behöver.

## Köra lokalt

Moduler laddas inte direkt från disk (`file://`), så starta en enkel webbserver i mappen:

```bash
python3 -m http.server 8000
```

Öppna sedan http://localhost:8000 i webbläsaren.

## Köra internt (med tumme upp/ner)

Med den lilla servern i `server/` räknas tummarna upp och ner från alla läsare. Utan servern, till exempel på GitHub Pages, sparas bara den egna rösten i webbläsaren.

Kräver Node.js 22 eller senare. Inga paket behöver installeras.

```bash
node server/server.js
```

Öppna sedan http://localhost:8080. Inställningar görs med miljövariabler:

- `PORT`: port, standard 8080.
- `DATA_DIR`: mapp för rösterna, standard `./data`. Rösterna sparas i `votes.json`.

Att tänka på:

- Kör servern bakom företagets webbserver eller proxy med HTTPS.
- Varje webbläsare får ett anonymt id i en kaka. Inga namn eller IP-adresser sparas. Samma person kan rösta igen från en annan dator.
- Säkerhetskopiera `data/votes.json`. Ta bort filen för att nollställa alla röster.
- Rösterna kopplas till artikelns id. I skissen bestäms id:t av ordningen i `js/data.js`, så om en exempelartikel läggs till mitt i flyttas rösterna. När artiklarna sparas på riktigt får de fasta id:n.
