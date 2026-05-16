import { useEffect, useState, type MouseEvent } from 'react';
import { FlightMap } from './components/FlightMap';
import { CampanyesDonut } from './components/CampanyesDonut';
import { LangSwitch } from './components/LangSwitch';
import { STRINGS, type Lang } from './lib/i18n';
import { CAMPANYES, DEFAULT_META, DEFAULT_RECAUDADO } from './lib/data';
import { fmt, fmtShort } from './lib/format';

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'ca';
  const stored = window.localStorage.getItem('lang');
  if (stored === 'ca' || stored === 'es') return stored;
  const nav = navigator.language || '';
  return nav.toLowerCase().startsWith('es') ? 'es' : 'ca';
}

export default function App() {
  const [lang, setLang] = useState<Lang>('ca');
  const [showCopy, setShowCopy] = useState(false);

  useEffect(() => {
    setLang(getInitialLang());
  }, []);

  const L = STRINGS[lang];
  const recaudado = DEFAULT_RECAUDADO;
  const meta = DEFAULT_META;
  const progress = Math.max(0, Math.min(1, recaudado / meta));

  useEffect(() => {
    document.documentElement.lang = L.htmlLang;
    try {
      window.localStorage.setItem('lang', lang);
    } catch {
      /* noop */
    }
  }, [lang, L.htmlLang]);

  const scrollTo = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const copy = () => {
    navigator.clipboard?.writeText(
      '1234567890 · Banco Estado · Castellers de Lo Prado · RUT 76.123.456-7',
    );
    setShowCopy(true);
    setTimeout(() => setShowCopy(false), 1600);
  };

  return (
    <div>
      {/* NAV */}
      <header className="nav-blur sticky top-0 z-50 grid grid-cols-[auto_1fr_auto] items-center gap-8 px-5 lg:px-10 py-3.5 border-b border-black/5">
        <a href="#top" className="flex items-center gap-3">
          <span className="inline-flex shrink-0" aria-hidden>
            <img
              src="logo-castellers-lo-prado.png"
              alt="Castellers de Lo Prado"
              className="w-11 h-11 block rounded-full object-cover"
            />
          </span>
          <span className="flex-col leading-tight hidden sm:flex">
            <b className="font-semibold text-[15px] -tracking-[0.01em]">Castellers de Lo Prado</b>
            <i className="not-italic text-[11px] opacity-55 tracking-[0.04em] mt-0.5">{L.brandSub}</i>
          </span>
        </a>
        <nav className="hidden lg:flex gap-7 justify-self-center">
          <a className="nav-link" href="#historia" onClick={scrollTo('historia')}>
            {L.nav.historia}
          </a>
          <a className="nav-link" href="#viaje" onClick={scrollTo('viaje')}>
            {L.nav.viaje}
          </a>
          <a className="nav-link" href="#transparencia" onClick={scrollTo('transparencia')}>
            {L.nav.trans}
          </a>
          <a className="nav-link" href="#contacto" onClick={scrollTo('contacto')}>
            {L.nav.contacto}
          </a>
        </nav>
        <div className="flex items-center gap-3.5">
          <LangSwitch value={lang} onChange={setLang} />
          <a
            href="#contacto"
            onClick={scrollTo('contacto')}
            className="hidden sm:inline-flex text-sm font-semibold py-2.5 px-4 rounded-full bg-verd text-crema transition-colors transition-transform hover:bg-verd-fons hover:-translate-y-px"
          >
            {L.nav.cta}
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="hero-bg relative px-5 lg:px-10 pt-8 isolate">
        <div className="grid grid-cols-1 gap-10 max-w-[1480px] mx-auto pt-7 pb-8">
          <div className="hero-text max-w-[920px] mx-auto text-center">
            <span className="inline-flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-verd-fons font-semibold py-[7px] pl-2.5 pr-3 rounded-full bg-verd/10 border border-verd/20">
              <span className="dot-anim w-2 h-2 rounded-full bg-verd inline-block" />
              {L.hero.eyebrow}
            </span>
            <h1 className="font-sans text-[clamp(48px,5.4vw,86px)] leading-[0.96] -tracking-[0.025em] font-semibold mt-[22px] mb-[18px] text-verd-dark text-balance">
              {L.hero.h1a}
              <br />
              <em className="em-accent text-[1.04em]">{L.hero.h1b}</em>
              {L.hero.h1c}
            </h1>
            <p className="text-[19px] leading-[1.55] text-tinta/80 max-w-[720px] mx-auto mb-7 text-pretty">
              {L.hero.sub[0]}
              <b className="font-semibold opacity-100 text-verd-fons">{L.hero.sub[1]}</b>
              {L.hero.sub[2]}
              <b className="font-semibold opacity-100 text-verd-fons">{L.hero.sub[3]}</b>
              {L.hero.sub[4]}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-0 max-w-[720px] mx-auto border-y border-tinta/10 py-[18px] mb-7">
              <div className="px-2 sm:pr-4 text-center">
                <div className="text-[11px] tracking-[0.14em] uppercase opacity-55 mb-1.5">{L.hero.recaptat}</div>
                <div className="font-serif text-4xl leading-none -tracking-[0.01em] text-verd-fons">{fmtShort(recaudado, L)}</div>
              </div>
              <div className="px-2 sm:px-6 text-center border-l border-tinta/10">
                <div className="text-[11px] tracking-[0.14em] uppercase opacity-55 mb-1.5">{L.hero.meta}</div>
                <div className="font-serif text-4xl leading-none -tracking-[0.01em] text-verd-fons">{fmtShort(meta, L)}</div>
              </div>
              <div className="col-span-2 sm:col-span-1 pt-3 sm:pt-0 sm:pl-6 mt-3 sm:mt-0 border-t sm:border-t-0 sm:border-l border-tinta/10 text-center">
                <div className="text-[11px] tracking-[0.14em] uppercase opacity-55 mb-1.5">{L.hero.avenc}</div>
                <div className="font-serif text-4xl leading-none -tracking-[0.01em] text-verd-fons">
                  {(progress * 100).toFixed(0)}
                  <i className="not-italic text-[0.55em] opacity-50 ml-0.5 align-[5px]">%</i>
                </div>
              </div>
            </div>
            <div className="flex justify-center gap-3 flex-wrap">
              <a
                href="#contacto"
                onClick={scrollTo('contacto')}
                className="inline-flex items-center gap-2 text-[15px] font-semibold py-3.5 px-[22px] rounded-full bg-verd-fons text-crema border-0 cursor-pointer transition-all shadow-[0_6px_20px_-8px_#1a332c99] hover:bg-verd hover:-translate-y-px hover:shadow-[0_12px_28px_-10px_#5DA68466]"
              >
                {L.hero.btnAport}
              </a>
              <a
                href="#transparencia"
                onClick={scrollTo('transparencia')}
                className="inline-flex items-center gap-2 text-[15px] font-medium py-3.5 px-[22px] rounded-full bg-transparent text-verd-fons border border-tinta/20 cursor-pointer transition-colors hover:bg-tinta/5 hover:border-tinta/40"
              >
                {L.hero.btnTrans}
              </a>
            </div>
          </div>
        </div>

        {/* mapa grande debajo */}
        <div className="max-w-[1480px] mx-auto mb-14">
          <FlightMap progress={progress} recaudado={recaudado} meta={meta} L={L} variant="wide" />
        </div>

        <div className="overflow-hidden -mx-5 lg:-mx-10 py-4 bg-verd-fons text-crema border-y border-white/[0.08]" aria-hidden>
          <div className="marquee-track flex gap-0 whitespace-nowrap font-serif text-[26px] italic tracking-[0.01em]">
            {Array(3)
              .fill(0)
              .map((_, i) => (
                <span key={i} className="pr-0">
                  {L.marquee.map((m, j) => (
                    <span key={j}>
                      <em className="text-verd-clar not-italic mx-4 opacity-80 font-serif">·</em> {m}{' '}
                    </span>
                  ))}
                </span>
              ))}
          </div>
        </div>
      </section>

      {/* TRANSPARÈNCIA */}
      <section id="transparencia" className="bg-paper py-[72px] lg:py-[110px] px-5 lg:px-10">
        <div className="max-w-[1480px] mx-auto mb-14">
          <div className="sec-eyebrow text-xs tracking-[0.18em] uppercase font-semibold text-verd inline-flex items-center mb-[18px]">
            {L.trans.eyebrow}
          </div>
          <h2 className="font-sans text-[clamp(40px,4.4vw,64px)] leading-none -tracking-[0.025em] font-semibold mb-[22px] text-verd-dark text-balance">
            {L.trans.h2a}
            <br />
            <em className="em-accent text-[1.02em]">{L.trans.h2b}</em>
          </h2>
          <p className="text-lg leading-[1.55] text-tinta/80 max-w-[640px] text-pretty">{L.trans.sub}</p>
        </div>

        <CampanyesDonut campanyes={CAMPANYES} meta={meta} L={L} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 max-w-[1480px] mx-auto mb-15">
          {CAMPANYES.map((c) => (
            <article
              key={c.id}
              className="p-[22px] bg-white rounded-2xl border border-tinta/10 transition-all hover:-translate-y-[3px] hover:shadow-[0_16px_36px_-16px_#1a332c33]"
            >
              <header className="flex items-center gap-2 mb-3">
                <span className="cmp-dot w-2.5 h-2.5 rounded shrink-0" style={{ background: c.color }} />
                <h3 className="text-[13px] font-semibold m-0 -tracking-[0.005em]">{L.camp[c.id]}</h3>
              </header>
              <div className="font-serif text-[28px] text-verd-fons leading-none mb-3 tabular-nums">{fmt(c.monto, L)}</div>
              <div className="h-1 bg-tinta/[0.07] rounded-sm overflow-hidden mb-2">
                <i
                  className="block h-full rounded-sm"
                  style={{ width: `${((c.monto / meta) * 100).toFixed(1)}%`, background: c.color }}
                />
              </div>
              <div className="text-[11px] opacity-55 tracking-[0.04em]">
                {L.trans.percentMeta(((c.monto / meta) * 100).toFixed(1))}
              </div>
            </article>
          ))}
        </div>

        <div className="max-w-[1480px] mx-auto bg-white border border-tinta/10 rounded-2xl overflow-hidden mt-12">
          <header className="flex justify-between items-baseline px-[26px] py-[22px] border-b border-tinta/10">
            <h3 className="m-0 text-lg font-semibold">{L.trans.mov.h}</h3>
            <span className="text-xs opacity-55 tracking-[0.04em]">{L.trans.mov.up}</span>
          </header>
          <ul className="list-none p-0 m-0">
            {L.movs.map((m, i) => (
              <li
                key={i}
                className="grid grid-cols-[56px_1fr] sm:grid-cols-[64px_150px_1fr] items-baseline gap-4 px-[26px] py-3.5 border-b border-tinta/5 last:border-b-0 text-sm"
              >
                <time className="font-sans text-xs tracking-[0.08em] opacity-55 tabular-nums">{m.d}</time>
                <strong className="font-serif font-normal text-xl text-verd-fons tabular-nums">
                  {m.t < 0 ? '–' : '+'} {fmtShort(m.t, L)}
                </strong>
                <span className="col-span-2 sm:col-span-1 opacity-70 sm:opacity-100 text-[13px] sm:text-sm">
                  {m.label ? (
                    <>{m.label} · </>
                  ) : (
                    <>
                      <span className="text-blau">{L.trans.mov.expense}</span> ·{' '}
                    </>
                  )}
                  <em className="italic opacity-70 font-serif">{m.em}</em>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HISTÒRIA */}
      <section
        id="historia"
        className="bg-verd-fons text-crema py-[72px] lg:py-[110px] px-5 lg:px-10 relative overflow-hidden historia-halo"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(340px,1fr)_minmax(420px,1.2fr)] gap-10 lg:gap-20 max-w-[1480px] mx-auto relative">
          <div>
            <div className="sec-eyebrow text-xs tracking-[0.18em] uppercase font-semibold text-verd-clar inline-flex items-center mb-[18px]">
              {L.hist.eyebrow}
            </div>
            <h2 className="font-sans text-[clamp(40px,4.4vw,64px)] leading-none -tracking-[0.025em] font-semibold mb-[26px] text-crema text-balance">
              {L.hist.h2a}
              <br />
              <em className="em-accent-warm text-[1.02em]">{L.hist.h2b}</em>
            </h2>
            <p className="text-lg leading-[1.55] text-crema/80 max-w-[640px] text-pretty">
              {L.hist.sub[0]}
              <em className="font-serif italic font-normal text-crema">{L.hist.sub[1]}</em>
              {L.hist.sub[2]}
            </p>
            <div className="grid grid-cols-3 mt-9 pt-[26px] border-t border-crema/15">
              <div>
                <div className="text-[11px] tracking-[0.14em] uppercase opacity-55 mb-1.5">{L.hist.facts.a}</div>
                <div className="font-serif text-[44px] leading-none text-verd-clar">62</div>
              </div>
              <div>
                <div className="text-[11px] tracking-[0.14em] uppercase opacity-55 mb-1.5">{L.hist.facts.b}</div>
                <div className="font-serif text-[44px] leading-none text-verd-clar">19</div>
              </div>
              <div>
                <div className="text-[11px] tracking-[0.14em] uppercase opacity-55 mb-1.5">{L.hist.facts.c}</div>
                <div className="font-serif text-[44px] leading-none text-verd-clar">4 de 7</div>
              </div>
            </div>
          </div>
          <ol className="timeline-list list-none p-0 m-0">
            {L.hist.timeline.map((h) => (
              <li key={h.any} className="grid grid-cols-[70px_1fr] gap-[30px] py-[22px]">
                <div className="font-sans text-sm font-semibold tracking-[0.06em] text-verd-clar pt-1">{h.any}</div>
                <div>
                  <p className="m-0 text-base leading-[1.5] text-crema/85 text-pretty">{h.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* EL VIATGE */}
      <section id="viaje" className="bg-crema py-[72px] lg:py-[110px] px-5 lg:px-10">
        <div className="max-w-[1480px] mx-auto mb-14">
          <div className="sec-eyebrow text-xs tracking-[0.18em] uppercase font-semibold text-verd inline-flex items-center mb-[18px]">
            {L.viaje.eyebrow}
          </div>
          <h2 className="font-sans text-[clamp(40px,4.4vw,64px)] leading-none -tracking-[0.025em] font-semibold mb-[22px] text-verd-dark text-balance">
            {L.viaje.h2a} <em className="em-accent text-[1.02em]">{L.viaje.h2b}</em>
            {L.viaje.h2c}
            <br />
            {L.viaje.h2d}
            <em className="em-accent text-[1.02em]">{L.viaje.h2e}</em>
            {L.viaje.h2f}
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(340px,1fr)_minmax(520px,1.4fr)] gap-10 lg:gap-14 max-w-[1480px] mx-auto">
          <div className="aspect-[4/5] bg-crema-2 border border-tinta/10 rounded-2xl overflow-hidden relative">
            <img src="colla-castell.jpeg" alt="Castellers de Lo Prado aixecant un castell" className="w-full h-full object-cover block" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {L.viaje.cards.map((card, i) => (
              <article key={i} className="p-[26px] bg-paper border border-tinta/10 rounded-2xl">
                <div className="font-serif text-[38px] leading-none text-blau mb-3">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="m-0 mb-2.5 text-lg font-semibold">{card.t}</h3>
                {card.p && (
                  <p className="m-0 text-sm leading-[1.55] opacity-80 text-pretty">
                    {card.p.length === 1 ? (
                      card.p[0]
                    ) : (
                      <>
                        {card.p[0]}
                        <b className="font-semibold opacity-100 text-verd-fons">{card.p[1]}</b>
                        {card.p[2]}
                      </>
                    )}
                  </p>
                )}
                {card.list && (
                  <ul className="list-none p-0 m-0">
                    {card.list.map(([k, v], j) => (
                      <li
                        key={j}
                        className="flex justify-between items-baseline py-2 text-sm border-b border-tinta/5 last:border-b-0"
                      >
                        <span className="opacity-80">{k}</span>
                        <b className="font-serif font-normal text-lg text-verd-fons tabular-nums">{v}</b>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTE */}
      <section id="contacto" className="bg-verd-dark text-crema py-[72px] lg:py-[110px] px-5 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(360px,1fr)_minmax(420px,1fr)] gap-10 lg:gap-16 max-w-[1480px] mx-auto">
          <div>
            <div className="sec-eyebrow text-xs tracking-[0.18em] uppercase font-semibold text-verd-clar inline-flex items-center mb-[18px]">
              {L.contact.eyebrow}
            </div>
            <h2 className="font-sans text-[clamp(40px,4.4vw,64px)] leading-none -tracking-[0.025em] font-semibold mb-9 text-crema text-balance">
              {L.contact.h2a}
              <br />
              <em className="em-accent-warm text-[1.02em]">{L.contact.h2b}</em>
            </h2>
            <div className="bg-verd-fons border border-crema/15 rounded-2xl p-[26px] mb-3.5">
              <div className="text-[11px] tracking-[0.16em] uppercase text-verd-clar font-semibold mb-4">{L.contact.bankK}</div>
              <div className="flex flex-col gap-2.5 mb-[22px]">
                {L.contact.bankRows.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[130px_1fr] text-sm items-baseline">
                    <span className="opacity-60">{k}</span>
                    <b className="font-semibold tabular-nums">{v}</b>
                  </div>
                ))}
              </div>
              <button
                onClick={copy}
                className="w-full bg-blau text-crema border-0 p-3.5 rounded-[10px] font-sans text-sm font-semibold cursor-pointer transition-colors hover:bg-[#4f7a9e]"
              >
                {showCopy ? L.contact.copied : L.contact.copy}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {L.contact.other.map(([k, v]) => (
                <a
                  key={k}
                  className="block p-[18px] px-5 bg-verd-fons border border-crema/15 rounded-[14px] transition-all hover:bg-verd hover:-translate-y-0.5"
                  href="#"
                >
                  <div className="text-[11px] tracking-[0.14em] uppercase opacity-60 mb-1.5">{k}</div>
                  <div className="text-sm font-medium">{v}</div>
                </a>
              ))}
            </div>
          </div>

          <form
            className="bg-crema text-tinta p-9 rounded-[18px] border border-tinta/10"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <h3 className="m-0 mb-1.5 text-[26px] font-semibold -tracking-[0.02em] text-verd-dark">{L.contact.formH}</h3>
            <p className="m-0 mb-[22px] text-sm opacity-65">{L.contact.formSub}</p>
            <label className="flex flex-col gap-1.5 mb-3.5">
              <span className="text-[11px] tracking-[0.14em] uppercase font-semibold opacity-65">{L.contact.fName}</span>
              <input type="text" placeholder={L.contact.fNamePh} className="field" />
            </label>
            <label className="flex flex-col gap-1.5 mb-3.5">
              <span className="text-[11px] tracking-[0.14em] uppercase font-semibold opacity-65">{L.contact.fMail}</span>
              <input type="email" placeholder={L.contact.fMailPh} className="field" />
            </label>
            <label className="flex flex-col gap-1.5 mb-3.5">
              <span className="text-[11px] tracking-[0.14em] uppercase font-semibold opacity-65">{L.contact.fMotiu}</span>
              <select defaultValue="0" className="field">
                {L.contact.fOpts.map((o, i) => (
                  <option key={i} value={i}>
                    {o}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5 mb-3.5">
              <span className="text-[11px] tracking-[0.14em] uppercase font-semibold opacity-65">{L.contact.fMissa}</span>
              <textarea rows={4} placeholder={L.contact.fMissaPh} className="field" />
            </label>
            <button
              type="submit"
              className="inline-flex items-center gap-2 text-[15px] font-semibold py-3.5 px-[22px] rounded-full bg-blau text-crema border-0 cursor-pointer transition-colors hover:bg-[#4f7a9e]"
            >
              {L.contact.send}
            </button>
            <div className="flex gap-2 mt-[22px]">
              {['IG', 'FB', 'TT', '@'].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="w-9 h-9 inline-flex items-center justify-center border border-tinta/10 rounded-full text-[11px] font-bold tracking-[0.04em] transition-all hover:bg-verd-fons hover:text-crema hover:border-verd-fons"
                >
                  {s}
                </a>
              ))}
            </div>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-verd-dark text-crema py-[22px] px-5 lg:px-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 border-t border-crema/10 text-xs opacity-90">
        <div className="flex items-center gap-3">
          <span className="inline-flex shrink-0" aria-hidden>
            <img src="logo-castellers-lo-prado.png" alt="" className="w-[34px] h-[34px] block rounded-full object-cover" />
          </span>
          <span className="flex flex-col leading-tight">
            <b className="font-semibold text-[15px] -tracking-[0.01em] text-crema">Castellers de Lo Prado</b>
            <i className="not-italic text-[11px] text-crema opacity-55 tracking-[0.04em] mt-0.5">{L.foot.addr}</i>
          </span>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-1 opacity-70">
          <span>{L.foot.a}</span>
          <span>{L.foot.b}</span>
        </div>
      </footer>
    </div>
  );
}
