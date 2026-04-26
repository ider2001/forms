# Fejlbeskeder — Opskriftsformular

Dette dokument identificerer mulige fejlscenarier for hvert felt i opskriftsformularen og formulerer brugervenlige fejlbeskeder, der kan implementeres, når validering tilføjes.

---

## Feltspecifikke fejlscenarier og beskeder

---

### `name` — Opskriftens navn

| Scenarie        | Fejlbeskrivelse                  | Fejlbesked til brugeren                            |
| --------------- | -------------------------------- | -------------------------------------------------- |
| Tomt felt       | Feltet er ikke udfyldt           | "Du skal give opskriften et navn."                 |
| For kort tekst  | Navnet er under 3 tegn           | "Opskriftens navn skal være mindst 3 tegn."        |
| For langt tekst | Navnet overstiger 100 tegn       | "Opskriftens navn må højst være 100 tegn langt."   |
| Kun mellemrum   | Feltet indeholder kun whitespace | "Opskriftens navn må ikke kun bestå af mellemrum." |

---

### `cuisine` — Køkken

| Scenarie                    | Fejlbeskrivelse                             | Fejlbesked til brugeren                       |
| --------------------------- | ------------------------------------------- | --------------------------------------------- |
| Ingen valgt (valgfrit felt) | Brugeren har ikke valgt et køkken           | _(Ingen fejl — feltet er valgfrit)_           |
| Ugyldig værdi               | Værdien matcher ikke nogen tilladt mulighed | "Vælg venligst et gyldigt køkken fra listen." |

---

### `difficulty` — Sværhedsgrad

| Scenarie                    | Fejlbeskrivelse                               | Fejlbesked til brugeren                 |
| --------------------------- | --------------------------------------------- | --------------------------------------- |
| Ingen valgt (valgfrit felt) | Brugeren har ikke valgt en sværhedsgrad       | _(Ingen fejl — feltet er valgfrit)_     |
| Ugyldig værdi               | Værdien er ikke "Easy", "Medium" eller "Hard" | "Vælg venligst en gyldig sværhedsgrad." |

---

### `prepTimeMinutes` — Forberedelsestid

| Scenarie            | Fejlbeskrivelse         | Fejlbesked til brugeren                                                 |
| ------------------- | ----------------------- | ----------------------------------------------------------------------- |
| Negativ værdi       | Tal under 0             | "Forberedelsestid kan ikke være negativ."                               |
| Ikke et tal         | Tekst i talfelt         | "Forberedelsestid skal angives som et helt tal i minutter."             |
| Urimeligt stort tal | Fx over 1440 (24 timer) | "Forberedelsestid virker usandsynlig — er du sikker på det er korrekt?" |

---

### `cookTimeMinutes` — Tilberedningstid

| Scenarie            | Fejlbeskrivelse         | Fejlbesked til brugeren                                                 |
| ------------------- | ----------------------- | ----------------------------------------------------------------------- |
| Negativ værdi       | Tal under 0             | "Tilberedningstid kan ikke være negativ."                               |
| Ikke et tal         | Tekst i talfelt         | "Tilberedningstid skal angives som et helt tal i minutter."             |
| Urimeligt stort tal | Fx over 1440 (24 timer) | "Tilberedningstid virker usandsynlig — er du sikker på det er korrekt?" |

---

### `servings` — Portioner

| Scenarie            | Fejlbeskrivelse                  | Fejlbesked til brugeren                          |
| ------------------- | -------------------------------- | ------------------------------------------------ |
| Nul eller negativ   | Antal portioner er 0 eller under | "Antallet af portioner skal være mindst 1."      |
| Ikke et tal         | Tekst i talfelt                  | "Portioner skal angives som et helt tal."        |
| Urimeligt stort tal | Fx over 100                      | "Antallet af portioner virker usandsynlig højt." |

---

### `caloriesPerServing` — Kalorier per portion

| Scenarie            | Fejlbeskrivelse | Fejlbesked til brugeren                                   |
| ------------------- | --------------- | --------------------------------------------------------- |
| Negativ værdi       | Tal under 0     | "Kalorier kan ikke være et negativt tal."                 |
| Ikke et tal         | Tekst i talfelt | "Kalorier per portion skal angives som et tal."           |
| Urimeligt stort tal | Fx over 5000    | "Kalorieindholdet virker usandsynlig højt. Er du sikker?" |

---

### `mealType` — Måltidstype

| Scenarie                    | Fejlbeskrivelse               | Fejlbesked til brugeren             |
| --------------------------- | ----------------------------- | ----------------------------------- |
| Ingen valgt (valgfrit felt) | Ingen måltidstype er markeret | _(Ingen fejl — feltet er valgfrit)_ |

---

### `ingredients` — Ingredienser

| Scenarie           | Fejlbeskrivelse                       | Fejlbesked til brugeren                                                 |
| ------------------ | ------------------------------------- | ----------------------------------------------------------------------- |
| Listen er tom      | Ingen ingredienser er tilføjet        | "Du skal tilføje mindst én ingrediens."                                 |
| Tomt felt i listen | Et felt i listen er tomt              | "En ingrediens må ikke være tom. Udfyld eller fjern feltet."            |
| For kort tekst     | En ingrediens er under 2 tegn         | "En ingrediens skal bestå af mindst 2 tegn."                            |
| Duplikater         | Samme ingrediens er tilføjet to gange | "Det ser ud til, at du har tilføjet '\{ingrediens\}' mere end én gang." |
| Kun mellemrum      | Et felt indeholder kun whitespace     | "En ingrediens må ikke kun bestå af mellemrum."                         |

---

### `instructions` — Instruktioner / Trin

| Scenarie           | Fejlbeskrivelse                   | Fejlbesked til brugeren                                       |
| ------------------ | --------------------------------- | ------------------------------------------------------------- |
| Listen er tom      | Ingen trin er tilføjet            | "Du skal tilføje mindst ét tilberedningstrin."                |
| Tomt felt i listen | Et trin i listen er tomt          | "Et trin må ikke være tomt. Beskriv trinnet eller fjern det." |
| For kort tekst     | Et trin er under 10 tegn          | "Et tilberedningstrin skal beskrives med mindst 10 tegn."     |
| Kun mellemrum      | Et trin indeholder kun whitespace | "Et trin må ikke kun bestå af mellemrum."                     |

---

## Generelle fejlscenarier (netværk/API)

| Scenarie         | Fejlbesked til brugeren                                                         |
| ---------------- | ------------------------------------------------------------------------------- |
| Netværksfejl     | "Der opstod en fejl ved afsendelse. Tjek din internetforbindelse og prøv igen." |
| Serverfejl (500) | "Noget gik galt på serveren. Prøv igen om lidt."                                |
| Timeout          | "Anmodningen tog for lang tid. Prøv igen."                                      |

---

## Noter til implementering

- Fejl bør vises **direkte under det relevante felt**, ikke samlet øverst.
- Validering kan ske **on blur** (når brugeren forlader feltet) for bedre UX, frem for kun ved submit.
- Tal-felter valideres på **type** (ikke-tal) og **interval** (negativ/urimeligt høj).
- Liste-felter valideres både på **listen som helhed** (tom liste) og **hvert enkelt element** (tomme strenge, for korte værdier).
