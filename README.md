# Portál výsledků náborové hry · IT NeŠkola

**Prototyp portálu, kde výsledky náborové hry srozumitelně vidí student, učitel i tým IT NeŠkoly.**
Zadání z bootcampu IT NeŠkoly (přijímací řízení), 28. 11. 2026. Autorka: **Nikola Palusková**, UX/UI návrh a prototyp. Doba práce: **3 hodiny** (13:05–16:00) od zadání po poslední úpravu.

| | |
|---|---|
| **Živý web** | https://4613nikola-oss.github.io/neskola-portal-vysledku/ · kód **1234** |
| **Case study** | https://4613nikola-oss.github.io/neskola-portal-vysledku/case-study/ |
| **Prezentace (3 min)** | [prezentace.pdf](prezentace.pdf) |
| **Popis dat** | [SCHEMA.md](SCHEMA.md) |

> Všechna data jsou fiktivní. Přihlášení a přepínač rolí jsou **SIMULACE**. Prototyp jsem postavila s pomocí AI (vibecoding v Claude).

![Úvod](case-study/slides/slide-1.jpg)

---

## Obsah
1. [Zadání](#1-zadání)
2. [Postup](#2-postup)
3. [Výzkum a brainstorming](#3-výzkum-a-brainstorming)
4. [Problém a cíl](#4-problém-a-cíl)
5. [Návrh](#5-návrh)
6. [Řešení: student](#6-řešení-student)
7. [Řešení: učitel a IT NeŠkola](#7-řešení-učitel-a-it-neškola)
8. [Pravidla a ochrana dat](#8-pravidla-a-ochrana-dat)
9. [Technické řešení](#9-technické-řešení)
10. [Iterace: jak se prototyp vyvíjel](#10-iterace-jak-se-prototyp-vyvíjel)
11. [Co dál](#11-co-dál)

---

## 1. Zadání

Portál s výsledky náborové hry dnes slouží jen týmu IT NeŠkoly. Úkol: navrhnout a postavit prototyp, ve kterém výsledky srozumitelně uvidí i **studenti** a **učitelé**, každý ve vlastním pohledu.

Povinné body ze zadání a jak jsou splněné:

| Požadavek | Řešení |
|---|---|
| Pohled studenta na mobilu, přístup odkazem z e-mailu | `#student-123402`, odkaz i QR kód, navrženo nejdřív pro mobil |
| Pohled učitele se souhrny za třídu, bez jmen | `#ucitel-javorova-3A`, jen souhrny, souhrn až od 5 hráčů |
| Přepínač rolí (simulace přihlášení) | zelená lišta nahoře se štítkem SIMULACE |
| Silné stránky a tipy k rozvoji, ne hodnocení člověka | „Silná stránka / Dobrý základ / Prostor k rozvoji“ |
| Žádný žebříček jednotlivců | student vidí jen svou pozici („lepší než X % hráčů“), nikdy jména ostatních |
| Data na jednom místě | `data.js` |
| Role na jednom místě | `role.js` |
| Každý pohled má adresu | `#student-…`, `#ucitel-…`, `#skola-…`, `#tym` |

## 2. Postup

![Postup](case-study/slides/slide-2.jpg)

1. **Zadání:** sepsala jsem, co portál musí umět a jaká pravidla platí.
2. **Výzkum:** z e-mailu s výsledky hry jsem odvodila strukturu dat (5 kompetencí, percentily, 3 akty a 11 úkolů).
3. **Brainstorming v Miru:** kdo výsledky čte a co potřebuje.
4. **Návrh a prototyp:** web jsem postavila s pomocí AI a průběžně ho upravovala.
5. **Zveřejnění:** GitHub Pages, odkaz a QR kód pro kohokoli.

**Kde je co uložené:**
- **Miro:** brainstorming a štítky
- **GitHub:** kód, fiktivní data, popis dat, prezentace
- **GitHub Pages:** živý web a case study

## 3. Výzkum a brainstorming

![Výzkum](case-study/slides/slide-3.jpg)

Štítky z brainstormingu jsem roztřídila do tří skupin:

- **Student:** Co mi výsledek říká? Jsem dobrý, nebo ne? V čem se zlepšit? Vím, co dál?
- **Učitel:** Kolik žáků hrálo? V čem je třída silná? Jak zlepšit hodiny?
- **Pravidla:** Učitel vidí jen souhrny · Ukázka schopností, ne známky · Přístup přes odkaz nebo QR kód

<!-- Screenshoty z Miro boardu: přidej je do složky docs/miro/ a odkomentuj řádek níže -->
<!-- ![Brainstorming v Miru](docs/miro/brainstorming.png) -->

**Co jsem zjistila z e-mailu s výsledky** (podrobně v [SCHEMA.md](SCHEMA.md)):
- 5 kompetencí: logické myšlení, řešení problémů, zodpovědnost, učení za běhu, analytické myšlení
- u každé skóre v % a percentil
- 3 akty a 11 úkolů (Vitríny … Korunovační klenoty)
- registrace, datum dohrání, čistý čas hraní

## 4. Problém a cíl

![Problém a cíl](case-study/slides/slide-4.jpg)

**Problém:** student dostal e-mail s výsledkem, ale nevěděl, v čem se zlepšit, jak si vede celkově, ani jestli nezměnit obor. Učitelé výsledky neviděli vůbec.

**Cíl:**
- **Žák** vidí, jak si vede celkově a kde se může uplatnit.
- **Učitel** vidí slabiny třídy a ví, jak zlepšit hodiny, aby žáci po škole našli práci.
- **Po dohrání hry** může student studovat na IT NeŠkole a získat praxi na projektech pro firmy.

## 5. Návrh

![Návrh](case-study/slides/slide-5.jpg)

Jeden portál, tři pohledy: **e-mail → odkaz nebo QR kód → kód → pohled podle role.** V betě stačí kód **1234**.

| Pohled | Adresa | Co vidí |
|---|---|---|
| Student | `#student-123402` | svůj výsledek, silné stránky, pozici, kroky ke zlepšení, obory |
| Učitel | `#ucitel-javorova-3A` | souhrn třídy bez jmen, úkoly, tipy do hodin |
| Vedení školy | `#skola-ulesa` | souhrn za všechny třídy školy |
| IT NeŠkola | `#tym` | nábor podle škol, průchod hrou, kde se hráči zasekli a proč |

## 6. Řešení: student

![Řešení pro studenta](case-study/slides/slide-6.jpg)

- **Silná stránka hned v nadpisu**, zvýrazněná zeleně
- **Jak si vedeš celkově:** barevná škála s pozicí „lepší než X % hráčů“, bez jmen ostatních
- **Paprskový graf** profilu proti průměru (animovaný)
- **Procenta v barevných kolečkách:** barva podle procent (oranžová < 50 %, žlutá od 50 %, zelená od 65 %, tmavě zelená od 85 %)
- **Cesta hrou:** 3 akty a 11 úkolů, u nedohrané hry vidí, čím pokračovat
- **Jak se zlepšit:** 3 konkrétní kroky a odkazy na kurzy zdarma
- **V jakém oboru se uplatníš:** 2 obory podle silných stránek, pozice a odkaz, jak začít
- **Po dohrání:** nabídka studia na IT NeŠkole a praxe na projektech pro firmy

## 7. Řešení: učitel a IT NeŠkola

![Řešení pro učitele a IT NeŠkolu](case-study/slides/slide-7.jpg)

**Učitel**
- kolik žáků hrálo, dohrálo a **otevřelo, ale nedohrálo**
- v čem je třída silná proti průměru všech škol (paprskový graf)
- u každého úkolu **co měří**, kolik žáků se k němu dostalo a jak ho třída zvládla
- „Co s tím“: konkrétní tip a **Jak zlepšit hodiny** (podklad na třídnickou hodinu ke zkopírování)
- **Kde se třída uplatní** a materiály k procvičení slabiny

**IT NeŠkola**
- nábor podle škol a veřejnosti, průchod hrou
- **rozklik skupiny: kde se zasekli a proč**
- náhled, jak portál vidí student, učitel a vedení školy

## 8. Pravidla a ochrana dat

- Mezi hráči jsou nezletilí, proto **učitel vidí jen souhrny** a souhrn třídy se zobrazí **až od 5 hráčů** (třída 4.B má 4 hráče a souhrn se skryje).
- **Žádný žebříček jednotlivců** v žádném pohledu.
- Výsledky jsou formulované jako **silné stránky a tipy**, ne jako hodnocení člověka.
- Každý student vidí jen svůj výsledek. Herní kód slouží jen k přístupu.
- V repozitáři nejsou skutečná jména, e-maily ani herní ID, jen fiktivní data.

## 9. Technické řešení

```
index.html   vzhled a styly (barvy a písmo IT NeŠkoly)
app.js       pohledy a adresy (#student-…, #ucitel-…, #skola-…, #tym)
data.js      JEDINÉ místo načítání dat + popis kompetencí, úkolů, oborů a odkazů
role.js      JEDINÉ místo pravidel, kdo co vidí (Role.muze)
data.json    fiktivní dataset: 42 hráčů, 2 školy, 4 třídy, veřejnost, 8 nedohraných
SCHEMA.md    struktura dat a předpoklady
case-study/  case study do portfolia
```

**Připravenost na napojení:** při napojení na ostrý portál se vymění jen `data.js` (místo `fetch('data.json')` skutečné API) a do `role.js` se připojí skutečné přihlášení. Pohledy v `app.js` zůstanou beze změny.

**Spuštění lokálně:** stáhni repozitář a v jeho složce spusť `python3 -m http.server`, pak otevři `http://localhost:8000`.

## 10. Iterace: jak se prototyp vyvíjel

| Kolo | Co se změnilo |
|---|---|
| 1 | Struktura dat, tři pohledy, branding IT NeŠkoly |
| 2 | Přestavba podle skutečného e-mailu: 5 kompetencí, 3 akty, animovaný paprskový graf, kód 1234 |
| 3 | Zveřejnění na GitHub Pages, odkaz a QR kód |
| 4 | Procenta v barevných kolečkách, zelená lišta a výrazný přepínač rolí, prezentace |
| 5 | Lidštější texty, celková pozice bez žebříčku, kroky ke zlepšení s odkazy, obory |
| 6 | Úkoly s tím, co měří, rozklik „kde se zasekli a proč“, studium na IT NeŠkole po dohrání |
| 7 | Case study a podrobné README |

Po každém kole jsem web prošla očima studenta, učitele a IT NeŠkoly a upravila, co nedávalo smysl. Například procenta u úkolů nejdřív jen říkala, kolik žáků se k úkolu dostalo. Doplnila jsem proto, co který úkol měří, a doporučení, co s tím.

## 11. Co dál

![Co dál](case-study/slides/slide-8.jpg)

1. Zajistit spolupráci s firmami na stážích
2. Napojit skutečná data a přihlášení
3. Otestovat s uživateli (studenti a učitelé)
4. Průběžný vývoj v čase
5. Navrhnout další hru, která změří zlepšení

---

**Předpoklady:** přiřazení úkolů ke kompetencím, hranice štítků, odkazy ke zlepšení a obory jsou můj odhad (v e-mailu nejsou). Jsou v `data.js` (`AKTY`, `ZLEPSENI`, `OBORY`) a dají se snadno upravit.

Nikola Palusková · nikola.paluskova@seznam.cz
