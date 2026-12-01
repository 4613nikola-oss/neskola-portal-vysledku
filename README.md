<div align="center">

<a href="https://4613nikola-oss.github.io/neskola-portal-vysledku/"><img src="case-study/slides/slide-1.jpg" alt="Od hry k výsledkům, kterým rozumíš" width="100%"></a>

<br>

[![Živý web](https://img.shields.io/badge/%C5%BDiv%C3%BD%20web-otev%C5%99%C3%ADt-2f5f17?style=for-the-badge)](https://4613nikola-oss.github.io/neskola-portal-vysledku/)
[![Case study](https://img.shields.io/badge/Case%20study-otev%C5%99%C3%ADt-568a35?style=for-the-badge)](https://4613nikola-oss.github.io/neskola-portal-vysledku/case-study/)
[![Prezentace](https://img.shields.io/badge/Prezentace-PDF-7ab648?style=for-the-badge)](prezentace.pdf)

![kód](https://img.shields.io/badge/k%C3%B3d-1234-ffd84d?style=flat-square&labelColor=ffd84d) ![doba](https://img.shields.io/badge/doba-3%20hodiny%20%2813%3A05%E2%80%9316%3A00%29-568a35?style=flat-square&labelColor=568a35) ![role](https://img.shields.io/badge/role-UX%2FUI%20n%C3%A1vrh%20%2B%20prototyp-568a35?style=flat-square&labelColor=568a35) ![nástroje](https://img.shields.io/badge/n%C3%A1stroje-Claude%20%C2%B7%20GitHub%20%C2%B7%20Miro-2f5f17?style=flat-square&labelColor=2f5f17)

</div>

> [!TIP]
> $\color{#2f5f17}{\textsf{\textbf{Vyzkoušej portál:}}}$ otevři živý web, zadej kód $\color{#2f5f17}{\textsf{\textbf{1234}}}$ a v zelené liště nahoře přepínej role Student, Učitel, Vedení školy a IT NeŠkola.

> [!NOTE]
> Všechna data jsou fiktivní. Přihlášení a přepínač rolí jsou $\color{#2f5f17}{\textsf{\textbf{SIMULACE}}}$. Prototyp jsem postavila s pomocí AI (vibecoding v Claude).

<br>

## Obsah

<div align="center">

[![Zadání](https://img.shields.io/badge/1-Zad%C3%A1n%C3%AD%20%E2%86%93-2f5f17?style=for-the-badge)](#zadání)
[![Postup](https://img.shields.io/badge/2-Postup%20%E2%86%93-2f5f17?style=for-the-badge)](#postup)
[![Brainstorming](https://img.shields.io/badge/3-Brainstorming%20%E2%86%93-2f5f17?style=for-the-badge)](#brainstorming)
[![Problém a cíl](https://img.shields.io/badge/4-Probl%C3%A9m%20a%20c%C3%ADl%20%E2%86%93-2f5f17?style=for-the-badge)](#problém-a-cíl)
[![Návrh](https://img.shields.io/badge/5-N%C3%A1vrh%20%E2%86%93-568a35?style=for-the-badge)](#návrh)
[![Řešení: student](https://img.shields.io/badge/6-%C5%98e%C5%A1en%C3%AD%3A%20student%20%E2%86%93-568a35?style=for-the-badge)](#řešení-student)
[![Řešení: učitel a IT NeŠkola](https://img.shields.io/badge/7-%C5%98e%C5%A1en%C3%AD%3A%20u%C4%8Ditel%20a%20IT%20Ne%C5%A0kola%20%E2%86%93-568a35?style=for-the-badge)](#řešení-učitel-a-it-neškola)
[![Pravidla a ochrana dat](https://img.shields.io/badge/8-Pravidla%20a%20ochrana%20dat%20%E2%86%93-568a35?style=for-the-badge)](#pravidla-a-ochrana-dat)
[![Technické řešení](https://img.shields.io/badge/9-Technick%C3%A9%20%C5%99e%C5%A1en%C3%AD%20%E2%86%93-7ab648?style=for-the-badge)](#technické-řešení)
[![Iterace](https://img.shields.io/badge/10-Iterace%20%E2%86%93-7ab648?style=for-the-badge)](#iterace)
[![Co dál](https://img.shields.io/badge/11-Co%20d%C3%A1l%20%E2%86%93-7ab648?style=for-the-badge)](#co-dál)

</div>

<br>

## Zadání

Portál s výsledky náborové hry dnes slouží jen týmu IT NeŠkoly. $\color{#2f5f17}{\textsf{\textbf{Úkol:}}}$ navrhnout a postavit prototyp, ve kterém výsledky srozumitelně uvidí i $\color{#2f5f17}{\textsf{\textbf{studenti}}}$ a $\color{#2f5f17}{\textsf{\textbf{učitelé}}}$, každý ve vlastním pohledu.

| Požadavek ze zadání | Jak je splněný | |
|:--|:--|:--:|
| $\color{#2f5f17}{\textsf{\textbf{Pohled studenta na mobilu}}}$, přístup z e-mailu | odkaz i QR kód, navrženo nejdřív pro mobil | ![splněno](https://img.shields.io/badge/spln%C4%9Bno-7ab648?style=flat-square&labelColor=7ab648) |
| $\color{#2f5f17}{\textsf{\textbf{Pohled učitele}}}$ se souhrny, bez jmen | jen souhrny, souhrn až od 5 hráčů | ![splněno](https://img.shields.io/badge/spln%C4%9Bno-7ab648?style=flat-square&labelColor=7ab648) |
| $\color{#2f5f17}{\textsf{\textbf{Přepínač rolí}}}$ (simulace) | zelená lišta se štítkem SIMULACE | ![splněno](https://img.shields.io/badge/spln%C4%9Bno-7ab648?style=flat-square&labelColor=7ab648) |
| $\color{#2f5f17}{\textsf{\textbf{Silné stránky}}}$, ne hodnocení člověka | Silná stránka · Dobrý základ · Prostor k rozvoji | ![splněno](https://img.shields.io/badge/spln%C4%9Bno-7ab648?style=flat-square&labelColor=7ab648) |
| $\color{#2f5f17}{\textsf{\textbf{Žádný žebříček}}}$ jednotlivců | jen vlastní pozice, nikdy jména ostatních | ![splněno](https://img.shields.io/badge/spln%C4%9Bno-7ab648?style=flat-square&labelColor=7ab648) |
| $\color{#2f5f17}{\textsf{\textbf{Data na jednom místě}}}$ | `data.js` | ![splněno](https://img.shields.io/badge/spln%C4%9Bno-7ab648?style=flat-square&labelColor=7ab648) |
| $\color{#2f5f17}{\textsf{\textbf{Role na jednom místě}}}$ | `role.js` | ![splněno](https://img.shields.io/badge/spln%C4%9Bno-7ab648?style=flat-square&labelColor=7ab648) |
| $\color{#2f5f17}{\textsf{\textbf{Každý pohled má adresu}}}$ | `#student-…` `#ucitel-…` `#skola-…` `#tym` | ![splněno](https://img.shields.io/badge/spln%C4%9Bno-7ab648?style=flat-square&labelColor=7ab648) |

<br>

## Postup

<img src="case-study/slides/slide-2.jpg" alt="Jak jsem postupovala" width="100%">

| Krok | Co jsem dělala |
|:--|:--|
| ![1](https://img.shields.io/badge/1-Zad%C3%A1n%C3%AD-2f5f17?style=flat-square&labelColor=2f5f17) | přečetla jsem si zadání: co má portál umět a jaká pravidla platí |
| ![2](https://img.shields.io/badge/2-Research%20konkurence-2f5f17?style=flat-square&labelColor=2f5f17) | podívala jsem se, jak to dělají jiní, inspirovala mě třeba estonská Kood/Jõhvi |
| ![3](https://img.shields.io/badge/3-Brainstorming-2f5f17?style=flat-square&labelColor=2f5f17) | v Miru: problémy, cílová skupina a nápady |
| ![4](https://img.shields.io/badge/4-Ot%C3%A1zky%20%C5%99editeli-568a35?style=flat-square&labelColor=568a35) | než jsem začala stavět, ptala jsem se osobně ředitele IT NeŠkoly |
| ![5](https://img.shields.io/badge/5-Aplikace%20a%20vizu%C3%A1l-568a35?style=flat-square&labelColor=568a35) | web a jeho vzhled jsem postavila s pomocí AI a průběžně upravovala |
| ![6](https://img.shields.io/badge/6-Sd%C3%ADlen%C3%AD-568a35?style=flat-square&labelColor=568a35) | GitHub, GitHub Pages, odkaz a QR kód pro kohokoli |
| ![7](https://img.shields.io/badge/7-Test-7ab648?style=flat-square&labelColor=7ab648) | hned potom to na svém mobilu vyzkoušel můj spolusedící |
| ![8](https://img.shields.io/badge/8-Prezentace-7ab648?style=flat-square&labelColor=7ab648) | nakonec jsem vše shrnula do prezentace |

$\color{#2f5f17}{\textsf{\textbf{Kde je co uložené:}}}$ ![Miro](https://img.shields.io/badge/Miro-brainstorming-2f5f17?style=flat-square&labelColor=2f5f17) ![GitHub](https://img.shields.io/badge/GitHub-k%C3%B3d%2C%20data%2C%20prezentace-2f5f17?style=flat-square&labelColor=2f5f17) ![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-%C5%BEiv%C3%BD%20web-2f5f17?style=flat-square&labelColor=2f5f17)

<br>

## Brainstorming

<img src="case-study/slides/slide-3.jpg" alt="Štítky z brainstormingu" width="100%">

| ![Student](https://img.shields.io/badge/Student-ffd84d?style=flat-square&labelColor=ffd84d) | ![Učitel](https://img.shields.io/badge/U%C4%8Ditel-cfe6b8?style=flat-square&labelColor=cfe6b8) | ![Pravidla](https://img.shields.io/badge/Pravidla-fbd9c2?style=flat-square&labelColor=fbd9c2) |
|:--|:--|:--|
| Co mi výsledek říká? | Kolik žáků hrálo? | Učitel vidí jen souhrny |
| Jsem dobrý, nebo ne? | V čem je třída silná? | Ukázka schopností, ne známky |
| V čem se zlepšit? | Jak zlepšit hodiny? | Přístup přes odkaz nebo QR kód |
| Vím, co dál? | | |

<!-- Screenshoty z Miro boardu: přidej je do docs/miro/ a odkomentuj řádek níže -->
<!-- <img src="docs/miro/brainstorming.png" alt="Brainstorming v Miru" width="100%"> -->

$\color{#2f5f17}{\textsf{\textbf{Z e-mailu s výsledky}}}$ (podrobně v [SCHEMA.md](SCHEMA.md)): 5 kompetencí se skóre a percentilem · 3 akty a 11 úkolů · registrace, dohrání a čistý čas hraní.

<br>

## Problém a cíl

<img src="case-study/slides/slide-4.jpg" alt="Problém a cíl" width="100%">

> [!WARNING]
> $\color{#2f5f17}{\textsf{\textbf{Problém:}}}$ student dostal e-mail s výsledkem, ale nevěděl, v čem se zlepšit, jak si vede celkově, ani jestli nezměnit obor. Učitelé výsledky neviděli vůbec.

> [!TIP]
> $\color{#2f5f17}{\textsf{\textbf{Cíl:}}}$
> - $\color{#2f5f17}{\textsf{\textbf{Žák}}}$ vidí, jak si vede celkově a kde se může uplatnit.
> - $\color{#2f5f17}{\textsf{\textbf{Učitel}}}$ vidí slabiny třídy a ví, jak zlepšit hodiny, aby žáci po škole našli práci.
> - $\color{#2f5f17}{\textsf{\textbf{Po dohrání hry}}}$ může student studovat na IT NeŠkole a získat praxi na projektech pro firmy.

<br>

## Návrh

<img src="case-study/slides/slide-5.jpg" alt="Návrh" width="100%">

$\color{#2f5f17}{\textsf{\textbf{Jeden portál, tři pohledy:}}}$ e-mail → odkaz nebo QR kód → kód → pohled podle role.

| Pohled | Adresa | Co vidí |
|:--|:--|:--|
| ![Student](https://img.shields.io/badge/Student-7ab648?style=flat-square&labelColor=7ab648) | [`#student-123402`](https://4613nikola-oss.github.io/neskola-portal-vysledku/#student-123402) | svůj výsledek, silné stránky, pozici, kroky ke zlepšení, obory |
| ![Učitel](https://img.shields.io/badge/U%C4%8Ditel-568a35?style=flat-square&labelColor=568a35) | `#ucitel-javorova-3A` | souhrn třídy bez jmen, úkoly, tipy do hodin |
| ![Vedení školy](https://img.shields.io/badge/Veden%C3%AD%20%C5%A1koly-568a35?style=flat-square&labelColor=568a35) | `#skola-ulesa` | souhrn za všechny třídy školy |
| ![IT NeŠkola](https://img.shields.io/badge/IT%20Ne%C5%A0kola-2f5f17?style=flat-square&labelColor=2f5f17) | `#tym` | nábor podle škol, průchod hrou, kde se hráči zasekli a proč |

<br>

## Řešení: student

<img src="case-study/slides/slide-6.jpg" alt="Řešení pro studenta" width="100%">

| | Co student vidí |
|:--:|:--|
| ![Ví, jak si vede](https://img.shields.io/badge/V%C3%AD%2C%20jak%20si%20vede-7ab648?style=flat-square&labelColor=7ab648) | silná stránka zeleně v nadpisu · pozice „lepší než X % hráčů“ bez jmen ostatních |
| ![Rozumí výsledku](https://img.shields.io/badge/Rozum%C3%AD%20v%C3%BDsledku-568a35?style=flat-square&labelColor=568a35) | paprskový graf proti průměru · procenta v barevných kolečkách · cesta hrou po 11 úkolech |
| ![Ví, co dál](https://img.shields.io/badge/V%C3%AD%2C%20co%20d%C3%A1l-2f5f17?style=flat-square&labelColor=2f5f17) | 3 kroky ke zlepšení s odkazy · obory, kde se uplatní · nabídka studia na IT NeŠkole |

$\color{#2f5f17}{\textsf{\textbf{Barvy koleček podle procent:}}}$ ![pod 50 %](https://img.shields.io/badge/pod%2050%20%25-e8854a?style=flat-square&labelColor=e8854a) ![od 50 %](https://img.shields.io/badge/od%2050%20%25-e0b43a?style=flat-square&labelColor=e0b43a) ![od 65 %](https://img.shields.io/badge/od%2065%20%25-7ab648?style=flat-square&labelColor=7ab648) ![od 85 %](https://img.shields.io/badge/od%2085%20%25-2f5f17?style=flat-square&labelColor=2f5f17)

<br>

## Řešení: učitel a IT NeŠkola

<img src="case-study/slides/slide-7.jpg" alt="Řešení pro učitele a IT NeŠkolu" width="100%">

| ![Učitel](https://img.shields.io/badge/U%C4%8Ditel-568a35?style=flat-square&labelColor=568a35) | ![IT NeŠkola](https://img.shields.io/badge/IT%20Ne%C5%A0kola-2f5f17?style=flat-square&labelColor=2f5f17) |
|:--|:--|
| kolik žáků hrálo, dohrálo a $\color{#2f5f17}{\textsf{\textbf{otevřelo, ale nedohrálo}}}$ | nábor podle škol a veřejnosti |
| v čem je třída silná proti průměru škol | průchod hrou po úkolech |
| u každého úkolu $\color{#2f5f17}{\textsf{\textbf{co měří}}}$ a jak ho třída zvládla | $\color{#2f5f17}{\textsf{\textbf{rozklik skupiny: kde se zasekli a proč}}}$ |
| $\color{#2f5f17}{\textsf{\textbf{Jak zlepšit hodiny}}}$ a podklad na třídnickou hodinu | náhled, jak portál vidí student a učitel |

<br>

## Pravidla a ochrana dat

> [!IMPORTANT]
> - Mezi hráči jsou nezletilí: $\color{#2f5f17}{\textsf{\textbf{učitel vidí jen souhrny}}}$, souhrn třídy až $\color{#2f5f17}{\textsf{\textbf{od 5 hráčů}}}$.
> - $\color{#2f5f17}{\textsf{\textbf{Žádný žebříček}}}$ jednotlivců v žádném pohledu.
> - Výsledky jsou $\color{#2f5f17}{\textsf{\textbf{silné stránky a tipy}}}$, ne hodnocení člověka.
> - Každý student vidí jen svůj výsledek. V repozitáři jsou jen fiktivní data.

<br>

## Technické řešení

| Soubor | K čemu slouží |
|:--|:--|
| `index.html` | vzhled a styly v barvách IT NeŠkoly |
| `app.js` | pohledy a adresy |
| `data.js` | $\color{#2f5f17}{\textsf{\textbf{jediné}}}$ místo načítání dat, kompetence, úkoly, obory, odkazy |
| `role.js` | $\color{#2f5f17}{\textsf{\textbf{jediné}}}$ místo pravidel, kdo co vidí |
| `data.json` | fiktivní data: 42 hráčů, 2 školy, 4 třídy, veřejnost |
| `SCHEMA.md` | popis dat a předpoklady |
| `case-study/` | case study do portfolia |

> [!NOTE]
> $\color{#2f5f17}{\textsf{\textbf{Připraveno na napojení:}}}$ stačí vyměnit `data.js` za skutečné API a do `role.js` připojit skutečné přihlášení. Pohledy v `app.js` zůstanou beze změny.

<br>

## Iterace

| Kolo | Co se změnilo |
|:--:|:--|
| ![1](https://img.shields.io/badge/1-2f5f17?style=flat-square&labelColor=2f5f17) | struktura dat, tři pohledy, branding IT NeŠkoly |
| ![2](https://img.shields.io/badge/2-2f5f17?style=flat-square&labelColor=2f5f17) | podle skutečného e-mailu: 5 kompetencí, 3 akty, animovaný graf, kód 1234 |
| ![3](https://img.shields.io/badge/3-568a35?style=flat-square&labelColor=568a35) | zveřejnění na GitHub Pages, odkaz a QR kód |
| ![4](https://img.shields.io/badge/4-568a35?style=flat-square&labelColor=568a35) | barevná kolečka, zelená lišta s přepínačem rolí, prezentace |
| ![5](https://img.shields.io/badge/5-7ab648?style=flat-square&labelColor=7ab648) | lidštější texty, pozice bez žebříčku, kroky ke zlepšení, obory |
| ![6](https://img.shields.io/badge/6-7ab648?style=flat-square&labelColor=7ab648) | co měří každý úkol, „kde se zasekli a proč“, studium na IT NeŠkole |
| ![7](https://img.shields.io/badge/7-2f5f17?style=flat-square&labelColor=2f5f17) | case study a tohle README |

Po každém kole jsem web prošla očima studenta, učitele a IT NeŠkoly a upravila, co nedávalo smysl. Hned jak byl web a QR kód hotový, dala jsem ho vyzkoušet spolusedícímu na jeho vlastním mobilu, abych ověřila, že vše funguje i na cizím telefonu.

<br>

## Co dál

<img src="case-study/slides/slide-8.jpg" alt="Co dál" width="100%">

![1](https://img.shields.io/badge/1-st%C3%A1%C5%BEe%20u%20firem-2f5f17?style=flat-square&labelColor=2f5f17) ![2](https://img.shields.io/badge/2-skute%C4%8Dn%C3%A1%20data%20a%20p%C5%99ihl%C3%A1%C5%A1en%C3%AD-2f5f17?style=flat-square&labelColor=2f5f17) ![3](https://img.shields.io/badge/3-testov%C3%A1n%C3%AD%20s%20u%C5%BEivateli-568a35?style=flat-square&labelColor=568a35) ![4](https://img.shields.io/badge/4-v%C3%BDvoj%20v%20%C4%8Dase-568a35?style=flat-square&labelColor=568a35) ![5](https://img.shields.io/badge/5-dal%C5%A1%C3%AD%20hra%20pro%20m%C4%9B%C5%99en%C3%AD%20zlep%C5%A1en%C3%AD-7ab648?style=flat-square&labelColor=7ab648)

<br>

<div align="center">

$\color{#2f5f17}{\textsf{\textbf{Nikola Palusková}}}$ · nikola.paluskova@seznam.cz

<sub>Přiřazení úkolů ke kompetencím, hranice štítků, odkazy a obory jsou můj odhad (v e-mailu nejsou). Najdeš je v `data.js`.</sub>

</div>
