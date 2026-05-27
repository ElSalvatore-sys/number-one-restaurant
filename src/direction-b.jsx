import { useState } from 'react';

// Direction B — "Late-Night Poster"
(function () {
  const _B = window.BRAND;
  // Local override: darker, more burnt-orange amber for this direction only.
  const B = { ..._B, amber: '#B45309', amberDeep: '#92400E' };
  const P = window.PHOTOS;
  const M = window.MENU;
  const L = window.LOCATION;
  const PR = window.PRESS;
  const Photo = window.Photo;
  const Icon = window.Icon;

  const bStyles = {
    page: { width: '100%', minHeight: '100%', background: B.night, color: B.cream, fontFamily: "'Inter', system-ui, sans-serif", fontSize: 15, lineHeight: 1.5 },
    grotesk: { fontFamily: "'Space Grotesk', 'Inter Tight', sans-serif" },
    display: { fontFamily: "'Space Grotesk', 'Inter Tight', sans-serif", fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 0.9 },
    mono: { fontFamily: "'JetBrains Mono', ui-monospace, monospace", letterSpacing: 0 },
    tag: { display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '4px 10px', border: `1px solid ${B.amber}`, color: B.amber, borderRadius: 100 },
  };

  // Shared modal chrome — overlay + scrollable panel.
  function Modal({ onClose, eyebrow, headline, children }) {
    return (
      <div
        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.88)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
        onClick={onClose}
      >
        <div
          className="modal-panel"
          style={{ background: B.night, border: `1px solid rgba(245,230,211,0.18)`, maxWidth: 660, width: '100%', maxHeight: '88vh', overflowY: 'auto', padding: '48px 48px 40px', position: 'relative' }}
          onClick={e => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            style={{ position: 'absolute', top: 18, right: 22, background: 'none', border: 'none', color: 'rgba(245,230,211,0.55)', cursor: 'pointer', fontSize: 24, lineHeight: 1, padding: 0 }}
            aria-label="Schließen"
          >✕</button>
          <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.12em', marginBottom: 8 }}>{eyebrow}</div>
          <h2 className="modal-heading" style={{ ...bStyles.display, fontSize: 48, margin: '0 0 32px' }}>{headline}</h2>
          {children}
        </div>
      </div>
    );
  }

  function ImpressumModal({ onClose }) {
    const prose = { fontSize: 14, lineHeight: 1.8, color: 'rgba(245,230,211,0.82)' };
    const h3 = { ...bStyles.grotesk, fontSize: 13, fontWeight: 700, color: B.cream, marginTop: 24, marginBottom: 4 };
    return (
      <Modal onClose={onClose} eyebrow="RECHTLICHES" headline="IMPRESSUM.">
        <div style={prose}>
          <p style={{ marginTop: 0, ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.45)', letterSpacing: '0.1em' }}>ANGABEN GEMÄSS § 5 DDG</p>

          <p style={{ margin: 0 }}>
            ⟨Vor- und Nachname des Inhabers⟩<br/>
            Number One Restaurant<br/>
            Moritzstraße 60<br/>
            65185 Wiesbaden
          </p>

          <p style={h3}>Kontakt</p>
          <p style={{ margin: 0 }}>
            Telefon: +49 178 4932645<br/>
            E-Mail:{' '}
            <a href="mailto:n1rw@wiesbaden.de" style={{ color: B.amber, textDecoration: 'none' }}>n1rw@wiesbaden.de</a>
          </p>

          <p style={h3}>Umsatzsteuer-Identifikationsnummer</p>
          <p style={{ margin: 0 }}>
            Gemäß § 27 a UStG: ⟨USt-IdNr., z. B. DE… — falls vorhanden, sonst Steuernummer beim Finanzamt Wiesbaden eintragen⟩
          </p>

          <p style={h3}>Wirtschafts-Identifikationsnummer (W-IdNr.)</p>
          <p style={{ margin: 0 }}>⟨Nur angeben, sobald vom Finanzamt zugeteilt⟩</p>

          <p style={h3}>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</p>
          <p style={{ margin: 0 }}>⟨Vor- und Nachname⟩, Moritzstraße 60, 65185 Wiesbaden</p>

          <p style={h3}>Verbraucherstreitbeilegung / Universalschlichtungsstelle</p>
          <p style={{ margin: 0 }}>
            Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>

          <p style={{ marginTop: 32, marginBottom: 0, ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.35)', letterSpacing: '0.08em' }}>STAND: MAI 2026</p>
        </div>
      </Modal>
    );
  }

  function DatenschutzModal({ onClose }) {
    const prose = { fontSize: 14, lineHeight: 1.8, color: 'rgba(245,230,211,0.82)' };
    const h3 = { ...bStyles.grotesk, fontSize: 13, fontWeight: 700, color: B.cream, marginTop: 24, marginBottom: 4 };
    return (
      <Modal onClose={onClose} eyebrow="RECHTLICHES" headline="DATENSCHUTZ.">
        <div style={prose}>
          <p style={h3}>Verantwortlicher</p>
          <p style={{ margin: 0 }}>
            ⟨Inhaber⟩, Number One Restaurant, Moritzstraße 60, 65185 Wiesbaden,
            Telefon +49 178 4932645, E-Mail{' '}
            <a href="mailto:n1rw@wiesbaden.de" style={{ color: B.amber, textDecoration: 'none' }}>n1rw@wiesbaden.de</a>.
          </p>

          <p style={h3}>Grundsätzliches</p>
          <p style={{ margin: 0 }}>
            Diese Website dient ausschließlich der Information über unser Restaurant und Angebot.
            Es gibt <strong style={{ color: B.cream }}>keine Kontaktformulare, keine Benutzerkonten, keine Newsletter und kein
            Tracking / keine Analyse-Tools</strong>. Schriftarten werden lokal vom Server ausgeliefert –
            es findet <strong style={{ color: B.cream }}>keine Verbindung zu Google Fonts</strong> statt.
          </p>

          <p style={h3}>Hosting</p>
          <p style={{ margin: 0 }}>
            Diese Website wird bei <strong style={{ color: B.cream }}>Vercel Inc.</strong>, 440 N Barranca Ave #4133, Covina, CA 91723, USA,
            gehostet. Beim Aufruf der Seite verarbeitet Vercel technisch notwendige Server-Logdaten
            (siehe unten). Die Datenübermittlung in die USA ist durch geeignete Garantien
            (EU-Standardvertragsklauseln) abgesichert. Mit Vercel besteht ein Vertrag zur
            Auftragsverarbeitung (Art. 28 DSGVO).
          </p>

          <p style={h3}>Server-Logfiles</p>
          <p style={{ margin: 0 }}>
            Beim Besuch der Website werden automatisch folgende Daten in Server-Logfiles gespeichert:
            IP-Adresse (gekürzt/anonymisiert, soweit möglich), Datum und Uhrzeit des Zugriffs,
            abgerufene Datei, Browsertyp und Betriebssystem. Rechtsgrundlage ist unser berechtigtes
            Interesse am sicheren und stabilen Betrieb der Website (Art. 6 Abs. 1 lit. f DSGVO).
            Die Daten werden nach kurzer Zeit gelöscht.
          </p>

          <p style={h3}>Google Maps</p>
          <p style={{ margin: 0 }}>
            Auf der Seite ist eine Karte von <strong style={{ color: B.cream }}>Google Maps</strong> (Anbieter: Google Ireland Ltd.,
            Gordon House, Barrow Street, Dublin 4, Irland) eingebunden. Die Karte wird erst geladen,
            wenn du aktiv auf den Ladebutton klickst (Click-to-Load). Erst dann wird eine Verbindung
            zu Google-Servern aufgebaut und deine IP-Adresse an Google übertragen, ggf. in die USA.
            Rechtsgrundlage: berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO) an der
            nutzerfreundlichen Darstellung unserer Lage. Datenschutzinformationen von Google:{' '}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: B.amber, textDecoration: 'none' }}>policies.google.com/privacy</a>
          </p>

          <p style={h3}>Deine Rechte</p>
          <p style={{ margin: 0 }}>
            Du hast jederzeit das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung
            (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20)
            sowie Widerspruch (Art. 21 DSGVO). Wende dich dazu an die oben genannten Kontaktdaten.
          </p>

          <p style={h3}>Beschwerderecht</p>
          <p style={{ margin: 0 }}>
            Du hast das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Zuständig ist:{' '}
            <strong style={{ color: B.cream }}>Der Hessische Beauftragte für Datenschutz und Informationsfreiheit</strong>,
            Postfach 3163, 65021 Wiesbaden.
          </p>

          <p style={h3}>SSL/TLS-Verschlüsselung</p>
          <p style={{ margin: 0 }}>
            Diese Seite nutzt aus Sicherheitsgründen eine TLS-Verschlüsselung (https).
          </p>

          <p style={{ marginTop: 32, marginBottom: 0, ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.35)', letterSpacing: '0.08em' }}>STAND: MAI 2026</p>
        </div>
      </Modal>
    );
  }

  function Ticker({ items, bg = B.amber, fg = B.night }) {
    const content = items.join('   /   ');
    return (
      <div style={{ background: bg, color: fg, overflow: 'hidden', borderTop: `1px solid ${B.night}`, borderBottom: `1px solid ${B.night}` }}>
        <div className="ticker-strip" style={{ padding: '14px 0', ...bStyles.grotesk, fontSize: 14, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} style={{ paddingRight: 40 }}>{content}</span>
          ))}
        </div>
      </div>
    );
  }

  function Nav() {
    const navItems = [
      { label: 'Karte',     id: 'karte' },
      { label: 'Der Laden', id: 'laden' },
      { label: 'Stunden',   id: 'stunden' },
      { label: 'Kontakt',   id: 'kontakt' },
    ];
    return (
      <nav className="site-nav" style={{ position: 'relative', padding: '20px 56px', display: 'flex', alignItems: 'center', borderBottom: `1px solid rgba(245,230,211,0.12)` }}>
        <a href="#top" className="nav-link" style={{ ...bStyles.display, fontSize: 22, letterSpacing: '-0.03em', color: B.cream, textDecoration: 'none' }}>
          NO<span style={{ color: B.amber }}>1.</span>
        </a>
        <div className="nav-links" style={{ marginLeft: 48, display: 'flex', gap: 28, fontSize: 13, ...bStyles.grotesk, fontWeight: 500 }}>
          {navItems.map((t) => (
            <a key={t.id} href={`#${t.id}`} className="nav-link" style={{ color: B.cream, textDecoration: 'none', opacity: 0.8 }}>{t.label}</a>
          ))}
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={bStyles.tag}>
            <span className="pulse-dot" style={{ width: 6, height: 6, background: B.amber, borderRadius: '50%', color: B.amber }}/>
            jetzt offen
          </span>
        </div>
      </nav>
    );
  }

  function Hero() {
    return (
      <section id="laden" style={{ position: 'relative', padding: '48px 56px 72px' }}>
        <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 56, alignItems: 'center' }}>
          <div className="hero-stage">
            <div style={{ ...bStyles.mono, fontSize: 12, color: B.amber, marginBottom: 32, display: 'flex', gap: 18 }}>
              <span>WIESBADEN-MITTE</span><span>·</span><span>MORITZSTR. 60</span><span>·</span><span>4,8 ★</span>
            </div>
            <h1 className="hero-h1" style={{ ...bStyles.display, fontSize: 188, margin: 0, color: B.cream }}>
              NUMBER<br/>
              <span style={{ color: B.amber }}>ONE.</span>
            </h1>
            <p style={{ marginTop: 32, maxWidth: 480, fontSize: 17, lineHeight: 1.55, color: 'rgba(245,230,211,0.75)' }}>
              Am Spieß geschichtet, frisch ins geröstete Brot. Hähnchen, Fleisch oder knusprige Falafel – mit Knoblauchsoße und Essiggurken. Handgemacht.
            </p>
            <div style={{ marginTop: 36, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <a
                href="tel:+491784932645"
                className="btn-amber"
                style={{ background: B.amber, color: B.night, padding: '18px 28px', ...bStyles.grotesk, fontSize: 15, fontWeight: 700, textDecoration: 'none', letterSpacing: '0.02em', display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                ANRUFEN <Icon name="arrow" size={18}/>
              </a>
              <a href="#karte" className="nav-link" style={{ color: B.cream, padding: '18px 0', ...bStyles.grotesk, fontSize: 14, fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: 4 }}>
                oder zur Karte scrollen
              </a>
            </div>
          </div>
          <div style={{ position: 'relative' }} className="hero-photo">
            <Photo src={P.heroB} alt="Shawarma frisch vom Spieß" style={{ width: '100%', aspectRatio: '4/5', filter: 'contrast(1.05) saturate(0.95)' }} />
            <div className="hero-badge" style={{ position: 'absolute', bottom: -28, left: -28, background: B.amber, color: B.night, padding: '20px 24px', minWidth: 240 }}>
              <div style={{ ...bStyles.mono, fontSize: 10, letterSpacing: '0.12em' }}>NO. 001 · SIGNATURE</div>
              <div style={{ ...bStyles.display, fontSize: 32, marginTop: 6 }}>SHAWARMA</div>
              <div style={{ ...bStyles.mono, fontSize: 11, marginTop: 8, display: 'flex', justifyContent: 'space-between' }}>
                <span>Hähnchen · Knoblauch</span><span>4,50 €</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  function MetricsStrip() {
    const items = [
      { static: '4,8★',                             v: 'Google-Bewertung' },
      { n: 81,  prefix: '',  suffix: '',            v: '81 Bewertungen' },
      { n: 10,  prefix: '',  suffix: ' Min',        v: 'Abholung' },
      { static: '12–23',                            v: 'Mo–Do + So' },
      { static: '12–00',                            v: 'Fr – Sa' },
    ];
    return (
      <section className="reveal metrics-grid" style={{ padding: '32px 56px', borderTop: `1px solid rgba(245,230,211,0.12)`, borderBottom: `1px solid rgba(245,230,211,0.12)`, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)' }}>
        {items.map((it, i) => (
          <div key={i} style={{ padding: '0 24px', borderLeft: i === 0 ? 'none' : `1px solid rgba(245,230,211,0.12)` }}>
            {it.static ? (
              <div style={{ ...bStyles.display, fontSize: 44, color: B.amber }}>{it.static}</div>
            ) : (
              <div
                style={{ ...bStyles.display, fontSize: 44, color: B.amber }}
                data-count-to={it.n}
                data-count-prefix={it.prefix}
                data-count-suffix={it.suffix}
              >
                {it.prefix}0{it.suffix}
              </div>
            )}
            <div style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.6)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 4 }}>{it.v}</div>
          </div>
        ))}
      </section>
    );
  }

  function SignaturePoster() {
    return (
      <section id="karte" className="reveal" style={{ padding: '96px 56px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 48, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div style={{ ...bStyles.mono, fontSize: 12, color: B.amber, letterSpacing: '0.12em' }}>DIE DREI</div>
            <h2 className="section-heading" style={{ ...bStyles.display, fontSize: 104, margin: '8px 0 0' }}>
              DIE KERN<span style={{ color: B.amber }}>-</span>KARTE.
            </h2>
          </div>
          <div style={{ maxWidth: 340, fontSize: 14, color: 'rgba(245,230,211,0.7)' }}>
            Drei Klassiker. Das ist die Bühne. Hähnchen-Shawarma, Fleisch-Shawarma oder knusprige Falafel.
          </div>
        </div>

        <div className="cards-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
          {M.smash.items.map((it, i) => (
            <article key={it.name} className="burger-card reveal" style={{ background: 'rgba(245,230,211,0.04)', border: `1px solid rgba(245,230,211,0.12)`, padding: 0, display: 'flex', flexDirection: 'column' }}>
              <div style={{ overflow: 'hidden' }}>
                <Photo src={P[it.photo]} alt={it.name} className="card-photo" style={{ width: '100%', aspectRatio: '1/1', filter: 'contrast(1.08) saturate(0.9)' }}>
                  <div style={{ position: 'absolute', top: 16, left: 16, ...bStyles.mono, fontSize: 10, letterSpacing: '0.1em', color: B.amber }}>№ 00{i + 1}</div>
                  <div style={{ position: 'absolute', top: 16, right: 16, ...bStyles.tag, borderColor: it.tag === 'Veggie' ? B.cream : B.amber, color: it.tag === 'Veggie' ? B.cream : B.amber, background: 'rgba(14,11,8,0.5)' }}>
                    <Icon name={it.tag === 'Veggie' ? 'leaf' : it.tag === 'Hot' ? 'flame' : 'star'} size={12} />{it.tag}
                  </div>
                </Photo>
              </div>
              <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                <h3 style={{ ...bStyles.display, fontSize: 40, margin: 0 }}>{it.name.toUpperCase()}</h3>
                <p style={{ margin: 0, fontSize: 14, color: 'rgba(245,230,211,0.7)', lineHeight: 1.5 }}>{it.de}</p>
                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', paddingTop: 14, borderTop: `1px dashed rgba(245,230,211,0.2)` }}>
                  <span style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.5)', letterSpacing: '0.1em' }}>PREIS</span>
                  <span style={{ ...bStyles.display, fontSize: 32, color: B.amber }}>{it.price}€</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  function SideMenu() {
    const groups = [M.classics, M.beilagen, M.andere];
    return (
      <section className="reveal r-pad" style={{ padding: '72px 56px', background: 'rgba(245,230,211,0.03)', borderTop: `1px solid rgba(245,230,211,0.12)`, borderBottom: `1px solid rgba(245,230,211,0.12)` }}>
        <div className="menu-groups" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40 }}>
          {groups.map((g, gi) => (
            <div key={g.title} className="reveal menu-group-item" style={{ transitionDelay: `${gi * 0.1}s` }}>
              <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.12em', marginBottom: 8 }}>—— {g.title.toUpperCase()}</div>
              <h3 style={{ ...bStyles.display, fontSize: 28, margin: 0, marginBottom: 14 }}>{g.subtitle}</h3>
              <div style={{ marginTop: 16 }}>
                {g.items.map((it) => (
                  <div key={it.name} style={{ padding: '14px 0', borderTop: `1px solid rgba(245,230,211,0.12)`, display: 'grid', gridTemplateColumns: '1fr auto', gap: 12 }}>
                    <div>
                      <div style={{ ...bStyles.grotesk, fontSize: 16, fontWeight: 600 }}>{it.name}</div>
                      <div style={{ fontSize: 12, color: 'rgba(245,230,211,0.55)', marginTop: 3 }}>{it.de}</div>
                    </div>
                    <div style={{ ...bStyles.mono, fontSize: 14, color: B.amber, alignSelf: 'start' }}>{it.price}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 56 }}>
          <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.12em', marginBottom: 8 }}>—— {M.drinks.title.toUpperCase()}</div>
          <h3 style={{ ...bStyles.display, fontSize: 28, margin: '0 0 20px' }}>{M.drinks.items.length} alkoholfreie Optionen.</h3>
          <div className="drinks-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px 24px' }}>
            {M.drinks.items.map((it) => (
              <div key={it.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px dotted rgba(245,230,211,0.2)`, fontSize: 13 }}>
                <span>{it.name}</span>
                <span style={{ ...bStyles.mono, color: B.amber }}>{it.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  function LocationHours() {
    const [mapLoaded, setMapLoaded] = useState(false);
    const mapsQuery = encodeURIComponent('Number One Restaurant, Moritzstraße 60, 65185 Wiesbaden');
    const mapsEmbed = `https://maps.google.com/maps?q=${mapsQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
    const mapsLink  = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

    return (
      <section id="stunden" className="reveal location-grid" style={{ padding: '96px 56px', display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 48, alignItems: 'stretch' }}>
        <div className="reveal reveal-left" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ ...bStyles.mono, fontSize: 12, color: B.amber, letterSpacing: '0.12em' }}>BESUCH UNS</div>
          <h2 style={{ ...bStyles.display, fontSize: 64, margin: '8px 0 40px' }}>
            NUMBER<span style={{ color: B.amber }}> ONE.</span>
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0, borderTop: `1px solid rgba(245,230,211,0.15)` }}>
            <div style={{ padding: '20px 0', borderBottom: `1px solid rgba(245,230,211,0.12)`, display: 'grid', gridTemplateColumns: '120px 1fr', alignItems: 'baseline', gap: 16 }}>
              <div style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.5)', letterSpacing: '0.12em' }}>ADRESSE</div>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" style={{ ...bStyles.grotesk, fontSize: 22, fontWeight: 500, lineHeight: 1.3, color: B.cream, textDecoration: 'none' }}>
                {L.street}<br/>{L.city}
              </a>
            </div>
            <div style={{ padding: '20px 0', borderBottom: `1px solid rgba(245,230,211,0.12)`, display: 'grid', gridTemplateColumns: '120px 1fr', alignItems: 'baseline', gap: 16 }}>
              <div style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.5)', letterSpacing: '0.12em' }}>TELEFON</div>
              <a href={`tel:${L.phone.replace(/\s/g, '')}`} style={{ ...bStyles.grotesk, fontSize: 22, fontWeight: 500, color: B.cream, textDecoration: 'none' }}>
                {L.phone}
              </a>
            </div>

            <div style={{ padding: '24px 0 4px' }}>
              <div style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.5)', letterSpacing: '0.12em', marginBottom: 14 }}>OEFFNUNGSZEITEN</div>
              {L.hours.map((h, i) => (
                <div key={h.day} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderTop: i === 0 ? 'none' : `1px solid rgba(245,230,211,0.08)`, ...bStyles.grotesk, fontSize: 15, fontWeight: 500 }}>
                  <span>{h.day}</span>
                  <span style={{ ...bStyles.mono, color: B.amber }}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Map area — click-to-load so Google Maps iframe only connects on user request */}
        <div className="location-map reveal reveal-right" style={{ position: 'relative', minHeight: 580, overflow: 'hidden', border: `1px solid rgba(245,230,211,0.12)` }}>
          {mapLoaded ? (
            <>
              <iframe
                title="Number One Restaurant — Moritzstraße 60, Wiesbaden"
                src={mapsEmbed}
                width="100%"
                height="100%"
                style={{ position: 'absolute', inset: 0, border: 0, filter: 'grayscale(0.15) contrast(1.05)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-amber"
                style={{ position: 'absolute', top: 14, left: 14, background: B.amber, color: B.night, padding: '10px 14px', ...bStyles.grotesk, fontSize: 13, fontWeight: 700, textDecoration: 'none', letterSpacing: '0.02em', boxShadow: '0 4px 12px rgba(0,0,0,0.25)' }}>
                ROUTE PLANEN →
              </a>
            </>
          ) : (
            <div
              style={{ position: 'absolute', inset: 0, background: 'rgba(245,230,211,0.03)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, cursor: 'pointer' }}
              onClick={() => setMapLoaded(true)}
              role="button"
              aria-label="Karte von Google Maps laden"
            >
              <div style={{ ...bStyles.display, fontSize: 18, color: 'rgba(245,230,211,0.25)', letterSpacing: '-0.02em', textAlign: 'center' }}>
                MORITZSTR. 60<br/>65185 WIESBADEN
              </div>
              <button
                style={{ background: B.amber, color: B.night, border: 'none', cursor: 'pointer', padding: '14px 28px', ...bStyles.grotesk, fontSize: 14, fontWeight: 700, letterSpacing: '0.02em' }}
                onClick={() => setMapLoaded(true)}
              >
                KARTE LADEN →
              </button>
              <p style={{ margin: 0, ...bStyles.mono, fontSize: 10, color: 'rgba(245,230,211,0.3)', letterSpacing: '0.06em', textAlign: 'center', maxWidth: 260, lineHeight: 1.6 }}>
                BEIM KLICK WIRD EINE VERBINDUNG ZU<br/>GOOGLE MAPS AUFGEBAUT.
              </p>
            </div>
          )}
        </div>
      </section>
    );
  }

  function Footer({ onImpressum, onDatenschutz }) {
    const linkStyle = { background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(245,230,211,0.55)', fontSize: 12, padding: 0, display: 'block', lineHeight: 1.8, fontFamily: "'Space Grotesk', 'Inter Tight', sans-serif", textAlign: 'left' };
    return (
      <footer id="kontakt" className="reveal" style={{ padding: '48px 56px 32px', borderTop: `1px solid rgba(245,230,211,0.12)` }}>
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 32 }}>
          <div className="reveal">
            <div style={{ ...bStyles.display, fontSize: 56 }}>NUMBER<span style={{ color: B.amber }}> 1.</span></div>
            <div style={{ fontSize: 13, color: 'rgba(245,230,211,0.5)', marginTop: 12, maxWidth: 280 }}>Shawarma & Falafel. Wiesbaden-Mitte.</div>
          </div>
          <div className="reveal" style={{ transitionDelay: '0.1s' }}>
            <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.1em', marginBottom: 10 }}>BESUCH</div>
            <div style={{ fontSize: 13, lineHeight: 1.8 }}>{L.street}<br/>{L.city}</div>
          </div>
          <div className="reveal" style={{ transitionDelay: '0.2s' }}>
            <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.1em', marginBottom: 10 }}>FOLGEN</div>
            <div style={{ fontSize: 13, lineHeight: 1.8 }}>Google · +49 178 4932645</div>
          </div>
          <div className="reveal" style={{ transitionDelay: '0.3s' }}>
            <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.1em', marginBottom: 10 }}>LEGAL</div>
            <button style={linkStyle} onClick={onImpressum}>Impressum</button>
            <button style={linkStyle} onClick={onDatenschutz}>Datenschutz</button>
            <span style={{ fontSize: 12, lineHeight: 1.8, color: 'rgba(245,230,211,0.55)' }}>AGB</span>
          </div>
        </div>
        <div style={{ marginTop: 32, paddingTop: 20, borderTop: `1px solid rgba(245,230,211,0.1)`, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: 10, color: 'rgba(245,230,211,0.4)', letterSpacing: '0.1em' }}>
          <span>© 2026 NUMBER ONE RESTAURANT</span>
          <span>{L.ownerLine.toUpperCase()}</span>
        </div>
      </footer>
    );
  }

  window.DirectionB = function DirectionB() {
    const [modal, setModal] = useState(null); // null | 'impressum' | 'datenschutz'
    const closeModal = () => setModal(null);
    return (
      <div id="top" style={bStyles.page}>
        {modal === 'impressum'   && <ImpressumModal   onClose={closeModal} />}
        {modal === 'datenschutz' && <DatenschutzModal onClose={closeModal} />}
        <Nav />
        <Hero />
        <Ticker items={['number one ★', 'frisch vom spieß', 'mitten in wiesbaden', '4,8 ★ auf google', 'shawarma & falafel', 'bis mitternacht fr/sa']} />
        <MetricsStrip />
        <SignaturePoster />
        <SideMenu />
        <LocationHours />
        <Ticker items={['moritzstr. 60', 'wiesbaden-mitte', '12:00 — 23:00', 'google ★ 4,8', '+49 178 4932645']} bg={B.cream} fg={B.night} />
        <Footer onImpressum={() => setModal('impressum')} onDatenschutz={() => setModal('datenschutz')} />
      </div>
    );
  };
})();
