# Supportdokumentation

Intern kunskapsbas för support av tre produkter, byggd med [MkDocs Material](https://squidfunk.github.io/mkdocs-material/).

## Kör lokalt

```bash
pip install -r requirements.txt
mkdocs serve
```

Öppna sedan http://127.0.0.1:8000.

## Struktur

```
docs/
├── index.md            Startsida
├── produkt-a/          Översikt, felsökning, FAQ, rutiner
├── produkt-b/
├── produkt-c/
└── gemensamt/          Eskalering, svarsmallar, artikelmall, taggar
mkdocs.yml              Inställningar och meny (nav)
```

## Lägga till en artikel

1. Kopiera mallen från `docs/gemensamt/artikelmall.md` till en ny fil i rätt produktmapp.
2. Lägg till filen under rätt produkt i `nav` i `mkdocs.yml`.

## Byta produktnamn

Sök och ersätt "Produkt A/B/C" i `mkdocs.yml` och under `docs/`. Mappnamnen kan också döpas om – uppdatera då sökvägarna i `nav`.

## Publicering

`.github/workflows/deploy.yml` bygger och publicerar sajten till GitHub Pages vid push till `main`.
Aktivera under **Settings → Pages → Source: GitHub Actions**.
