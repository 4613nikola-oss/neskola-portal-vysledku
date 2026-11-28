# SCHEMA.md – Portál výsledků náborové hry

> Všechna data jsou fiktivní. Údaje „z e-mailu" jsou odhad struktury – **přepiš je podle svého skutečného e-mailu s výsledky** (bez jména, adresy a herního ID).

## 1. Údaje z e-mailu s výsledky (jeden hráč)

| Pole | Typ | Popis |
|---|---|---|
| `hracId` | text | herní kód; v betě fiktivní, začíná `1234` (např. `123402`) |
| `prezdivka` | text | oslovení (fiktivní) |
| `datumRegistrace` | datum | „Registrace" |
| `datumDohrani` | datum / prázdné | „Dohráno" (prázdné = nedohráno) |
| `dokonceno` | ano/ne | odvozeno z `datumDohrani` |
| `casHraniMin` | číslo | „Čistý čas hraní" v minutách |
| `kompetence.<klíč>.skore` | číslo | skóre v % – 5 kompetencí: `logicke` Logické myšlení, `reseni` Řešení problémů, `zodpovednost` Zodpovědnost, `uceni` Učení za běhu, `analyticke` Analytické myšlení |
| `kompetence.<klíč>.percentil` | číslo | percentil 1–99 |
| `celkem.skore`, `celkem.percentil` | číslo | „Celkový výsledek" |
| `ukoly.<úkol>` | číslo / prázdné | výsledek úkolu v % – Akt I: `vitriny, nahrobky, bludiste, sochy` · Akt II: `okna, svicky, krypta` · Akt III: `pismena, rytir, parkour, klenoty`; prázdné = úkol nehrál |

„Hodnocení" (Podprůměrný / Průměrný / Nadprůměrný / Vynikající) se neukládá, počítá se z percentilu (`Data.pasmo`) a v portálu se zobrazuje jazykem silných stránek: Prostor k rozvoji / Dobrý základ / Silná stránka / Výjimečná silná stránka. Hranice percentilů (35 / 65 / 90) jsou odhad.

Beta: přístupový kód **1234** otevře ukázkového hráče `123402` (`Data.BETA_KOD`).

## 2. Doplněná pole (můj předpoklad – v e-mailu nejsou)

| Pole | Typ | Proč |
|---|---|---|
| `skolaId` | text / prázdné | souhrny za školu (*předpoklad*) |
| `trida` | text / prázdné | souhrny za třídu, např. `3.A` (*předpoklad*) |
| `verejnost` | ano/ne | hráč mimo školu (*předpoklad*) |
| `sdilenoSUcitelem` | ano/ne | učitel vidí jednotlivý výsledek jen když ho žák sám sdílí (*předpoklad*) |

Škola: `{ skolaId: text, nazev: text, mesto: text }` (*předpoklad*).

## 3. Dataset (`data.json`)

42 hráčů · 2 školy · 4 třídy (3.A, 4.B, 2.C, 3.C) · 8 z veřejnosti · 8 nedohraných.
Třída 4.B má jen 4 hráče – ukazuje skrytí souhrnu pod prahem.

## 4. Pravidla

- Souhrn třídy až od **5 hráčů** (`Data.PRAH_SOUHRNU`) – mezi hráči jsou nezletilí.
- Žádný žebříček jednotlivců v žádném pohledu.
- Výsledky jako silné stránky a tipy k rozvoji: ≥70 „Silná stránka", 50–69 „Dobrý základ", <50 „Prostor k rozvoji".

## 5. Připravenost na napojení

| Soubor | Co dělá | Při napojení |
|---|---|---|
| `data.js` | `nactiHrace()`, `nactiSkoly()`, `nactiHrace1(id)`, `nactiTridy(skolaId)` | vyměnit `fetch('data.json')` za API |
| `role.js` | `Role.muze(akce, cil)` – kdo co vidí | místo simulace napojit skutečné přihlášení |
| `app.js` | pohledy + směrování | beze změn |

## 6. Adresy pohledů

Hosting artefaktů propouští jen jednoduchý hash (`#nazev`, bez lomítek), proto `#student-123402` místo `#/student/123402`:

`#prihlaseni` (kód 1234) · `#student-<id>` · `#karta-<id>` · `#ucitel-<skola>-<trida>` · `#skola-<skola>` · `#tym` · `#email-<id>`
