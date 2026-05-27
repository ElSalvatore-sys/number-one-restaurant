import { useState, useRef } from 'react';
import { useBasket } from './useBasket.js';
import { sendOrder } from './order/sendOrder.js';

// Direction B — "Late-Night Poster"
(function () {
  const _B = window.BRAND;
  const B = { ..._B, amber: '#B45309', amberDeep: '#92400E' };
  const P = window.PHOTOS;
  const M = window.MENU;
  const L = window.LOCATION;
  const Photo = window.Photo;
  const Icon = window.Icon;

  const bStyles = {
    page:    { width: '100%', minHeight: '100%', background: B.night, color: B.cream, fontFamily: "'Inter', system-ui, sans-serif", fontSize: 15, lineHeight: 1.5 },
    grotesk: { fontFamily: "'Space Grotesk', 'Inter Tight', sans-serif" },
    display: { fontFamily: "'Space Grotesk', 'Inter Tight', sans-serif", fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 0.9 },
    mono:    { fontFamily: "'JetBrains Mono', ui-monospace, monospace", letterSpacing: 0 },
    tag:     { display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '4px 10px', border: `1px solid ${B.amber}`, color: B.amber, borderRadius: 100 },
  };

  function disp(isRTL) {
    return isRTL
      ? { ...bStyles.display, fontFamily: 'system-ui, sans-serif', letterSpacing: 0, lineHeight: 1.1 }
      : bStyles.display;
  }
  function grotsk(isRTL) {
    return isRTL ? { ...bStyles.grotesk, fontFamily: 'system-ui, sans-serif' } : bStyles.grotesk;
  }

  const fmt = c => (c / 100).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });

  // Delivery zone lookup. Returns { zone, fee, error, freeDelivery }.
  // error: null | 'no-zone' | 'below-min'
  function computeDelivery(subtotalCents, plzStr, zones) {
    const plz = (plzStr || '').trim();
    if (!plz) return { zone: null, fee: 0, error: null, freeDelivery: false };
    const zone = zones.find(z => z.plz.includes(plz));
    if (!zone) return { zone: null, fee: 0, error: 'no-zone', freeDelivery: false };
    const freeDelivery = subtotalCents >= zone.freeOver;
    const fee = freeDelivery ? 0 : zone.fee;
    if (subtotalCents < zone.min) return { zone, fee, error: 'below-min', freeDelivery: false };
    return { zone, fee, error: null, freeDelivery };
  }

  // +/– qty stepper for a single menu item.
  function Stepper({ id, name, priceCents, bsk }) {
    const line = bsk.basket[id];
    const btnBase = { background: 'none', border: 'none', color: B.amber, cursor: 'pointer', fontSize: 18, fontWeight: 700, lineHeight: 1, minHeight: 44, padding: '0 14px' };
    if (!line) {
      return (
        <button
          onClick={() => bsk.add(id, name, priceCents)}
          style={{ marginTop: 10, width: '100%', background: 'none', border: `1px solid ${B.amber}`, color: B.amber, cursor: 'pointer', padding: '10px 14px', ...bStyles.grotesk, fontSize: 13, fontWeight: 700, letterSpacing: '0.04em', minHeight: 44 }}
        >
          + Hinzufügen
        </button>
      );
    }
    return (
      <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', border: `1px solid ${B.amber}` }}>
        <button onClick={() => bsk.dec(id)} aria-label="Weniger" style={btnBase}>–</button>
        <span style={{ ...bStyles.mono, color: B.cream, fontSize: 15, flex: 1, textAlign: 'center' }}>{line.qty}</span>
        <button onClick={() => bsk.inc(id)} aria-label="Mehr" style={btnBase}>+</button>
      </div>
    );
  }

  // Segmented pickup/delivery toggle shown at top of basket.
  function FulfilmentToggle({ mode, setMode, D, T }) {
    const eta = mode === 'pickup' ? D.etaPickup : D.etaDelivery;
    return (
      <div style={{ padding: '14px 20px', borderBottom: `1px solid rgba(245,230,211,0.12)` }}>
        <div style={{ display: 'flex', border: `1px solid rgba(245,230,211,0.2)` }}>
          {['pickup', 'delivery'].map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              style={{
                flex: 1,
                background: mode === m ? B.amber : 'none',
                border: 'none',
                color: mode === m ? B.night : 'rgba(245,230,211,0.55)',
                cursor: 'pointer',
                padding: '10px 8px',
                ...bStyles.grotesk,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.02em',
                minHeight: 44,
                transition: 'background 0.15s, color 0.15s',
              }}
            >
              {m === 'pickup' ? T.basket.pickup : T.basket.delivery}
            </button>
          ))}
        </div>
        <div style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.45)', marginTop: 8 }}>{eta}</div>
      </div>
    );
  }

  // PLZ input + inline validation feedback (delivery mode only).
  function PlzInput({ plz, setPlz, deliveryInfo, subtotalCents, T }) {
    const hasPlz = plz.trim().length > 0;
    const isErr = hasPlz && deliveryInfo.error;
    return (
      <div style={{ padding: '12px 20px', borderBottom: `1px solid rgba(245,230,211,0.08)` }}>
        <input
          type="text"
          inputMode="numeric"
          maxLength={5}
          placeholder={T.basket.plzPlaceholder}
          value={plz}
          onChange={e => setPlz(e.target.value.replace(/\D/g, ''))}
          style={{
            width: '100%',
            boxSizing: 'border-box',
            background: 'rgba(245,230,211,0.06)',
            border: `1px solid ${isErr ? 'rgba(239,68,68,0.6)' : 'rgba(245,230,211,0.2)'}`,
            color: B.cream,
            padding: '10px 12px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 15,
            letterSpacing: '0.12em',
            outline: 'none',
          }}
          aria-label="Postleitzahl"
        />
        {hasPlz && deliveryInfo.error === 'no-zone' && (
          <p style={{ margin: '6px 0 0', fontSize: 12, color: '#F87171', ...bStyles.grotesk, lineHeight: 1.4 }}>
            {T.basket.errNoZone}
          </p>
        )}
        {hasPlz && deliveryInfo.error === 'below-min' && deliveryInfo.zone && (
          <p style={{ margin: '6px 0 0', fontSize: 12, color: '#F87171', ...bStyles.grotesk, lineHeight: 1.4 }}>
            {T.basket.errBelowMin(fmt(deliveryInfo.zone.min), fmt(deliveryInfo.zone.min - subtotalCents))}
          </p>
        )}
        {hasPlz && !deliveryInfo.error && deliveryInfo.freeDelivery && (
          <p style={{ margin: '6px 0 0', fontSize: 12, color: '#4ADE80', ...bStyles.grotesk }}>
            {T.basket.freeDelivery}
          </p>
        )}
      </div>
    );
  }

  // Shared basket footer: subtotal / delivery fee / total + checkout button.
  function BasketFooter({ subtotalCents, mode, deliveryInfo, grandTotal, canOrder, T, onCheckout, large }) {
    const rowStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: large ? 8 : 6 };
    const labelStyle = { ...bStyles.grotesk, fontSize: large ? 13 : 12, color: 'rgba(245,230,211,0.6)' };
    const valueStyle = { ...bStyles.mono, fontSize: large ? 13 : 12, color: 'rgba(245,230,211,0.6)' };
    const totalLabelStyle = { ...bStyles.grotesk, fontSize: large ? 15 : 14, fontWeight: 700 };
    const totalValueStyle = { ...bStyles.mono, fontSize: large ? 15 : 14, color: B.amber };

    return (
      <div style={{ padding: large ? '16px 20px' : '14px 20px', borderTop: `1px solid rgba(245,230,211,0.12)`, flexShrink: 0 }}>
        {mode === 'delivery' ? (
          <>
            <div style={rowStyle}>
              <span style={labelStyle}>{T.basket.subtotal}</span>
              <span style={valueStyle}>{fmt(subtotalCents)}</span>
            </div>
            <div style={{ ...rowStyle, marginBottom: large ? 10 : 8 }}>
              <span style={{ ...labelStyle, color: deliveryInfo.freeDelivery ? '#4ADE80' : labelStyle.color }}>
                {deliveryInfo.freeDelivery ? T.basket.freeDelivery : T.basket.deliveryFee}
              </span>
              <span style={{ ...valueStyle, color: deliveryInfo.freeDelivery ? '#4ADE80' : valueStyle.color }}>
                {!deliveryInfo.zone ? '—' : fmt(deliveryInfo.fee)}
              </span>
            </div>
            <div style={{ borderTop: `1px solid rgba(245,230,211,0.12)`, paddingTop: large ? 10 : 8, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: large ? 14 : 12 }}>
              <span style={totalLabelStyle}>{T.basket.total}</span>
              <span style={totalValueStyle}>{fmt(grandTotal)}</span>
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: large ? 14 : 12 }}>
            <span style={totalLabelStyle}>{T.basket.total}</span>
            <span style={totalValueStyle}>{fmt(grandTotal)}</span>
          </div>
        )}
        <button
          onClick={canOrder ? onCheckout : undefined}
          disabled={!canOrder}
          style={{
            width: '100%',
            background: canOrder ? B.amber : 'rgba(245,230,211,0.12)',
            border: 'none',
            color: canOrder ? B.night : 'rgba(245,230,211,0.3)',
            cursor: canOrder ? 'pointer' : 'not-allowed',
            padding: large ? '15px 20px' : '13px 20px',
            ...bStyles.grotesk,
            fontSize: large ? 15 : 14,
            fontWeight: 700,
            letterSpacing: '0.02em',
            minHeight: large ? 52 : 48,
          }}
        >
          {T.basket.orderBtn}
        </button>
      </div>
    );
  }

  // Line item row shared between panel and drawer.
  function BasketLine({ l, bsk }) {
    return (
      <div style={{ padding: '12px 20px', borderBottom: `1px solid rgba(245,230,211,0.08)`, display: 'flex', gap: 10, alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <div style={{ ...bStyles.grotesk, fontSize: 13, fontWeight: 600 }}>{l.name}</div>
          <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, marginTop: 2 }}>{fmt(l.priceCents)}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', border: `1px solid rgba(245,230,211,0.2)` }}>
          <button aria-label="Weniger" onClick={() => bsk.dec(l.id)} style={{ background: 'none', border: 'none', color: B.amber, cursor: 'pointer', padding: '4px 10px', fontSize: 16, fontWeight: 700, minHeight: 36 }}>–</button>
          <span style={{ ...bStyles.mono, fontSize: 13, minWidth: 20, textAlign: 'center', color: B.cream }}>{l.qty}</span>
          <button aria-label="Mehr" onClick={() => bsk.inc(l.id)} style={{ background: 'none', border: 'none', color: B.amber, cursor: 'pointer', padding: '4px 10px', fontSize: 16, fontWeight: 700, minHeight: 36 }}>+</button>
        </div>
      </div>
    );
  }

  // Desktop sticky basket sidebar (≥1024px).
  function BasketPanel({ bsk, mode, setMode, plz, setPlz, deliveryInfo, grandTotal, canOrder, lang, D, onCheckout }) {
    const T = window.TRANSLATIONS[lang];
    return (
      <aside className="basket-desktop" style={{ width: 300, flexShrink: 0, position: 'sticky', top: 72, alignSelf: 'flex-start', maxHeight: 'calc(100vh - 96px)', overflowY: 'auto', background: 'rgba(245,230,211,0.04)', border: `1px solid rgba(245,230,211,0.15)`, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '18px 20px 14px', borderBottom: `1px solid rgba(245,230,211,0.12)`, flexShrink: 0 }}>
          <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.12em' }}>{T.basket.title}</div>
          {bsk.itemCount > 0 && (
            <div style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.4)', marginTop: 3 }}>{T.basket.items(bsk.itemCount)}</div>
          )}
        </div>

        <FulfilmentToggle mode={mode} setMode={setMode} D={D} T={T} />

        {mode === 'delivery' && (
          <PlzInput plz={plz} setPlz={setPlz} deliveryInfo={deliveryInfo} subtotalCents={bsk.totalCents} T={T} />
        )}

        {bsk.lines.length === 0 ? (
          <div style={{ padding: '28px 20px', textAlign: 'center', color: 'rgba(245,230,211,0.35)', fontSize: 13, flex: 1 }}>
            {T.basket.empty}
          </div>
        ) : (
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {bsk.lines.map(l => <BasketLine key={l.id} l={l} bsk={bsk} />)}
          </div>
        )}

        {bsk.lines.length > 0 && (
          <BasketFooter
            subtotalCents={bsk.totalCents}
            mode={mode}
            deliveryInfo={deliveryInfo}
            grandTotal={grandTotal}
            canOrder={canOrder}
            T={T}
            onCheckout={onCheckout}
            large={false}
          />
        )}
      </aside>
    );
  }

  // Mobile fixed bottom bar — shows when basket has items.
  function BasketBar({ bsk, grandTotal, lang, onOpen }) {
    const { itemCount } = bsk;
    const T = window.TRANSLATIONS[lang];
    if (itemCount === 0) return null;
    return (
      <div
        className="basket-bar"
        onClick={onOpen}
        role="button"
        aria-label="Warenkorb öffnen"
        style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: B.amber, color: B.night, padding: '14px 20px', paddingBottom: 'calc(14px + env(safe-area-inset-bottom, 0px))', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', zIndex: 900, ...bStyles.grotesk, fontWeight: 700, fontSize: 15 }}
      >
        <span>{T.basket.openBtn} · {itemCount}</span>
        <span>{fmt(grandTotal)}</span>
      </div>
    );
  }

  // Mobile full-screen bottom-sheet basket drawer.
  function BasketDrawer({ bsk, open, mode, setMode, plz, setPlz, deliveryInfo, grandTotal, canOrder, lang, D, onClose, onCheckout }) {
    const T = window.TRANSLATIONS[lang];
    if (!open) return null;
    return (
      <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.72)', zIndex: 950 }} onClick={onClose}>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: B.night, border: `1px solid rgba(245,230,211,0.18)`, borderBottom: 'none', maxHeight: '92vh', display: 'flex', flexDirection: 'column' }} onClick={e => e.stopPropagation()}>

          {/* Header */}
          <div style={{ padding: '16px 20px', borderBottom: `1px solid rgba(245,230,211,0.12)`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
            <div>
              <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.12em' }}>{T.basket.title}</div>
              {bsk.itemCount > 0 && <div style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.4)', marginTop: 2 }}>{T.basket.items(bsk.itemCount)}</div>}
            </div>
            <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'rgba(245,230,211,0.55)', cursor: 'pointer', fontSize: 22, padding: 0, lineHeight: 1 }}>✕</button>
          </div>

          <FulfilmentToggle mode={mode} setMode={setMode} D={D} T={T} />

          {mode === 'delivery' && (
            <PlzInput plz={plz} setPlz={setPlz} deliveryInfo={deliveryInfo} subtotalCents={bsk.totalCents} T={T} />
          )}

          {/* Scrollable lines */}
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {bsk.lines.map(l => (
              <div key={l.id} style={{ padding: '14px 20px', borderBottom: `1px solid rgba(245,230,211,0.08)`, display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ ...bStyles.grotesk, fontSize: 14, fontWeight: 600 }}>{l.name}</div>
                  <div style={{ ...bStyles.mono, fontSize: 12, color: B.amber, marginTop: 2 }}>{fmt(l.priceCents)}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', border: `1px solid rgba(245,230,211,0.2)` }}>
                  <button aria-label="Weniger" onClick={() => bsk.dec(l.id)} style={{ background: 'none', border: 'none', color: B.amber, cursor: 'pointer', padding: '6px 14px', fontSize: 18, fontWeight: 700, minHeight: 44 }}>–</button>
                  <span style={{ ...bStyles.mono, fontSize: 15, minWidth: 28, textAlign: 'center', color: B.cream }}>{l.qty}</span>
                  <button aria-label="Mehr" onClick={() => bsk.inc(l.id)} style={{ background: 'none', border: 'none', color: B.amber, cursor: 'pointer', padding: '6px 14px', fontSize: 18, fontWeight: 700, minHeight: 44 }}>+</button>
                </div>
              </div>
            ))}
          </div>

          {bsk.lines.length > 0 && (
            <BasketFooter
              subtotalCents={bsk.totalCents}
              mode={mode}
              deliveryInfo={deliveryInfo}
              grandTotal={grandTotal}
              canOrder={canOrder}
              T={T}
              onCheckout={onCheckout}
              large={true}
            />
          )}
        </div>
      </div>
    );
  }

  // Shared modal chrome.
  function Modal({ onClose, eyebrow, headline, children }) {
    return (
      <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.88)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }} onClick={onClose}>
        <div className="modal-panel" style={{ background: B.night, border: `1px solid rgba(245,230,211,0.18)`, maxWidth: 660, width: '100%', maxHeight: '88vh', overflowY: 'auto', padding: '48px 48px 40px', position: 'relative' }} onClick={e => e.stopPropagation()}>
          <button onClick={onClose} style={{ position: 'absolute', top: 18, right: 22, background: 'none', border: 'none', color: 'rgba(245,230,211,0.55)', cursor: 'pointer', fontSize: 24, lineHeight: 1, padding: 0 }} aria-label="Schließen">✕</button>
          <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.12em', marginBottom: 8 }}>{eyebrow}</div>
          <h2 className="modal-heading" style={{ ...bStyles.display, fontSize: 48, margin: '0 0 32px' }}>{headline}</h2>
          {children}
        </div>
      </div>
    );
  }

  // Legal modals stay in German — Impressum/Datenschutz are German legal requirements.
  function ImpressumModal({ onClose }) {
    const prose = { fontSize: 14, lineHeight: 1.8, color: 'rgba(245,230,211,0.82)' };
    const h3 = { ...bStyles.grotesk, fontSize: 13, fontWeight: 700, color: B.cream, marginTop: 24, marginBottom: 4 };
    return (
      <Modal onClose={onClose} eyebrow="RECHTLICHES" headline="IMPRESSUM.">
        <div style={prose}>
          <p style={{ marginTop: 0, ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.45)', letterSpacing: '0.1em' }}>ANGABEN GEMÄSS § 5 DDG</p>
          <p style={{ margin: 0 }}>⟨Vor- und Nachname des Inhabers⟩<br/>Number One Restaurant<br/>Moritzstraße 60<br/>65185 Wiesbaden</p>
          <p style={h3}>Kontakt</p>
          <p style={{ margin: 0 }}>Telefon: +49 178 4932645<br/>E-Mail:{' '}<a href="mailto:n1rw@wiesbaden.de" style={{ color: B.amber, textDecoration: 'none' }}>n1rw@wiesbaden.de</a></p>
          <p style={h3}>Umsatzsteuer-Identifikationsnummer</p>
          <p style={{ margin: 0 }}>Gemäß § 27 a UStG: ⟨USt-IdNr., z. B. DE… — falls vorhanden, sonst Steuernummer beim Finanzamt Wiesbaden eintragen⟩</p>
          <p style={h3}>Wirtschafts-Identifikationsnummer (W-IdNr.)</p>
          <p style={{ margin: 0 }}>⟨Nur angeben, sobald vom Finanzamt zugeteilt⟩</p>
          <p style={h3}>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</p>
          <p style={{ margin: 0 }}>⟨Vor- und Nachname⟩, Moritzstraße 60, 65185 Wiesbaden</p>
          <p style={h3}>Verbraucherstreitbeilegung / Universalschlichtungsstelle</p>
          <p style={{ margin: 0 }}>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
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
          <p style={{ margin: 0 }}>⟨Inhaber⟩, Number One Restaurant, Moritzstraße 60, 65185 Wiesbaden, Telefon +49 178 4932645, E-Mail{' '}<a href="mailto:n1rw@wiesbaden.de" style={{ color: B.amber, textDecoration: 'none' }}>n1rw@wiesbaden.de</a>.</p>
          <p style={h3}>Grundsätzliches</p>
          <p style={{ margin: 0 }}>Diese Website dient ausschließlich der Information über unser Restaurant und Angebot. Es gibt <strong style={{ color: B.cream }}>keine Kontaktformulare, keine Benutzerkonten, keine Newsletter und kein Tracking / keine Analyse-Tools</strong>. Schriftarten werden lokal vom Server ausgeliefert – es findet <strong style={{ color: B.cream }}>keine Verbindung zu Google Fonts</strong> statt.</p>
          <p style={h3}>Hosting</p>
          <p style={{ margin: 0 }}>Diese Website wird bei <strong style={{ color: B.cream }}>Vercel Inc.</strong>, 440 N Barranca Ave #4133, Covina, CA 91723, USA, gehostet. Beim Aufruf der Seite verarbeitet Vercel technisch notwendige Server-Logdaten (siehe unten). Die Datenübermittlung in die USA ist durch geeignete Garantien (EU-Standardvertragsklauseln) abgesichert. Mit Vercel besteht ein Vertrag zur Auftragsverarbeitung (Art. 28 DSGVO).</p>
          <p style={h3}>Server-Logfiles</p>
          <p style={{ margin: 0 }}>Beim Besuch der Website werden automatisch folgende Daten in Server-Logfiles gespeichert: IP-Adresse (gekürzt/anonymisiert, soweit möglich), Datum und Uhrzeit des Zugriffs, abgerufene Datei, Browsertyp und Betriebssystem. Rechtsgrundlage ist unser berechtigtes Interesse am sicheren und stabilen Betrieb der Website (Art. 6 Abs. 1 lit. f DSGVO). Die Daten werden nach kurzer Zeit gelöscht.</p>
          <p style={h3}>Google Maps</p>
          <p style={{ margin: 0 }}>Auf der Seite ist eine Karte von <strong style={{ color: B.cream }}>Google Maps</strong> (Anbieter: Google Ireland Ltd., Gordon House, Barrow Street, Dublin 4, Irland) eingebunden. Die Karte wird erst geladen, wenn du aktiv auf den Ladebutton klickst (Click-to-Load). Erst dann wird eine Verbindung zu Google-Servern aufgebaut und deine IP-Adresse an Google übertragen, ggf. in die USA. Rechtsgrundlage: berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO) an der nutzerfreundlichen Darstellung unserer Lage. Datenschutzinformationen von Google:{' '}<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: B.amber, textDecoration: 'none' }}>policies.google.com/privacy</a></p>
          <p style={h3}>Deine Rechte</p>
          <p style={{ margin: 0 }}>Du hast jederzeit das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie Widerspruch (Art. 21 DSGVO). Wende dich dazu an die oben genannten Kontaktdaten.</p>
          <p style={h3}>Beschwerderecht</p>
          <p style={{ margin: 0 }}>Du hast das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Zuständig ist: <strong style={{ color: B.cream }}>Der Hessische Beauftragte für Datenschutz und Informationsfreiheit</strong>, Postfach 3163, 65021 Wiesbaden.</p>
          <p style={h3}>SSL/TLS-Verschlüsselung</p>
          <p style={{ margin: 0 }}>Diese Seite nutzt aus Sicherheitsgründen eine TLS-Verschlüsselung (https).</p>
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
          {Array.from({ length: 6 }).map((_, i) => <span key={i} style={{ paddingRight: 40 }}>{content}</span>)}
        </div>
      </div>
    );
  }

  function Nav({ lang, isRTL, onLangChange }) {
    const T = window.TRANSLATIONS[lang];
    const navItems = [
      { label: T.nav.menu,    id: 'karte' },
      { label: T.nav.about,   id: 'laden' },
      { label: T.nav.hours,   id: 'stunden' },
      { label: T.nav.contact, id: 'kontakt' },
    ];
    return (
      <nav className="site-nav" style={{ position: 'relative', padding: '20px 56px', display: 'flex', alignItems: 'center', borderBottom: `1px solid rgba(245,230,211,0.12)` }}>
        <a href="#top" className="nav-link" style={{ ...disp(isRTL), fontSize: 22, letterSpacing: isRTL ? 0 : '-0.03em', color: B.cream, textDecoration: 'none' }}>
          NO<span style={{ color: B.amber }}>1.</span>
        </a>
        <div className="nav-links" style={{ marginLeft: isRTL ? 0 : 48, marginRight: isRTL ? 48 : 0, display: 'flex', gap: 28, fontSize: 13, ...grotsk(isRTL), fontWeight: 500 }}>
          {navItems.map(t => <a key={t.id} href={`#${t.id}`} className="nav-link" style={{ color: B.cream, textDecoration: 'none', opacity: 0.8 }}>{t.label}</a>)}
        </div>
        <div style={{ marginLeft: isRTL ? 0 : 'auto', marginRight: isRTL ? 'auto' : 0, display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 2, marginRight: isRTL ? 0 : 14, marginLeft: isRTL ? 14 : 0 }}>
            {[['de', 'DE'], ['en', 'EN'], ['ar', 'عر']].map(([l, label]) => (
              <button key={l} onClick={() => onLangChange(l)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: l === 'ar' ? 'system-ui, sans-serif' : "'JetBrains Mono', ui-monospace, monospace", fontSize: 11, letterSpacing: l === 'ar' ? 0 : '0.06em', color: lang === l ? B.amber : 'rgba(245,230,211,0.4)', padding: '4px 8px', transition: 'color 0.2s ease' }}>{label}</button>
            ))}
          </div>
          <span style={bStyles.tag}>
            <span className="pulse-dot" style={{ width: 6, height: 6, background: B.amber, borderRadius: '50%', color: B.amber }}/>
            {T.badge}
          </span>
        </div>
      </nav>
    );
  }

  function Hero({ lang, isRTL }) {
    const T = window.TRANSLATIONS[lang];
    return (
      <section id="laden" style={{ position: 'relative', padding: '48px 56px 72px' }}>
        <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 56, alignItems: 'center' }}>
          <div className="hero-stage">
            <div style={{ ...bStyles.mono, fontSize: 12, color: B.amber, marginBottom: 32, display: 'flex', gap: 18 }}>
              <span>WIESBADEN-MITTE</span><span>·</span><span>MORITZSTR. 60</span><span>·</span><span>4,8 ★</span>
            </div>
            <h1 className="hero-h1" style={{ ...disp(isRTL), fontSize: 188, margin: 0, color: B.cream }}>
              NUMBER<br/><span style={{ color: B.amber }}>ONE.</span>
            </h1>
            <p style={{ marginTop: 32, maxWidth: 480, fontSize: 17, lineHeight: 1.55, color: 'rgba(245,230,211,0.75)', fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>{T.hero.desc}</p>
            <div style={{ marginTop: 36, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <a href="tel:+491784932645" className="btn-amber" style={{ background: B.amber, color: B.night, padding: '18px 28px', ...grotsk(isRTL), fontSize: 15, fontWeight: 700, textDecoration: 'none', letterSpacing: '0.02em', display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                {T.hero.cta} <Icon name="arrow" size={18}/>
              </a>
              <a href="#karte" className="nav-link" style={{ color: B.cream, padding: '18px 0', ...grotsk(isRTL), fontSize: 14, fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: 4 }}>{T.hero.scroll}</a>
            </div>
          </div>
          <div style={{ position: 'relative' }} className="hero-photo">
            <Photo src={P.heroB} alt="Shawarma frisch vom Spieß" style={{ width: '100%', aspectRatio: '4/5', filter: 'contrast(1.05) saturate(0.95)' }} />
            <div className="hero-badge" style={{ position: 'absolute', bottom: -28, left: isRTL ? 'auto' : -28, right: isRTL ? -28 : 'auto', background: B.amber, color: B.night, padding: '20px 24px', minWidth: 240 }}>
              <div style={{ ...bStyles.mono, fontSize: 10, letterSpacing: isRTL ? 0 : '0.12em', fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>{T.hero.badgeLabel}</div>
              <div style={{ ...disp(isRTL), fontSize: 32, marginTop: 6 }}>SHAWARMA</div>
              <div style={{ ...bStyles.mono, fontSize: 11, marginTop: 8, display: 'flex', justifyContent: 'space-between', fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>
                <span>{isRTL ? 'دجاج · ثوم' : 'Hähnchen · Knoblauch'}</span><span>4,50 €</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  function MetricsStrip({ lang }) {
    const T = window.TRANSLATIONS[lang];
    const labels = T.metrics.labels;
    const items = [
      { static: '4,8★', v: labels[0] },
      { n: 81, prefix: '', suffix: '', v: labels[1] },
      { n: 10, prefix: '', suffix: ' Min', v: labels[2] },
      { static: '12–23', v: labels[3] },
      { static: '12–00', v: labels[4] },
    ];
    return (
      <section className="reveal metrics-grid" style={{ padding: '32px 56px', borderTop: `1px solid rgba(245,230,211,0.12)`, borderBottom: `1px solid rgba(245,230,211,0.12)`, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)' }}>
        {items.map((it, i) => (
          <div key={i} style={{ padding: '0 24px', borderLeft: i === 0 ? 'none' : `1px solid rgba(245,230,211,0.12)` }}>
            {it.static
              ? <div style={{ ...bStyles.display, fontSize: 44, color: B.amber }}>{it.static}</div>
              : <div style={{ ...bStyles.display, fontSize: 44, color: B.amber }} data-count-to={it.n} data-count-prefix={it.prefix} data-count-suffix={it.suffix}>{it.prefix}0{it.suffix}</div>
            }
            <div style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.6)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 4 }}>{it.v}</div>
          </div>
        ))}
      </section>
    );
  }

  function SignaturePoster({ lang, isRTL, bsk }) {
    const T = window.TRANSLATIONS[lang];
    return (
      <section id="karte" className="reveal" style={{ padding: '96px 56px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 48, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div style={{ ...bStyles.mono, fontSize: 12, color: B.amber, letterSpacing: isRTL ? 0 : '0.12em', fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>{T.signature.eyebrow}</div>
            <h2 className="section-heading" style={{ ...disp(isRTL), fontSize: 104, margin: '8px 0 0' }}>
              {lang === 'de' ? <>{T.signature.line1}<span style={{ color: B.amber }}>-</span>{T.signature.line2}</> : `${T.signature.line1} ${T.signature.line2}`}
            </h2>
          </div>
          <div style={{ maxWidth: 340, fontSize: 14, color: 'rgba(245,230,211,0.7)', fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>{T.signature.sub}</div>
        </div>
        <div className="cards-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
          {M.smash.items.map((it, i) => (
            <article key={it.name} className="burger-card reveal" style={{ background: 'rgba(245,230,211,0.04)', border: `1px solid rgba(245,230,211,0.12)`, padding: 0, display: 'flex', flexDirection: 'column' }}>
              <div style={{ overflow: 'hidden' }}>
                <Photo src={P[it.photo]} alt={it.name} className="card-photo" style={{ width: '100%', aspectRatio: '1/1', filter: 'contrast(1.08) saturate(0.9)' }}>
                  <div style={{ position: 'absolute', top: 16, left: 16, ...bStyles.mono, fontSize: 10, letterSpacing: '0.1em', color: B.amber }}>№ 00{i + 1}</div>
                  <div style={{ position: 'absolute', top: 16, right: 16, ...bStyles.tag, borderColor: it.tag === 'Veggie' ? B.cream : B.amber, color: it.tag === 'Veggie' ? B.cream : B.amber, background: 'rgba(14,11,8,0.5)' }}>
                    <Icon name={it.tag === 'Veggie' ? 'leaf' : it.tag === 'Hot' ? 'flame' : 'star'} size={12}/>{it.tag}
                  </div>
                </Photo>
              </div>
              <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                <h3 style={{ ...disp(isRTL), fontSize: 40, margin: 0 }}>{(it.names?.[lang] ?? it.name).toUpperCase()}</h3>
                <p style={{ margin: 0, fontSize: 14, color: 'rgba(245,230,211,0.7)', lineHeight: 1.5, fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>{it[lang] ?? it.de}</p>
                <div style={{ marginTop: 'auto', paddingTop: 14, borderTop: `1px dashed rgba(245,230,211,0.2)` }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                    <span style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.5)', letterSpacing: '0.1em' }}>{T.signature.price}</span>
                    <span style={{ ...bStyles.display, fontSize: 32, color: B.amber }}>{it.price}€</span>
                  </div>
                  <Stepper id={it.id} name={it.names?.de ?? it.name} priceCents={it.priceCents} bsk={bsk} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  function SideMenu({ lang, isRTL, bsk }) {
    const T = window.TRANSLATIONS[lang];
    const groups = [M.classics, M.beilagen, M.andere];
    return (
      <section className="reveal r-pad" style={{ padding: '72px 56px', background: 'rgba(245,230,211,0.03)', borderTop: `1px solid rgba(245,230,211,0.12)`, borderBottom: `1px solid rgba(245,230,211,0.12)` }}>
        <div className="menu-groups" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40 }}>
          {groups.map((g, gi) => (
            <div key={gi} className="reveal menu-group-item" style={{ transitionDelay: `${gi * 0.1}s` }}>
              <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: isRTL ? 0 : '0.12em', marginBottom: 8, fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>—— {g.t[lang].title.toUpperCase()}</div>
              <h3 style={{ ...disp(isRTL), fontSize: 28, margin: 0, marginBottom: 14 }}>{g.t[lang].subtitle}</h3>
              <div style={{ marginTop: 16 }}>
                {g.items.map(it => (
                  <div key={it.name} style={{ padding: '14px 0', borderTop: `1px solid rgba(245,230,211,0.12)` }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 12 }}>
                      <div>
                        <div style={{ ...grotsk(isRTL), fontSize: 16, fontWeight: 600 }}>{it.names?.[lang] ?? it.name}</div>
                        <div style={{ fontSize: 12, color: 'rgba(245,230,211,0.55)', marginTop: 3, fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>{it[lang] ?? it.de}</div>
                      </div>
                      <div style={{ ...bStyles.mono, fontSize: 14, color: B.amber, alignSelf: 'start' }}>{it.price}</div>
                    </div>
                    <Stepper id={it.id} name={it.names?.de ?? it.name} priceCents={it.priceCents} bsk={bsk} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 56 }}>
          <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: isRTL ? 0 : '0.12em', marginBottom: 8, fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>—— {M.drinks.t[lang].title.toUpperCase()}</div>
          <h3 style={{ ...disp(isRTL), fontSize: 28, margin: '0 0 20px' }}>{T.menu.drinksLine(M.drinks.items.length)}</h3>
          <div className="drinks-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px 24px' }}>
            {M.drinks.items.map(it => (
              <div key={it.name} style={{ padding: '10px 0', borderBottom: `1px dotted rgba(245,230,211,0.2)`, fontSize: 13 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span>{it.name}</span>
                  <span style={{ ...bStyles.mono, color: B.amber }}>{it.price}</span>
                </div>
                <Stepper id={it.id} name={it.name} priceCents={it.priceCents} bsk={bsk} />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  function LocationHours({ lang, isRTL }) {
    const T = window.TRANSLATIONS[lang];
    const [mapLoaded, setMapLoaded] = useState(false);
    const mapsQuery = encodeURIComponent('Number One Restaurant, Moritzstraße 60, 65185 Wiesbaden');
    const mapsEmbed = `https://maps.google.com/maps?q=${mapsQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
    const mapsLink  = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
    return (
      <section id="stunden" className="reveal location-grid" style={{ padding: '96px 56px', display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 48, alignItems: 'stretch' }}>
        <div className="reveal reveal-left" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ ...bStyles.mono, fontSize: 12, color: B.amber, letterSpacing: isRTL ? 0 : '0.12em', fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>{T.location.eyebrow}</div>
          <h2 style={{ ...disp(isRTL), fontSize: 64, margin: '8px 0 40px' }}>NUMBER<span style={{ color: B.amber }}> ONE.</span></h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0, borderTop: `1px solid rgba(245,230,211,0.15)` }}>
            <div style={{ padding: '20px 0', borderBottom: `1px solid rgba(245,230,211,0.12)`, display: 'grid', gridTemplateColumns: '120px 1fr', alignItems: 'baseline', gap: 16 }}>
              <div style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.5)', letterSpacing: isRTL ? 0 : '0.12em', fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>{T.location.address}</div>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" style={{ ...grotsk(isRTL), fontSize: 22, fontWeight: 500, lineHeight: 1.3, color: B.cream, textDecoration: 'none' }}>{L.street}<br/>{L.city}</a>
            </div>
            <div style={{ padding: '20px 0', borderBottom: `1px solid rgba(245,230,211,0.12)`, display: 'grid', gridTemplateColumns: '120px 1fr', alignItems: 'baseline', gap: 16 }}>
              <div style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.5)', letterSpacing: isRTL ? 0 : '0.12em', fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>{T.location.phone}</div>
              <a href={`tel:${L.phone.replace(/\s/g, '')}`} style={{ ...grotsk(isRTL), fontSize: 22, fontWeight: 500, color: B.cream, textDecoration: 'none' }}>{L.phone}</a>
            </div>
            <div style={{ padding: '24px 0 4px' }}>
              <div style={{ ...bStyles.mono, fontSize: 11, color: 'rgba(245,230,211,0.5)', letterSpacing: isRTL ? 0 : '0.12em', marginBottom: 14, fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>{T.location.hours}</div>
              {L.hours.map((h, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderTop: i === 0 ? 'none' : `1px solid rgba(245,230,211,0.08)`, ...grotsk(isRTL), fontSize: 15, fontWeight: 500 }}>
                  <span>{T.location.days[i]}</span>
                  <span style={{ ...bStyles.mono, color: B.amber }}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="location-map reveal reveal-right" style={{ position: 'relative', minHeight: 580, overflow: 'hidden', border: `1px solid rgba(245,230,211,0.12)` }}>
          {mapLoaded ? (
            <>
              <iframe title="Number One Restaurant — Moritzstraße 60, Wiesbaden" src={mapsEmbed} width="100%" height="100%" style={{ position: 'absolute', inset: 0, border: 0, filter: 'grayscale(0.15) contrast(1.05)' }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="btn-amber" style={{ position: 'absolute', top: 14, left: 14, background: B.amber, color: B.night, padding: '10px 14px', ...grotsk(isRTL), fontSize: 13, fontWeight: 700, textDecoration: 'none', letterSpacing: '0.02em', boxShadow: '0 4px 12px rgba(0,0,0,0.25)' }}>{T.location.mapBtn}</a>
            </>
          ) : (
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(245,230,211,0.03)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, cursor: 'pointer' }} onClick={() => setMapLoaded(true)} role="button" aria-label={T.location.mapLoad}>
              <div style={{ ...bStyles.display, fontSize: 18, color: 'rgba(245,230,211,0.25)', letterSpacing: '-0.02em', textAlign: 'center' }}>MORITZSTR. 60<br/>65185 WIESBADEN</div>
              <button style={{ background: B.amber, color: B.night, border: 'none', cursor: 'pointer', padding: '14px 28px', ...grotsk(isRTL), fontSize: 14, fontWeight: 700, letterSpacing: '0.02em' }} onClick={() => setMapLoaded(true)}>{T.location.mapLoad}</button>
              <p style={{ margin: 0, ...bStyles.mono, fontSize: 10, color: 'rgba(245,230,211,0.3)', letterSpacing: '0.06em', textAlign: 'center', maxWidth: 260, lineHeight: 1.6, fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>
                {T.location.mapNote1}{T.location.mapNote2 ? <><br/>{T.location.mapNote2}</> : null}
              </p>
            </div>
          )}
        </div>
      </section>
    );
  }

  function Footer({ lang, isRTL, onImpressum, onDatenschutz }) {
    const T = window.TRANSLATIONS[lang];
    const linkStyle = { background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(245,230,211,0.55)', fontSize: 12, padding: 0, display: 'block', lineHeight: 1.8, ...grotsk(isRTL), textAlign: isRTL ? 'right' : 'left' };
    return (
      <footer id="kontakt" className="reveal" style={{ padding: '48px 56px 32px', borderTop: `1px solid rgba(245,230,211,0.12)` }}>
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 32 }}>
          <div className="reveal">
            <div style={{ ...disp(isRTL), fontSize: 56 }}>NUMBER<span style={{ color: B.amber }}> 1.</span></div>
            <div style={{ fontSize: 13, color: 'rgba(245,230,211,0.5)', marginTop: 12, maxWidth: 280, fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>{T.footer.tagline}</div>
          </div>
          <div className="reveal" style={{ transitionDelay: '0.1s' }}>
            <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: isRTL ? 0 : '0.1em', marginBottom: 10, fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>{T.footer.visit}</div>
            <div style={{ fontSize: 13, lineHeight: 1.8 }}>{L.street}<br/>{L.city}</div>
          </div>
          <div className="reveal" style={{ transitionDelay: '0.2s' }}>
            <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: isRTL ? 0 : '0.1em', marginBottom: 10, fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>{T.footer.follow}</div>
            <div style={{ fontSize: 13, lineHeight: 1.8 }}>Google · +49 178 4932645</div>
          </div>
          <div className="reveal" style={{ transitionDelay: '0.3s' }}>
            <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: isRTL ? 0 : '0.1em', marginBottom: 10, fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>{T.footer.legal}</div>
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

  // Checkout modal — mounts fresh on each open (remount pattern resets all form state).
  function CheckoutModal({ onClose, bsk, mode, plz: basketPlz, resolvedFee, grandTotal, lang, D }) {
    const T = window.TRANSLATIONS[lang];
    const isRTL = lang === 'ar';

    const [form, setForm] = useState({
      name: '', telefon: '', anmerkung: '',
      zeit: 'sofort', zeitUhrzeit: '',
      strasse: '', hausnummer: '',
      plz: basketPlz || '', ort: 'Wiesbaden',
      adresszusatz: '', zahlung: D.payment[0] || '',
    });
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState(null); // null | 'success' | 'error'
    const [submitting, setSubmitting] = useState(false);
    const submitGuard = useRef(false);

    function set(key) {
      return e => {
        const v = e.target.value;
        setForm(f => ({ ...f, [key]: v }));
        setErrors(prev => ({ ...prev, [key]: null }));
      };
    }

    function inputCss(key) {
      return {
        width: '100%', boxSizing: 'border-box',
        background: 'rgba(245,230,211,0.06)',
        border: `1px solid ${errors[key] ? 'rgba(239,68,68,0.6)' : 'rgba(245,230,211,0.2)'}`,
        color: B.cream, padding: '10px 12px',
        ...bStyles.grotesk, fontSize: 14, outline: 'none',
      };
    }

    function validate() {
      const e = {};
      if (!form.name.trim()) e.name = T.checkout.errRequired;
      if (mode === 'delivery' && !form.telefon.trim()) e.telefon = T.checkout.errPhone;
      if (mode === 'delivery') {
        if (!form.strasse.trim()) e.strasse = T.checkout.errRequired;
        if (!form.hausnummer.trim()) e.hausnummer = T.checkout.errRequired;
        if (!form.ort.trim()) e.ort = T.checkout.errRequired;
        if (!form.plz.trim()) {
          e.plz = T.checkout.errRequired;
        } else {
          const di = computeDelivery(bsk.totalCents, form.plz, D.zones);
          if (di.error === 'no-zone') e.plz = T.checkout.errZone;
          else if (di.error === 'below-min') e.plz = T.basket.errBelowMin(fmt(di.zone.min), fmt(di.zone.min - bsk.totalCents));
        }
      }
      return e;
    }

    function buildOrder() {
      const di = mode === 'delivery'
        ? computeDelivery(bsk.totalCents, form.plz, D.zones)
        : { error: null, fee: 0 };
      const feeCents = di.error === null ? (di.fee || 0) : 0;
      return {
        mode,
        lines: bsk.lines,
        subtotalCents: bsk.totalCents,
        feeCents,
        grandTotalCents: bsk.totalCents + feeCents,
        name: form.name.trim(),
        telefon: form.telefon.trim(),
        anmerkung: form.anmerkung.trim(),
        zeit: form.zeit === 'sofort' ? 'So schnell wie möglich' : (form.zeitUhrzeit || 'So schnell wie möglich'),
        ...(mode === 'delivery' ? {
          strasse: form.strasse.trim(),
          hausnummer: form.hausnummer.trim(),
          plz: form.plz.trim(),
          ort: form.ort.trim(),
          adresszusatz: form.adresszusatz.trim(),
          zahlung: form.zahlung,
        } : {}),
      };
    }

    async function handleSubmit(e) {
      e.preventDefault();
      if (submitGuard.current) return;
      const errs = validate();
      if (Object.keys(errs).length > 0) { setErrors(errs); return; }
      submitGuard.current = true;
      setSubmitting(true);
      try {
        await sendOrder(buildOrder());
        bsk.clear();
        setStatus('success');
      } catch {
        setStatus('error');
      } finally {
        submitGuard.current = false;
        setSubmitting(false);
      }
    }

    const overlay = {
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.88)',
      zIndex: 1000, overflowY: 'auto',
      display: 'flex', alignItems: 'flex-start',
      justifyContent: 'center', padding: '20px 20px calc(20px + env(safe-area-inset-bottom, 0px))',
    };
    const panel = {
      background: B.night, border: '1px solid rgba(245,230,211,0.18)',
      maxWidth: 520, width: '100%', marginTop: 20,
      padding: '36px 36px 32px', position: 'relative',
    };
    const labelSt = {
      display: 'block', ...bStyles.mono, fontSize: 10,
      color: 'rgba(245,230,211,0.5)', letterSpacing: isRTL ? 0 : '0.1em',
      textTransform: 'uppercase', marginBottom: 6,
    };
    const closeBtnSt = {
      position: 'absolute', top: 16, right: isRTL ? 'auto' : 18, left: isRTL ? 18 : 'auto',
      background: 'none', border: 'none',
      color: 'rgba(245,230,211,0.55)', cursor: 'pointer', fontSize: 22, lineHeight: 1, padding: 0,
    };
    const radioRowSt = { display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', ...bStyles.grotesk, fontSize: 14, marginBottom: 8 };
    const errTxt = { margin: '4px 0 0', fontSize: 11, color: '#F87171', ...bStyles.grotesk };

    if (status === 'success') {
      return (
        <div style={overlay} onClick={onClose}>
          <div className="modal-panel" style={panel} onClick={e => e.stopPropagation()}>
            <button onClick={onClose} style={closeBtnSt} aria-label="Schließen">✕</button>
            <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.12em', marginBottom: 8 }}>
              {T.checkout.title}
            </div>
            <div style={{ textAlign: 'center', padding: '48px 0 32px' }}>
              <div style={{ fontSize: 52, color: B.amber, marginBottom: 20 }}>✓</div>
              <p style={{ ...bStyles.grotesk, fontSize: 16, lineHeight: 1.7, color: B.cream, margin: 0, fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>
                {T.checkout.successMsg}
              </p>
            </div>
            <button onClick={onClose} style={{ width: '100%', background: B.amber, border: 'none', color: B.night, padding: '15px 20px', ...bStyles.grotesk, fontSize: 15, fontWeight: 700, cursor: 'pointer', letterSpacing: '0.02em' }}>
              OK
            </button>
          </div>
        </div>
      );
    }

    return (
      <div style={overlay} onClick={onClose}>
        <div className="modal-panel" style={panel} onClick={e => e.stopPropagation()}>
          <button onClick={onClose} style={closeBtnSt} aria-label="Schließen">✕</button>
          <div style={{ ...bStyles.mono, fontSize: 11, color: B.amber, letterSpacing: '0.12em', marginBottom: 8 }}>
            {T.checkout.title}
          </div>
          <h2 style={{ ...bStyles.display, fontSize: 40, margin: '0 0 24px', fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>
            {(mode === 'pickup' ? T.basket.pickup : T.basket.delivery).toUpperCase()}.
          </h2>

          {/* Order summary */}
          <div style={{ marginBottom: 24, paddingBottom: 16, borderBottom: '1px solid rgba(245,230,211,0.12)' }}>
            {bsk.lines.map(l => (
              <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ ...bStyles.grotesk, fontSize: 13 }}>{l.qty}× {l.name}</span>
                <span style={{ ...bStyles.mono, fontSize: 13, color: 'rgba(245,230,211,0.7)' }}>{fmt(l.qty * l.priceCents)}</span>
              </div>
            ))}
            {mode === 'delivery' && (
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 8, marginTop: 4, borderTop: '1px solid rgba(245,230,211,0.08)' }}>
                <span style={{ ...bStyles.grotesk, fontSize: 12, color: 'rgba(245,230,211,0.5)' }}>{T.basket.deliveryFee}</span>
                <span style={{ ...bStyles.mono, fontSize: 12, color: 'rgba(245,230,211,0.5)' }}>{fmt(resolvedFee)}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 10, marginTop: 4, borderTop: '1px solid rgba(245,230,211,0.15)' }}>
              <span style={{ ...bStyles.grotesk, fontSize: 15, fontWeight: 700 }}>{T.basket.total}</span>
              <span style={{ ...bStyles.mono, fontSize: 15, color: B.amber }}>{fmt(grandTotal)}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {/* Name */}
            <div style={{ marginBottom: 16 }}>
              <label htmlFor="co-name" style={labelSt}>{T.checkout.name} *</label>
              <input id="co-name" type="text" placeholder={T.checkout.namePlaceholder} value={form.name} onChange={set('name')} style={inputCss('name')} autoComplete="name" />
              {errors.name && <p style={errTxt}>{errors.name}</p>}
            </div>

            {/* Telefon */}
            <div style={{ marginBottom: 16 }}>
              <label htmlFor="co-telefon" style={labelSt}>{T.checkout.telefon}{mode === 'delivery' ? ' *' : ''}</label>
              <input id="co-telefon" type="tel" placeholder={T.checkout.telefonPlaceholder} value={form.telefon} onChange={set('telefon')} style={inputCss('telefon')} autoComplete="tel" />
              {errors.telefon && <p style={errTxt}>{errors.telefon}</p>}
            </div>

            {/* Delivery-only address block */}
            {mode === 'delivery' && (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px', gap: 10, marginBottom: 16 }}>
                  <div>
                    <label htmlFor="co-strasse" style={labelSt}>{T.checkout.strasse} *</label>
                    <input id="co-strasse" type="text" placeholder={T.checkout.strassePlaceholder} value={form.strasse} onChange={set('strasse')} style={inputCss('strasse')} autoComplete="address-line1" />
                    {errors.strasse && <p style={errTxt}>{errors.strasse}</p>}
                  </div>
                  <div>
                    <label htmlFor="co-hausnummer" style={labelSt}>{T.checkout.hausnummer} *</label>
                    <input id="co-hausnummer" type="text" placeholder={T.checkout.hausnummerPlaceholder} value={form.hausnummer} onChange={set('hausnummer')} style={inputCss('hausnummer')} />
                    {errors.hausnummer && <p style={errTxt}>{errors.hausnummer}</p>}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 10, marginBottom: 16 }}>
                  <div>
                    <label htmlFor="co-plz" style={labelSt}>{T.checkout.plz} *</label>
                    <input
                      id="co-plz"
                      type="text" inputMode="numeric" maxLength={5}
                      placeholder={T.checkout.plzPlaceholder}
                      value={form.plz}
                      onChange={e => {
                        const v = e.target.value.replace(/\D/g, '');
                        setForm(f => ({ ...f, plz: v }));
                        setErrors(prev => ({ ...prev, plz: null }));
                      }}
                      style={{ ...inputCss('plz'), fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.1em' }}
                    />
                    {errors.plz && <p style={errTxt}>{errors.plz}</p>}
                  </div>
                  <div>
                    <label htmlFor="co-ort" style={labelSt}>{T.checkout.ort} *</label>
                    <input id="co-ort" type="text" placeholder="Wiesbaden" value={form.ort} onChange={set('ort')} style={inputCss('ort')} autoComplete="address-level2" />
                    {errors.ort && <p style={errTxt}>{errors.ort}</p>}
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label htmlFor="co-adresszusatz" style={labelSt}>{T.checkout.adresszusatz}</label>
                  <input id="co-adresszusatz" type="text" placeholder={T.checkout.adresszusatzPlaceholder} value={form.adresszusatz} onChange={set('adresszusatz')} style={inputCss('adresszusatz')} />
                </div>

                <div style={{ marginBottom: 20 }}>
                  <div style={labelSt}>{T.checkout.zahlung}</div>
                  {D.payment.map(p => (
                    <label key={p} style={radioRowSt}>
                      <input type="radio" name="zahlung" value={p} checked={form.zahlung === p} onChange={() => setForm(f => ({ ...f, zahlung: p }))} style={{ accentColor: B.amber, width: 16, height: 16, flexShrink: 0 }} />
                      <span style={{ fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>{p}</span>
                    </label>
                  ))}
                </div>
              </>
            )}

            {/* Zeit */}
            <div style={{ marginBottom: 16 }}>
              <div style={labelSt}>{T.checkout.zeit}</div>
              {['sofort', 'spaeter'].map(z => (
                <label key={z} style={radioRowSt}>
                  <input type="radio" name="zeit" value={z} checked={form.zeit === z} onChange={() => setForm(f => ({ ...f, zeit: z }))} style={{ accentColor: B.amber, width: 16, height: 16, flexShrink: 0 }} />
                  <span style={{ fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>
                    {z === 'sofort' ? T.checkout.zeitSofort : T.checkout.zeitSpaeter}
                  </span>
                </label>
              ))}
              {form.zeit === 'spaeter' && (
                <input type="time" value={form.zeitUhrzeit} onChange={e => setForm(f => ({ ...f, zeitUhrzeit: e.target.value }))} style={{ ...inputCss('zeitUhrzeit'), width: 'auto', marginTop: 6, fontFamily: "'JetBrains Mono', monospace" }} />
              )}
            </div>

            {/* Anmerkung */}
            <div style={{ marginBottom: 24 }}>
              <label htmlFor="co-anmerkung" style={labelSt}>{T.checkout.anmerkung}</label>
              <textarea id="co-anmerkung" placeholder={T.checkout.anmerkungPlaceholder} value={form.anmerkung} onChange={set('anmerkung')} rows={3} style={{ ...inputCss('anmerkung'), resize: 'vertical', lineHeight: 1.5, fontFamily: isRTL ? 'system-ui, sans-serif' : bStyles.grotesk.fontFamily }} />
            </div>

            <button
              type="submit"
              disabled={submitting}
              style={{
                width: '100%', background: submitting ? 'rgba(245,230,211,0.12)' : B.amber,
                border: 'none', color: submitting ? 'rgba(245,230,211,0.3)' : B.night,
                padding: '15px 20px', ...bStyles.grotesk, fontSize: 15, fontWeight: 700,
                letterSpacing: '0.02em', cursor: submitting ? 'not-allowed' : 'pointer', minHeight: 52,
              }}
            >
              {submitting ? '…' : T.checkout.submitBtn}
            </button>

            {status === 'error' && (
              <p style={{ margin: '12px 0 0', fontSize: 13, color: '#F87171', ...bStyles.grotesk, textAlign: 'center', fontFamily: isRTL ? 'system-ui, sans-serif' : undefined }}>
                {T.checkout.errorMsg}
              </p>
            )}
          </form>
        </div>
      </div>
    );
  }

  window.DirectionB = function DirectionB() {
    const [modal, setModal] = useState(null);
    const [lang, setLang] = useState('de');
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [checkoutOpen, setCheckoutOpen] = useState(false);
    const [mode, setMode] = useState('pickup');   // 'pickup' | 'delivery'
    const [plz, setPlz] = useState('');
    const isRTL = lang === 'ar';
    const bsk = useBasket();
    const D = window.DELIVERY;

    // Delivery zone + fee calculation (only active in delivery mode).
    const deliveryInfo = mode === 'delivery'
      ? computeDelivery(bsk.totalCents, plz, D.zones)
      : { zone: null, fee: 0, error: null, freeDelivery: false };

    // Grand total shown in UI: subtotal + delivery fee (0 if pickup or fee not yet resolved).
    const resolvedFee = mode === 'delivery' && deliveryInfo.error === null && plz.trim()
      ? deliveryInfo.fee
      : 0;
    const grandTotal = bsk.totalCents + resolvedFee;

    // Checkout is available when basket non-empty AND delivery requirements met.
    const canOrder = bsk.itemCount > 0 && (
      mode === 'pickup' ||
      (mode === 'delivery' && plz.trim().length === 5 && deliveryInfo.error === null)
    );

    function handleCheckout() {
      setDrawerOpen(false);
      setCheckoutOpen(true);
    }

    const tickerTop = lang === 'ar'
      ? ['نمبر وان ★', 'طازج من السيخ', 'وسط فيسبادن', '٤٫٨ ★ على جوجل', 'شاورما وفلافل', 'حتى منتصف الليل ج/س']
      : lang === 'en'
      ? ['number one ★', 'fresh off the spit', 'central wiesbaden', '4.8 ★ on google', 'shawarma & falafel', 'open late fri/sat']
      : ['number one ★', 'frisch vom spieß', 'mitten in wiesbaden', '4,8 ★ auf google', 'shawarma & falafel', 'bis mitternacht fr/sa'];

    const basketProps = { bsk, mode, setMode, plz, setPlz, deliveryInfo, grandTotal, canOrder, lang, D };

    const pageContent = (
      <>
        <Nav lang={lang} isRTL={isRTL} onLangChange={setLang} />
        <Hero lang={lang} isRTL={isRTL} />
        <Ticker items={tickerTop} />
        <MetricsStrip lang={lang} />
        <SignaturePoster lang={lang} isRTL={isRTL} bsk={bsk} />
        <SideMenu lang={lang} isRTL={isRTL} bsk={bsk} />
        <LocationHours lang={lang} isRTL={isRTL} />
        <Ticker items={['moritzstr. 60', 'wiesbaden-mitte', '12:00 — 23:00', 'google ★ 4,8', '+49 178 4932645']} bg={B.cream} fg={B.night} />
        <Footer lang={lang} isRTL={isRTL} onImpressum={() => setModal('impressum')} onDatenschutz={() => setModal('datenschutz')} />
      </>
    );

    return (
      <div id="top" dir={isRTL ? 'rtl' : 'ltr'} className="page-with-basket" style={{ ...bStyles.page, fontFamily: isRTL ? 'system-ui, sans-serif' : bStyles.page.fontFamily }}>
        {modal === 'impressum'   && <ImpressumModal   onClose={() => setModal(null)} />}
        {modal === 'datenschutz' && <DatenschutzModal onClose={() => setModal(null)} />}
        {checkoutOpen && (
          <CheckoutModal
            onClose={() => setCheckoutOpen(false)}
            bsk={bsk}
            mode={mode}
            plz={plz}
            resolvedFee={resolvedFee}
            grandTotal={grandTotal}
            lang={lang}
            D={D}
          />
        )}
        <BasketDrawer {...basketProps} open={drawerOpen} onClose={() => setDrawerOpen(false)} onCheckout={handleCheckout} />

        <div style={{ display: 'flex', alignItems: 'flex-start' }}>
          <div style={{ flex: 1, minWidth: 0 }}>{pageContent}</div>
          <BasketPanel {...basketProps} onCheckout={handleCheckout} />
        </div>

        <BasketBar bsk={bsk} grandTotal={grandTotal} lang={lang} onOpen={() => setDrawerOpen(true)} />
      </div>
    );
  };
})();
