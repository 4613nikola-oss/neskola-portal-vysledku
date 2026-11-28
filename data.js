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

  /** Konkrétní kroky, jak se v kompetenci zlepšit, a odkazy (předpoklad – doplní IT NeŠkola) */
  const ZLEPSENI = {
    logicke:      { kroky: ['Každý den 10 minut logických hádanek.', 'Zkus si naprogramovat jednoduchou hru s pravidly.', 'Vysvětli kamarádovi postup, jak jsi úlohu vyřešil(a).'],
                    odkazy: [['Khan Academy: algoritmy', 'https://cs.khanacademy.org/computing/computer-science/algorithms'], ['Code.org: hodina kódu', 'https://code.org/learn']] },
    reseni:       { kroky: ['Než začneš, napiš si plán ve 3 krocích.', 'Velký problém rozděl na menší části.', 'Když se zasekneš, zkus jiný postup, ne stejný znovu.'],
                    odkazy: [['CodinGame: úlohy jako hra', 'https://www.codingame.com/start'], ['Khan Academy: informatika', 'https://cs.khanacademy.org/computing']] },
    zodpovednost: { kroky: ['Piš si úkoly a termíny do jednoho seznamu.', 'Pracuj v blocích 25 minut bez telefonu.', 'Na konci týdne si zkontroluj, co jsi dotáhl(a).'],
                    odkazy: [['Trello: plánování úkolů', 'https://trello.com'], ['Technika Pomodoro', 'https://cs.wikipedia.org/wiki/Technika_Pomodoro']] },
    uceni:        { kroky: ['Po každém nezdaru si zapiš jednu věc, kterou uděláš jinak.', 'Zkus se naučit něco nového za 20 minut a hned to použij.', 'Ptej se, když něčemu nerozumíš.'],
                    odkazy: [['Khan Academy', 'https://cs.khanacademy.org'], ['Czechitas: kurzy IT', 'https://www.czechitas.cz']] },
    analyticke:   { kroky: ['Udělej si tabulku vlastních výdajů a graf.', 'U zprávy s čísly si zkus najít, co z nich opravdu plyne.', 'Porovnávej data ze dvou zdrojů.'],
                    odkazy: [['Kaggle Learn: data zdarma', 'https://www.kaggle.com/learn'], ['Google Sheets', 'https://sheets.google.com']] }
  };

  /** V jakém oboru se žák s danou silnou stránkou uplatní (předpoklad) */
  const OBORY = {
    logicke:      { obor: 'Programování a vývoj', pozice: ['Programátor/ka', 'Tester/ka softwaru'], odkaz: ['Jak začít s programováním', 'https://code.org/learn'] },
    reseni:       { obor: 'Vývoj a IT podpora', pozice: ['Vývojář/ka', 'IT podpora'], odkaz: ['Cisco akademie: IT základy', 'https://www.netacad.com'] },
    zodpovednost: { obor: 'Testování a řízení projektů', pozice: ['Tester/ka softwaru', 'Projektový manažer/ka'], odkaz: ['Czechitas: testování', 'https://www.czechitas.cz'] },
    uceni:        { obor: 'IT podpora a junior vývoj', pozice: ['IT podpora', 'Junior vývojář/ka'], odkaz: ['Khan Academy: informatika', 'https://cs.khanacademy.org/computing'] },
    analyticke:   { obor: 'Data a analýza', pozice: ['Datový analytik/čka', 'Business analytik/čka'], odkaz: ['Kaggle Learn: data zdarma', 'https://www.kaggle.com/learn'] }
  };
  const UPLATNENI = Object.fromEntries(Object.entries(OBORY).map(([k, v]) => [k, v.pozice]));

  /** 3 akty a 11 úkolů hry */
  const AKTY = [   // [klíč, název, kompetence, kterou úkol hlavně měří (předpoklad)]
    { nazev: 'Akt I',   ukoly: [['vitriny', 'Vitríny', 'analyticke'], ['nahrobky', 'Náhrobky', 'logicke'], ['bludiste', 'Bludiště', 'reseni'], ['sochy', 'Sochy', 'analyticke']] },
    { nazev: 'Akt II',  ukoly: [['okna', 'Okna', 'logicke'], ['svicky', 'Svíčky', 'uceni'], ['krypta', 'Krypta', 'reseni']] },
    { nazev: 'Akt III', ukoly: [['pismena', 'Písmena', 'analyticke'], ['rytir', 'Rytíř', 'zodpovednost'], ['parkour', 'Parkour', 'uceni'], ['klenoty', 'Korunovační klenoty', 'zodpovednost']] }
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
    KOMPETENCE, ZLEPSENI, OBORY, UPLATNENI, AKTY, pasmo, pasmoSkore, pasmoUkolu,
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
