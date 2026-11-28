/* ============================================================
   role.js — JEDINÉ místo s pravidly, kdo co vidí.
   Pohledy se ptají Role.muze(...) a samy oprávnění neřeší.
   Přihlášení je SIMULACE: při napojení se sem připojí skutečné
   přihlášení (např. token z odkazu v e-mailu) místo `uzivatel`.
   ============================================================ */
window.Role = (() => {
  // Simulovaní uživatelé pro přepínač „Zobrazit jako“
  const DEMO = {
    student: { role: 'student', hracId: '123402', popis: 'Student (Bára, 3.A)' },
    ucitel:  { role: 'ucitel', skolaId: 'javorova', trida: '3.A', popis: 'Učitel 3.A, SŠ Javorová' },
    vedeni:  { role: 'vedeni', skolaId: 'ulesa', popis: 'Vedení, Gymnázium U Lesa' },
    tym:     { role: 'tym', popis: 'Tým IT NeŠkoly' }
  };
  let uzivatel = null;

  function prihlas(u) { uzivatel = u; }
  function odhlas() { uzivatel = null; }
  function kdo() { return uzivatel; }

  /** Přihlášení odkazem z e-mailu (simulace: kód = herní ID) */
  function prihlasOdkazem(hracId) { uzivatel = { role: 'student', hracId, popis: 'Student (přes odkaz z e-mailu)' }; }

  /**
   * muze(akce, cil) → true/false
   * akce: 'student' | 'ucitel' | 'skola' | 'tym' | 'karta'
   */
  function muze(akce, cil = {}) {
    const u = uzivatel;
    if (akce === 'karta') return !!cil.sdileno;            // sdílenou kartu vidí kdokoli s odkazem – jen když ji student sám sdílel
    if (!u) return false;
    if (u.role === 'tym') return true;                      // tým vidí vše jako dnes + náhledy
    switch (akce) {
      case 'student': return u.role === 'student' && u.hracId === cil.hracId;   // jen svůj výsledek
      case 'ucitel':  return (u.role === 'ucitel' && u.skolaId === cil.skolaId && u.trida === cil.trida)
                          || (u.role === 'vedeni' && u.skolaId === cil.skolaId);
      case 'skola':   return (u.role === 'vedeni' || u.role === 'ucitel') && u.skolaId === cil.skolaId;
      case 'tym':     return false;
    }
    return false;
  }

  /** Smí pohled ukázat jednotlivý výsledek? Jen pokud ho student sám sdílel. */
  function smiVidetJednotlivce(hrac) { return !!hrac.sdilenoSUcitelem; }

  /** Výchozí pohled po přihlášení */
  function domov() {
    const u = uzivatel;
    if (!u) return 'prihlaseni';
    if (u.role === 'student') return 'student-' + u.hracId;
    if (u.role === 'ucitel') return 'ucitel-' + u.skolaId + '-' + u.trida.replace('.', '');
    if (u.role === 'vedeni') return 'skola-' + u.skolaId;
    return 'tym';
  }

  return { DEMO, prihlas, prihlasOdkazem, odhlas, kdo, muze, smiVidetJednotlivce, domov };
})();
