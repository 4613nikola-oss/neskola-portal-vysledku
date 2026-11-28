/* ============================================================
   app.js — pohledy a směrování. Data bere jen z Data.*,
   oprávnění jen z Role.*. Každý pohled má vlastní adresu:
     #prihlaseni            vstup do bety (kód 1234) – SIMULACE
     #student-123402        pohled studenta (odkaz z e-mailu / QR)
     #karta-123402          karta, kterou student sám sdílí
     #ucitel-javorova-3A    pohled učitele (třída)
     #skola-ulesa           pohled vedení školy
     #tym                   pohled IT NeŠkoly
     #email-123402          návrh nového e-mailu s výsledky
   ============================================================ */
{
const PORTAL_URL = 'https://4613nikola-oss.github.io/neskola-portal-vysledku/';
const app = document.getElementById('app');
const K = Data.KOMPETENCE, KEYS = Object.keys(K), AKTY = Data.AKTY;
const VSECHNY_UKOLY = AKTY.flatMap(a => a.ukoly);
const kartaSdilena = new Set();
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const avg = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : null;
const kAvg = (hraci, k) => avg(hraci.map(h => h.kompetence[k].skore));
const kAvgAll = hraci => Object.fromEntries(KEYS.map(k => [k, kAvg(hraci, k)]));
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const tridaKey = t => t.replace('.', '');
const datum = d => d ? d.split('-').reverse().map(Number).join('. ') : '–';
const cas = m => `${Math.floor(m / 60)} h ${m % 60} min`;
const hotovo = h => VSECHNY_UKOLY.filter(([u]) => h.ukoly[u] != null).length;
const poradi = h => KEYS.slice().sort((a, b) => h.kompetence[b].percentil - h.kompetence[a].percentil);
const simTag = '<span class="tag">SIMULACE</span>';
const preview = () => Role.kdo()?.role === 'tym' ? `<div class="preview">Náhled IT NeŠkoly: takhle to vidí uživatel</div>` : '';
const denied = msg => `<div class="card login"><div class="bar"></div><h2>Sem nemáš přístup</h2><p>${esc(msg)}</p><a class="btn" href="#${Role.domov()}">Zpět na můj pohled</a></div>`;

/* ---------- animovaný paprskový graf (radar) ---------- */
function radar(series, label) {
  const cx = 180, cy = 150, R = 98, n = KEYS.length;
  const pt = (i, v) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [Math.cos(a) * R * v / 100, Math.sin(a) * R * v / 100]; };
  const ring = v => KEYS.map((_, i) => pt(i, v).map(x => x.toFixed(1)).join(',')).join(' ');
  const grid = [20, 40, 60, 80, 100].map(v => `<polygon points="${ring(v)}" class="rg"/>`).join('')
    + KEYS.map((_, i) => { const [x, y] = pt(i, 100); return `<line x1="0" y1="0" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="rg"/>`; }).join('');
  const labels = KEYS.map((k, i) => { const [x, y] = pt(i, 122); const anchor = Math.abs(x) < 8 ? 'middle' : x > 0 ? 'start' : 'end';
    return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anchor}" class="rl">${esc(K[k].kratce)}</text>`; }).join('');
  const polys = series.map((s, j) => {
    const pts = KEYS.map((k, i) => pt(i, s.vals[k] ?? 0).map(x => x.toFixed(1)).join(',')).join(' ');
    const dots = s.cls === 'me' ? KEYS.map((k, i) => { const [x, y] = pt(i, s.vals[k] ?? 0); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" class="rd"/>`; }).join('') : '';
    return `<g class="grow" style="animation-delay:${j * .25}s"><polygon points="${pts}" class="rp ${s.cls}"/>${dots}</g>`;
  }).join('');
  return `<svg viewBox="0 0 360 300" class="radar" role="img" aria-label="${esc(label)}"><g transform="translate(${cx},${cy})">${grid}${polys}${labels}</g></svg>`;
}
const radarLegend = (a, b) => `<div class="legend"><span><i class="me"></i>${esc(a)}</span>${b ? `<span><i class="av"></i>${esc(b)}</span>` : ''}</div>`;

/* ---------- řádky s animovanými pruhy ---------- */
function rows(items, legend) {
  return items.map((it, n) => `
    <div class="row">
      <div><strong>${esc(it.label)}</strong>${it.sub ? `<br><span class="small muted">${it.sub}</span>` : ''}</div>
      <div class="track">${it.v != null ? `<div class="fill" style="width:${it.v}%;background:${Data.pasmoSkore(it.v).b};animation-delay:${n * .07}s"></div>` : ''}
        ${it.avg != null ? `<div class="avg" style="left:calc(${it.avg}% - 1px)"></div>` : ''}</div>
      <div class="num">${it.v != null ? `<div class="ring" style="--p:${it.v};--c:${Data.pasmoSkore(it.v).b};animation-delay:${n * .07}s"><span>${esc(it.v)}<small>%</small></span></div>` : '–'}${it.pill ? `<span class="pill ${it.pill.c}">${esc(it.pill.t)}</span>` : ''}</div>
    </div>`).join('') + (legend || '');
}

/* ---------- cesta hrou: 3 akty, 11 úkolů ---------- */
function cesta(h) {
  let n = 0;
  return `<div class="journey">${AKTY.map(a => `
    <div class="act"><div class="actname">${esc(a.nazev)}</div><div class="nodes">
      ${a.ukoly.map(([u, nazev]) => { const s = h.ukoly[u], p = s != null ? Data.pasmoUkolu(s) : null; n++;
        return `<div class="node ${p ? p.c : 'lock'}" style="animation-delay:${n * .08}s">
          <div class="dot">${s != null ? s + '%' : '<span aria-hidden="true">?</span>'}</div>
          <div class="nn">${esc(nazev)}</div>${p ? `<div class="nt">${esc(p.t)}</div>` : '<div class="nt">čeká na tebe</div>'}</div>`; }).join('')}
    </div></div>`).join('')}</div>
    <div class="legend"><span><i class="k-top"></i>výjimečné</span><span><i class="k-ok"></i>silné</span><span><i class="k-mid"></i>dobré</span><span><i class="k-dev"></i>k procvičení</span></div>`;
}

/* ---------- vstup do bety ---------- */
function vPrihlaseni() {
  return `<div class="login">
    <div class="bar"></div>
    <h1>Tvoje výsledky z náborové hry</h1>
    <p>Zadej kód z e-mailu. V beta verzi stačí <strong>1234</strong>.</p>
    <form class="card" id="f">
      <p>${simTag} <span class="pill">Beta</span></p>
      <label for="kod"><strong>Kód z e-mailu</strong></label>
      <input id="kod" inputmode="numeric" autocomplete="off" placeholder="1234" required>
      <button class="btn" type="submit">Zobrazit výsledky</button>
      <p class="small muted" id="err" style="margin:10px 0 0"></p>
    </form>
    <div class="demo"><p class="small muted" style="margin:10px 0 0">Nebo si vyzkoušej roli:</p>
      ${Object.entries(Role.DEMO).map(([k, u]) => `<button data-demo="${k}">${esc(u.popis)}</button>`).join('')}
    </div></div>`;
}

/* ---------- student ---------- */
async function vStudent(id) {
  const h = await Data.nactiHrace1(id);
  if (!h) return denied('Výsledek s tímto kódem neexistuje.');
  if (!Role.muze('student', { hracId: id })) return denied('Vidíš jen svůj vlastní výsledek.');
  const prumer = kAvgAll((await Data.nactiHrace()).filter(x => x.dokonceno));
  const ja = Object.fromEntries(KEYS.map(k => [k, h.kompetence[k].skore]));
  const por = poradi(h), top = por[0], slaba = por[por.length - 1];
  const meta = `Registrace ${datum(h.datumRegistrace)} · ${h.dokonceno ? 'Dohráno ' + datum(h.datumDohrani) + ' · ' : ''}Čistý čas hraní ${cas(h.casHraniMin)}`;

  if (!h.dokonceno) {
    const done = hotovo(h), dalsi = VSECHNY_UKOLY.find(([u]) => h.ukoly[u] == null);
    return preview() + `<div class="bar"></div>
      <h1>Ahoj, ${esc(h.prezdivka)}! Máš hotovo ${done} z ${VSECHNY_UKOLY.length} úkolů.</h1>
      <p class="muted">${esc(meta)}</p>
      <section class="card"><h2>Tvoje cesta hrou</h2>${cesta(h)}</section>
      <div class="grid g2" style="margin-top:16px">
        <section class="tipbox"><h3>Už teď víme</h3><p>Zatím ti nejvíc jde <strong class="hl">${esc(K[top].nazev.toLowerCase())}</strong>. ${esc(K[top].silna)}</p>
          <p class="small muted">Výsledek je předběžný. Celý obrázek uvidíš po dohrání.</p></section>
        <section class="card"><h3>Co ti chybí</h3><p>Pokračuješ úkolem <strong>${esc(dalsi[1])}</strong>. Zbývá ${VSECHNY_UKOLY.length - done} úkolů.</p>
          <a class="btn" href="#">Pokračovat ve hře</a> ${simTag}</section>
      </div>`;
  }

    return preview() + `
    <div class="bar"></div>
    <h1>Ahoj, ${esc(h.prezdivka)}! Tvoje silná stránka je <span class="hl">${esc(K[top].nazev.toLowerCase())}</span>.</h1>
    <p class="muted">${esc(meta)}</p>
    <section class="card pozice"><div class="pz-head"><h2>Jak si vedeš celkově</h2>
        <span class="pill ${Data.pasmo(h.celkem.percentil).c}">${esc(Data.pasmo(h.celkem.percentil).t)}</span></div>
      <p>Jsi lepší než <strong>${h.celkem.percentil} % hráčů</strong>. Celkové skóre ${h.celkem.skore} %.</p>
      <div class="scale" role="img" aria-label="Tvoje pozice mezi všemi hráči: lepší než ${h.celkem.percentil} %">
        <div class="you" style="left:${h.celkem.percentil}%"><span>ty</span></div></div>
      <div class="scale-l"><span>začátek</span><span>polovina hráčů</span><span>špička</span></div>
      <p class="small muted" style="margin:8px 0 0">Ukazujeme jen tvou pozici. Jména ani výsledky ostatních nikdo nevidí.</p>
    </section>
    <div class="grid g2" style="margin-top:16px">
      <section class="card"><h2>Tvůj profil</h2>${radar([{ vals: prumer, cls: 'avg' }, { vals: ja, cls: 'me' }], 'Paprskový graf tvých kompetencí')}
        ${radarLegend('ty', 'průměr všech hráčů')}</section>
      <section class="card"><h2>Co výsledek znamená</h2>
        <p class="small muted">Skóre ukazuje, jak ti šly úlohy. Nejde o známku, ale o mapu tvých silných stránek.</p>
        ${rows(KEYS.map(k => ({ label: K[k].nazev, v: h.kompetence[k].skore, avg: prumer[k], pill: Data.pasmoSkore(h.kompetence[k].skore),
          sub: `lepší než ${h.kompetence[k].percentil} % hráčů`, cls: k === top ? 'b' : '' })),
          `<div class="legend"><span><i class="me"></i>tvé skóre</span><span><i class="a"></i>průměr</span></div>`)}
        <p class="small" style="margin:10px 0 0"><strong>Celkem ${h.celkem.skore} %</strong> · <span class="pill ${Data.pasmoSkore(h.celkem.skore).c}">${esc(Data.pasmoSkore(h.celkem.skore).t)}</span></p>
      </section>
    </div>
    <section class="card" style="margin-top:16px"><h2>Tvoje cesta hrou</h2>${cesta(h)}</section>
    <div class="grid g2" style="margin-top:16px">
      <section class="tipbox"><h3>Tvoje silné stránky</h3><p><strong>${esc(K[top].nazev)}:</strong> ${esc(K[top].silna)}</p>
        <p style="margin:0"><strong>${esc(K[por[1]].nazev)}:</strong> ${esc(K[por[1]].silna)}</p></section>
      <section class="tipbox warm"><h3>Jak se zlepšit: ${esc(K[slaba].nazev.toLowerCase())}</h3>
        <ol class="kroky">${Data.ZLEPSENI[slaba].kroky.map(k => `<li>${esc(k)}</li>`).join('')}</ol>
        <div class="links">${Data.ZLEPSENI[slaba].odkazy.map(([t, u]) => `<a class="lnk" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join('')}</div></section>
    </div>
    <section class="card" style="margin-top:16px"><h2>V jakém oboru se uplatníš</h2>
      <p class="small muted">Podle tvých dvou nejsilnějších stránek. Studuješ něco jiného? Tohle je jedna z cest, kam můžeš jít nebo změnit obor.</p>
      <div class="grid g2 obory">${[top, por[1]].map(k => { const o = Data.OBORY[k]; return `
        <div class="obor"><h3>${esc(o.obor)}</h3><p class="small">Sedí ti, protože ti jde <strong>${esc(K[k].nazev.toLowerCase())}</strong>.</p>
          <div class="jobs">${o.pozice.map(j => `<span class="job">${esc(j)}</span>`).join('')}</div>
          <a class="lnk" href="${esc(o.odkaz[1])}" target="_blank" rel="noopener">${esc(o.odkaz[0])} ↗</a></div>`; }).join('')}</div>
    </section>
    <section class="cta"><h2>Hru máš dohranou. Můžeš studovat na IT NeŠkole!</h2>
      <p>Naučíš se IT a získáš praxi na skutečných projektech pro firmy, třeba ARICOMA, ICZ nebo SATT.</p>
      <a class="btn light" href="#">Přihlásit se ke studiu</a> ${simTag}</section>`;
}

/* ---------- sdílená karta ---------- */
async function vKarta(id) {
  const h = await Data.nactiHrace1(id);
  if (!h || !Role.muze('karta', { sdileno: kartaSdilena.has(id) })) return denied('Tento výsledek není sdílený. Kartu může zveřejnit jen sám student.');
  const por = poradi(h).slice(0, 2), ja = Object.fromEntries(KEYS.map(k => [k, h.kompetence[k].skore]));
  return `<div class="share login" style="max-width:520px">
    <span class="pill">Náborová hra IT NeŠkoly · ${esc(datum(h.datumDohrani))}</span>
    <h1 style="margin-top:14px">${esc(h.prezdivka)}</h1>
    ${radar([{ vals: ja, cls: 'me' }], 'Profil kompetencí')}
    ${por.map(k => `<div class="tipbox" style="margin-bottom:10px"><h3>${esc(K[k].nazev)}</h3><p style="margin:0">${esc(K[k].silna)}</p></div>`).join('')}
    <p class="small muted">Kartu sdílel(a) sám/sama student(ka).</p></div>`;
}

/* ---------- průchod hrou po úkolech (pro souhrny) ---------- */
function pruchod(hraci) {
  const data = VSECHNY_UKOLY.map(([u, nazev, k]) => {
    const doslo = hraci.filter(h => h.ukoly[u] != null);
    return { u, nazev, k, doslo: pct(doslo.length, hraci.length), prumer: avg(doslo.map(h => h.ukoly[u])) };
  });
  let maxDrop = 0, kde = null;
  data.forEach((r, i) => { if (i && data[i - 1].doslo - r.doslo > maxDrop) { maxDrop = data[i - 1].doslo - r.doslo; kde = r; } });
  const nejslabsi = data.filter(r => r.prumer != null).sort((a, b) => a.prumer - b.prumer)[0];
  const html = `<p>${kde ? `Nejvíc žáků skončilo před úkolem <strong>${esc(kde.nazev)}</strong>. ` : ''}Nejhůř šel úkol <strong>${esc(nejslabsi.nazev)}</strong>
      (${nejslabsi.prumer} %), který měří <strong>${esc(K[nejslabsi.k].nazev.toLowerCase())}</strong>.</p>
    <div class="tipbox warm" style="margin-bottom:12px"><strong>Co s tím:</strong> ${esc(Data.ZLEPSENI[nejslabsi.k].kroky[0])}</div>`
    + rows(data.map(r => ({ label: r.nazev, v: r.prumer, sub: `měří ${esc(K[r.k].nazev.toLowerCase())}<br>došlo ${r.doslo} % žáků` })))
    + `<p class="small muted" style="margin-top:8px">Procento v kolečku = průměrný výsledek žáků v úkolu. „Došlo“ = kolik žáků se k úkolu dostalo.</p>`;
  return { html, kde: kde?.nazev };
}

/* ---------- kde se hráči zasekli a proč (souhrn bez jmen) ---------- */
function zaseknuti(hraci) {
  const data = VSECHNY_UKOLY.map(([u, nazev, k]) => {
    const doslo = hraci.filter(h => h.ukoly[u] != null);
    return { nazev, k, doslo: doslo.length, prumer: avg(doslo.map(h => h.ukoly[u])) };
  });
  let maxDrop = 0, stop = null;
  data.forEach((r, i) => { if (i && data[i - 1].doslo - r.doslo > maxDrop) { maxDrop = data[i - 1].doslo - r.doslo; stop = { ...r, odpadlo: maxDrop }; } });
  const slaby = data.filter(r => r.prumer != null).sort((a, b) => a.prumer - b.prumer)[0];
  const nedohr = hraci.filter(h => !h.dokonceno).length;
  return `<div class="zas">
    <div class="zas-n"><strong>${nedohr}</strong> z ${hraci.length} nedohrálo</div>
    ${stop ? `<p><strong>Kde se zasekli:</strong> před úkolem ${esc(stop.nazev)} ${stop.odpadlo === 1 ? 'skončil 1 hráč' : stop.odpadlo < 5 ? `skončili ${stop.odpadlo} hráči` : `skončilo ${stop.odpadlo} hráčů`}. Úkol měří ${esc(K[stop.k].nazev.toLowerCase())}.</p>` : '<p><strong>Kde se zasekli:</strong> nikde, všichni došli do konce.</p>'}
    <p><strong>Co nejde:</strong> nejhůř šel úkol ${esc(slaby.nazev)} (${slaby.prumer} %), měří ${esc(K[slaby.k].nazev.toLowerCase())}.</p>
    <p><strong>Pravděpodobný důvod:</strong> slabší ${esc(K[(stop || slaby).k].nazev.toLowerCase())}. ${esc(Data.ZLEPSENI[(stop || slaby).k].kroky[0])}</p>
  </div>`;
}

/* ---------- učitel ---------- */
async function vUcitel(skolaId, tk) {
  const s = (await Data.nactiSkoly()).find(x => x.skolaId === skolaId);
  const tridy = await Data.nactiTridy(skolaId), trida = tridy.find(t => tridaKey(t) === tk);
  if (!s || !trida) return denied('Tato třída neexistuje.');
  if (!Role.muze('ucitel', { skolaId, trida })) return denied('Vidíš jen souhrn své třídy.');
  const vse = await Data.nactiHrace();
  const tr = vse.filter(h => h.skolaId === skolaId && h.trida === trida), dohr = tr.filter(h => h.dokonceno);
  const switcher = Role.kdo()?.role !== 'ucitel' ? `<p class="small">Třídy: ${tridy.map(t => `<a href="#ucitel-${esc(skolaId)}-${esc(tridaKey(t))}">${esc(t)}</a>`).join(' · ')}</p>` : '';
  const head = preview() + `<div class="bar"></div><p class="muted" style="margin:0">${esc(s.nazev)}</p><h1>Třída ${esc(trida)}: souhrn výsledků</h1>${switcher}`;
  if (tr.length < Data.PRAH_SOUHRNU) return head + `<div class="note"><strong>Souhrn se zobrazí od ${Data.PRAH_SOUHRNU} hráčů.</strong> Ve třídě zatím hrálo ${tr.length}. Chráníme tak výsledky jednotlivých žáků, mezi hráči jsou i nezletilí.</div>
      <p style="margin-top:16px"><a href="#skola-${esc(skolaId)}">Souhrn za celou školu</a></p>`;
  const tA = kAvgAll(tr), sA = kAvgAll(vse.filter(h => h.skolaId));
  const diff = KEYS.slice().sort((a, b) => (tA[b] - sA[b]) - (tA[a] - sA[a])), silna = diff[0], podpora = diff[diff.length - 1];
  const pr = pruchod(tr);
  const podklad = `Třídnická hodina – výsledky náborové hry (${trida})\n1. Začněte tím, v čem je třída silná: ${K[silna].nazev}.\n2. Zdůrazněte, že výsledek není známka, ale mapa silných stránek.\n3. Nikoho nesrovnávejte, nečtěte jednotlivé výsledky.\n4. Slabina třídy je ${K[podpora].nazev.toLowerCase()}. Zařaďte do výuky: ${K[podpora].tip}\n5. Ukažte, kde se se silnými stránkami uplatní v práci: ${Data.UPLATNENI[silna].join(', ')}.`;
  return head + `
    <div class="grid g4">
      <div class="card kpi"><div class="n">${tr.length}</div><div class="l">žáků hrálo</div></div>
      <div class="card kpi"><div class="n">${pct(dohr.length, tr.length)} %</div><div class="l">dohrálo (${dohr.length} z ${tr.length})</div></div>
      <div class="card kpi"><div class="n">${avg(tr.map(h => h.celkem.skore))} %</div><div class="l">průměrné skóre třídy</div></div>
      <div class="card kpi"><div class="n">${tr.length - dohr.length}</div><div class="l">otevřelo, ale nedohrálo</div></div>
    </div>
    <div class="grid g2" style="margin-top:16px">
      <section class="card"><h2>V čem je třída silná</h2>
        <p>Nejvíc nad průměrem škol: <strong>${esc(K[silna].nazev)}</strong>. Nejvíc podpory: <strong>${esc(K[podpora].nazev.toLowerCase())}</strong>.</p>
        ${radar([{ vals: sA, cls: 'avg' }, { vals: tA, cls: 'me' }], 'Profil třídy proti průměru škol')}${radarLegend('třída ' + trida, 'průměr všech škol')}</section>
      <section class="card funnel"><h2>Úkoly: kde žáci odpadají a co jim nejde</h2>
        ${pr.html}</section>
    </div>
    <div class="grid g2" style="margin-top:16px">
      <section class="tipbox"><h3>Jak zlepšit hodiny</h3>
        <p style="white-space:pre-line;margin-bottom:12px">${esc(podklad.split('\n').slice(1).join('\n'))}</p>
        <button class="btn" data-copy="${esc(podklad)}">Kopírovat podklad na třídnickou hodinu</button></section>
      <section class="card"><h3>Kde se třída uplatní</h3>
        <p>Silná stránka třídy <strong>${esc(K[silna].nazev.toLowerCase())}</strong> sedí k oboru <strong>${esc(Data.OBORY[silna].obor)}</strong>.</p>
        <div class="jobs">${Data.OBORY[silna].pozice.map(j => `<span class="job">${esc(j)}</span>`).join('')}</div>
        <p style="margin-top:14px"><strong>Materiály k procvičení slabiny:</strong></p>
        <div class="links">${Data.ZLEPSENI[podpora].odkazy.map(([t, u]) => `<a class="lnk" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join('')}</div>
        <p class="small" style="margin-top:12px"><a href="#skola-${esc(skolaId)}">Souhrn za celou školu</a></p></section>
    </div>`;
}

/* ---------- vedení školy ---------- */
async function vSkola(skolaId) {
  const s = (await Data.nactiSkoly()).find(x => x.skolaId === skolaId);
  if (!s) return denied('Škola neexistuje.');
  if (!Role.muze('skola', { skolaId })) return denied('Vidíš jen souhrn své školy.');
  const vse = await Data.nactiHrace(), sk = vse.filter(h => h.skolaId === skolaId), dohr = sk.filter(h => h.dokonceno);
  const tridy = await Data.nactiTridy(skolaId);
  return preview() + `<div class="bar"></div><p class="muted" style="margin:0">Pohled vedení školy</p><h1>${esc(s.nazev)}</h1>
    <div class="grid g4">
      <div class="card kpi"><div class="n">${sk.length}</div><div class="l">žáků hrálo</div></div>
      <div class="card kpi"><div class="n">${pct(dohr.length, sk.length)} %</div><div class="l">dohrálo</div></div>
      <div class="card kpi"><div class="n">${tridy.length}</div><div class="l">tříd</div></div>
    </div>
    <div class="grid g2" style="margin-top:16px">
      <section class="card"><h2>Třídy</h2><table><thead><tr><th>Třída</th><th class="r">Hrálo</th><th class="r">Dohrálo</th><th></th></tr></thead><tbody>
        ${tridy.map(t => { const x = sk.filter(h => h.trida === t), ok = x.length >= Data.PRAH_SOUHRNU;
          return `<tr><td>${esc(t)}</td><td class="r">${x.length}</td><td class="r">${ok ? pct(x.filter(h => h.dokonceno).length, x.length) + ' %' : '–'}</td>
          <td>${ok ? (Role.muze('ucitel', { skolaId, trida: t }) ? `<a href="#ucitel-${esc(skolaId)}-${esc(tridaKey(t))}">Detail</a>` : '') : `<span class="small muted">méně než ${Data.PRAH_SOUHRNU} hráčů</span>`}</td></tr>`; }).join('')}
      </tbody></table></section>
      <section class="card"><h2>Škola a průměr škol</h2>${radar([{ vals: kAvgAll(vse.filter(h => h.skolaId)), cls: 'avg' }, { vals: kAvgAll(sk), cls: 'me' }], 'Profil školy')}
        ${radarLegend('vaše škola', 'průměr všech škol')}</section>
    </div>`;
}

/* ---------- IT NeŠkola ---------- */
async function vTym() {
  if (!Role.muze('tym')) return denied('Tento pohled je jen pro tým IT NeŠkoly.');
  const vse = await Data.nactiHrace(), skoly = await Data.nactiSkoly(), dohr = vse.filter(h => h.dokonceno);
  const skup = [...skoly.map(s => ({ n: s.nazev, x: vse.filter(h => h.skolaId === s.skolaId), href: '#skola-' + s.skolaId })), { n: 'Veřejnost', x: vse.filter(h => h.verejnost) }];
  const pr = pruchod(vse);
  return `<div class="bar"></div><h1>Jak si vede nábor</h1>
    <div class="grid g4">
      <div class="card kpi"><div class="n">${vse.length}</div><div class="l">hráčů celkem</div></div>
      <div class="card kpi"><div class="n">${pct(dohr.length, vse.length)} %</div><div class="l">dohrálo</div></div>
      <div class="card kpi"><div class="n">${cas(avg(dohr.map(h => h.casHraniMin)))}</div><div class="l">průměrný čas hraní</div></div>
      <div class="card kpi"><div class="n">${vse.filter(h => h.verejnost).length}</div><div class="l">z veřejnosti</div></div>
    </div>
    <div class="grid g2" style="margin-top:16px">
      <section class="card"><h2>Podle škol</h2><table><thead><tr><th>Skupina</th><th class="r">Hrálo</th><th class="r">Dohrálo</th><th class="r">Skóre</th></tr></thead><tbody>
        ${skup.map(g => `<tr><td><button class="rowlink" data-open="det-${skup.indexOf(g)}">${esc(g.n)}</button></td><td class="r">${g.x.length}</td><td class="r">${pct(g.x.filter(h => h.dokonceno).length, g.x.length)} %</td><td class="r">${avg(g.x.map(h => h.celkem.skore))} %</td></tr>`).join('')}
      </tbody></table><p class="small muted" style="margin-top:10px">Žádný žebříček jednotlivců, jen souhrny. Rozklikni skupinu:</p>
      ${skup.map((g, i) => `<details class="det" id="det-${i}"><summary>${esc(g.n)}: kde se zasekli a proč</summary>${zaseknuti(g.x)}</details>`).join('')}
      ${radar([{ vals: kAvgAll(dohr), cls: 'me' }], 'Průměrný profil hráčů')}${radarLegend('průměr všech hráčů', '')}</section>
      <section class="card funnel"><h2>Průchod hrou a úkoly</h2>${pr.html}</section>
    </div>
    <section class="tipbox" style="margin-top:16px"><h3>Náhled: jak to vidí ostatní</h3>
      <p class="linkbox" style="gap:8px 18px">
        <a href="#student-123402">Student (dohrál)</a><a href="#student-123405">Student (nedohrál)</a>
        <a href="#ucitel-javorova-3A">Učitel 3.A</a><a href="#ucitel-javorova-4B">Učitel 4.B (pod 5 hráčů)</a>
        <a href="#skola-ulesa">Vedení školy</a><a href="#email-123402">Návrh e-mailu s QR</a></p></section>`;
}

/* ---------- návrh e-mailu ---------- */
async function vEmail(id) {
  const h = await Data.nactiHrace1(id);
  if (!h || !Role.muze('tym')) return denied('Návrh e-mailu vidí tým IT NeŠkoly.');
  const url = PORTAL_URL + '#student-' + id;
  setTimeout(() => { const el = document.getElementById('qr'); if (el && window.QRCode) new QRCode(el, { text: url, width: 170, height: 170, correctLevel: QRCode.CorrectLevel.M }); });
  return `<div class="bar"></div><h1>Návrh nového e-mailu s výsledky</h1>
    <div class="mail"><div class="hd">Od: IT NeŠkola · Předmět: <strong>Tvoje výsledky z náborové hry jsou tady</strong></div>
      <div class="bd"><h2>Ahoj ${esc(h.prezdivka)},</h2>
        <p>díky, že sis zahrál(a) naši náborovou hru! Tvoje silné stránky, tip k rozvoji a co dál najdeš přehledně na jednom místě.</p>
        <p><a class="btn" href="#student-${esc(id)}">Zobrazit moje výsledky</a></p>
        <p class="small muted">Nebo naskenuj QR kód telefonem. Tvůj kód: <strong>${esc(id)}</strong></p><div id="qr"></div>
        <p class="small muted" style="margin-top:12px">Výsledky vidíš jen ty. Sdílet je můžeš, kdy budeš chtít.<br>Tým IT NeŠkoly</p>
      </div></div>
    <div class="linkbox" style="max-width:560px;margin:16px auto"><code>${esc(url)}</code><button class="btn" data-copy="${esc(url)}">Kopírovat odkaz</button></div>`;
}

/* ---------- směrování ---------- */
async function route() {
  const hash = location.hash.slice(1) || '';
  let m;
  if ((m = hash.match(/^student-(\d+)$/)) && !Role.kdo()) Role.prihlasOdkazem(m[1]);  // odkaz z e-mailu (SIMULACE tokenu)
  syncBar();
  if ((!hash || hash === 'prihlaseni') && Role.kdo()) { location.hash = Role.domov(); return; }
  const need = f => Role.kdo() ? f() : vPrihlaseni();
  let html;
  if ((m = hash.match(/^student-(\d+)$/))) html = await vStudent(m[1]);
  else if ((m = hash.match(/^karta-(\d+)$/))) html = await vKarta(m[1]);
  else if ((m = hash.match(/^ucitel-([a-z]+)-(\w+)$/))) html = await need(() => vUcitel(m[1], m[2]));
  else if ((m = hash.match(/^skola-([a-z]+)$/))) html = await need(() => vSkola(m[1]));
  else if (hash === 'tym') html = await need(vTym);
  else if ((m = hash.match(/^email-(\d+)$/))) html = await need(() => vEmail(m[1]));
  else html = vPrihlaseni();
  app.innerHTML = html;
  window.scrollTo(0, 0);
}

function syncBar() {
  const u = Role.kdo();
  const aktivni = u ? (Object.keys(Role.DEMO).find(k => Role.DEMO[k].role === u.role) || '') : null;
  document.querySelectorAll('#roles button').forEach(b => { const on = b.dataset.r === aktivni && b.dataset.r !== ''; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.hidden = b.dataset.r === '' && !u; });
  document.getElementById('who').textContent = u ? u.popis : '';
  const links = !u ? [] : u.role === 'student' ? [['Moje výsledky', '#student-' + u.hracId]]
    : u.role === 'ucitel' ? [['Moje třída', '#' + Role.domov()], ['Škola', '#skola-' + u.skolaId]]
    : u.role === 'vedeni' ? [['Škola', '#skola-' + u.skolaId]]
    : [['Přehled', '#tym'], ['Návrh e-mailu', '#email-123402']];
  document.getElementById('nav').innerHTML = links.map(([t, h]) => `<a href="${esc(h)}" class="${location.hash === h ? 'on' : ''}">${esc(t)}</a>`).join('');
}

document.getElementById('roles').addEventListener('click', e => {
  const b = e.target.closest('button[data-r]'); if (!b) return;
  const v = b.dataset.r;
  if (v) Role.prihlas({ ...Role.DEMO[v] }); else Role.odhlas();
  const cil = '#' + Role.domov();
  if (location.hash === cil) route(); else location.hash = cil;
});
app.addEventListener('click', async e => {
  const o = e.target.closest('[data-open]');
  if (o) { const d = document.getElementById(o.dataset.open); if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'center' }); } return; }
  const d = e.target.closest('[data-demo]');
  if (d) { Role.prihlas({ ...Role.DEMO[d.dataset.demo] }); location.hash = Role.domov(); return; }
  const c = e.target.closest('[data-copy]');
  if (c) { try { await navigator.clipboard.writeText(c.dataset.copy); c.textContent = 'Zkopírováno'; } catch { c.textContent = 'Označ a zkopíruj ručně'; } }
});
app.addEventListener('change', e => {
  if (e.target.id === 'share') { const id = Role.kdo()?.hracId || location.hash.split('-')[1]; e.target.checked ? kartaSdilena.add(id) : kartaSdilena.delete(id); route(); }
});
app.addEventListener('submit', async e => {
  e.preventDefault();
  let kod = document.getElementById('kod').value.replace(/\s/g, '');
  if (kod === Data.BETA_KOD) kod = Data.BETA_HRAC;
  if (await Data.nactiHrace1(kod)) { Role.prihlasOdkazem(kod); location.hash = 'student-' + kod; }
  else document.getElementById('err').textContent = 'Tenhle kód neznáme. V beta verzi zadej 1234.';
});
window.addEventListener('hashchange', route);
route();
}
