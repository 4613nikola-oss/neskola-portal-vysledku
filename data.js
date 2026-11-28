/* ============================================================
   data.js — JEDINÉ místo, kde se načítají data.
   Při napojení na ostrý portál se vymění jen tento soubor:
   místo fetch('data.json') se zavolá skutečné API.
   Struktura odpovídá e-mailu s výsledky (viz SCHEMA.md).
   ============================================================ */
window.Data = (() => {
  let cache = null;
  const nacti = () => (cache ||= fetch('data.json').then(r => r.json()));

  /** 5 kompetencí z e-mailu s výsledky */
  const KOMPETENCE = {
    logicke:      { nazev: 'Logické myšlení',     kratce: 'Logika',     silna: 'Z pravidel rychle vyvodíš, co platí.',            tip: 'Zkus 10 minut denně logické hádanky nebo sudoku.' },
    reseni:       { nazev: 'Řešení problémů',     kratce: 'Řešení',     silna: 'Složitý úkol rozložíš a najdeš cestu ven.',       tip: 'U těžké úlohy si nejdřív napiš plán ve 3 krocích, pak teprve zkoušej.' },
    zodpovednost: { nazev: 'Zodpovědnost',        kratce: 'Zodpovědnost', silna: 'Dotáhneš věci do konce, bez zkratek.',          tip: 'Rozděl velký úkol na malé kousky a odškrtávej je.' },
    uceni:        { nazev: 'Učení za běhu',       kratce: 'Učení',      silna: 'Z každého pokusu se rychle poučíš.',              tip: 'Po nezdaru si zapiš jednu věc, kterou příště uděláš jinak.' },
    analyticke:   { nazev: 'Analytické myšlení',  kratce: 'Analýza',    silna: 'V datech a detailech vidíš souvislosti.',         tip: 'Udělej si v Google Sheets tabulku vlastních výdajů a graf.' }
  };

  /** Kde se může žák s danou silnou stránkou uplatnit (předpoklad) */
  const UPLATNENI = {
    logicke: ['Programátor/ka', 'Tester/ka softwaru'],
    reseni: ['Vývojář/ka', 'IT podpora'],
    zodpovednost: ['Projektový manažer/ka', 'Tester/ka softwaru'],
    uceni: ['Junior vývojář/ka', 'IT podpora'],
    analyticke: ['Datový analytik/čka', 'Business analytik/čka']
  };

  /** 3 akty a 11 úkolů hry */
  const AKTY = [
    { nazev: 'Akt I',   ukoly: [['vitriny', 'Vitríny'], ['nahrobky', 'Náhrobky'], ['bludiste', 'Bludiště'], ['sochy', 'Sochy']] },
    { nazev: 'Akt II',  ukoly: [['okna', 'Okna'], ['svicky', 'Svíčky'], ['krypta', 'Krypta']] },
    { nazev: 'Akt III', ukoly: [['pismena', 'Písmena'], ['rytir', 'Rytíř'], ['parkour', 'Parkour'], ['klenoty', 'Korunovační klenoty']] }
  ];

  /**
   * Hodnocení z e-mailu (Podprůměrný…Vynikající) převedené na jazyk silných stránek.
   * Hranice percentilů jsou odhad podle e-mailu.
   */
  const pasmo = p => p >= 90 ? { t: 'Výjimečná silná stránka', c: 'top' }
                  : p >= 65 ? { t: 'Silná stránka', c: 'ok' }
                  : p >= 35 ? { t: 'Dobrý základ', c: 'mid' }
                  : { t: 'Prostor k rozvoji', c: 'dev' };
  /** Barva a štítek podle skóre v % (kolečko i štítek mají stejnou barvu) */
  const pasmoSkore = v => v >= 85 ? { t: 'Výjimečná silná stránka', c: 'top', b: '#2f5f17' }
                       : v >= 65 ? { t: 'Silná stránka', c: 'ok', b: '#7ab648' }
                       : v >= 50 ? { t: 'Dobrý základ', c: 'mid', b: '#e0b43a' }
                       : { t: 'Prostor k rozvoji', c: 'dev', b: '#e8854a' };
  const pasmoUkolu = s => s >= 90 ? { t: 'Výjimečné', c: 'top' } : s >= 60 ? { t: 'Silné', c: 'ok' } : s >= 50 ? { t: 'Dobré', c: 'mid' } : { t: 'K procvičení', c: 'dev' };

  return {
    KOMPETENCE, UPLATNENI, AKTY, pasmo, pasmoSkore, pasmoUkolu,
    BETA_KOD: '1234',          // fiktivní přístupový kód beta verze
    BETA_HRAC: '123402',       // koho kód 1234 otevře
    PRAH_SOUHRNU: 5,           // souhrn třídy až od 5 hráčů (ochrana nezletilých)
    async nactiHrace() { return (await nacti()).hraci; },
    async nactiSkoly() { return (await nacti()).skoly; },
    async nactiHrace1(id) { return (await nacti()).hraci.find(h => h.hracId === id) || null; },
    async nactiTridy(skolaId) {
      return [...new Set((await nacti()).hraci.filter(x => x.skolaId === skolaId).map(x => x.trida))].sort();
    }
  };
})();
