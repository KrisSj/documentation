---
tags:
  - Produkt A
  - Felsökning
---

# Felsökning – Produkt A

!!! tip "Innan du börjar"
    - [ ] Kontrollera driftstatus
    - [ ] Fråga efter version, webbläsare/OS och exakt felmeddelande
    - [ ] Försök återskapa felet i testmiljön

## Exempel: Användaren kan inte logga in

**Symptom**
: Användaren får felmeddelandet _"Felaktiga inloggningsuppgifter"_ trots rätt lösenord.

**Orsak**
: Kontot är låst efter för många misslyckade försök.

**Lösning**

1. Sök upp användaren i admin-gränssnittet.
2. Kontrollera fältet **Kontostatus**.
3. Klicka **Lås upp konto** och be användaren försöka igen.

??? note "Om det inte hjälper"
    Eskalera enligt [eskaleringsrutinen](../gemensamt/eskalering.md) och bifoga loggutdrag.

---

## Nytt fel

Kopiera strukturen ovan (Symptom → Orsak → Lösning) för varje nytt fel.
