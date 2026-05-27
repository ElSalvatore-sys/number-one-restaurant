// Shared tokens, data, and components for Direction B.
// Menu data sourced from Number One Restaurant (Google menu photos, May 2026).

window.BRAND = {
  night: '#0E0B08',
  amber: '#E0B43C',      // metallic gold to match the Number 1 logo
  amberDeep: '#B58428',
  cream: '#F5E6D3',
  wheat: '#C4B5A3',
  ink: '#1a1512',
  paper: '#FAF6EF',
  line: 'rgba(14,11,8,0.12)',
  lineSoft: 'rgba(14,11,8,0.06)',
  muted: 'rgba(14,11,8,0.55)',
};

window.PHOTOS = {
  heroA: window.__resources['heroA'],
  heroB: window.__resources['heroB'],
  heroC: window.__resources['heroC'],
  heroD: window.__resources['heroD'],
  grill: window.__resources['grill'],
  street: window.__resources['street'],
  hands: window.__resources['hands'],
  table: window.__resources['table'],
  smashClassic: window.__resources['smashClassic'],
  smashBacon: window.__resources['smashBacon'],
  smashJalapeno: window.__resources['smashJalapeno'],
  curry: window.__resources['curry'],
  currydouble: window.__resources['currydouble'],
  hotdog: window.__resources['hotdog'],
  falafel: window.__resources['falafel'],
  tiramisu: window.__resources['tiramisu'],
  fries: window.__resources['fries'],
  sweetfries: window.__resources['sweetfries'],
  wings: window.__resources['wings'],
  nuggets: window.__resources['nuggets'],
};

// Prices: signature cards append "€" in the template, so leave them bare ("4,50").
// Side groups + drinks render the string as-is, so the "€" is included there.
window.MENU = {
  // SIGNATURE TRIO — the three pillars of the house (chicken / meat / falafel).
  // NOTE: these also appear in the full sections below; that repetition is
  // intentional (a "featured" strip). Remove from the groups if you prefer no repeats.
  smash: {
    title: 'Spezialitäten',
    subtitle: 'Frisch vom Spieß, ins geröstete Brot. Hähnchen, Fleisch oder knusprige Falafel.',
    items: [
      {
        name: 'Shawarma',
        de: 'Geröstetes Brot mit saftigem Hähnchen, Knoblauchsoße und Essiggurken. (A,G,N)',
        price: '4,50',
        tag: 'Signature',
        photo: 'smashClassic',
      },
      {
        name: 'Fleisch-Shawarma',
        de: 'Geröstetes Brot mit saftigem Fleisch, Knoblauchsoße und Essiggurken. (A,G,N,J)',
        price: '8,00',
        tag: 'Hot',
        photo: 'smashBacon',
      },
      {
        name: 'Falafel-Sandwich',
        de: 'Goldbraun frittierte Falafel mit Hummus, Salat und Sesamsauce. (A,E,F,H,K)',
        price: '4,00',
        tag: 'Veggie',
        photo: 'smashJalapeno',
      },
    ],
  },

  // GROUP 1 — Chicken shawarma
  classics: {
    title: 'Hähnchen-Shawarma',
    subtitle: 'Vom Spieß — saftig, mit Knoblauch und Essiggurken.',
    items: [
      { name: 'Shawarma',               de: 'Geröstetes Brot mit Hähnchen, Knoblauchsoße, Essiggurken. (A,G,N)',                       price: '4,50 €' },
      { name: 'Shawarma Dürüm',         de: 'Dünnes Fladenbrot mit Hähnchen, Knoblauchsoße, knusprigen Essiggurken und Salat. (A,G,N)', price: '7,00 €' },
      { name: 'Number 1 Sandwich',      de: 'Spezialbrot mit Käse, Pilzen, Mais und Knoblauchsoße. (A,G,N)',                            price: '6,00 €' },
      { name: 'Arabische Shawarma',     de: 'Geschichtete Shawarma-Rollen mit Pommes, Coleslaw und Knoblauchsoße. (A,G,N)',             price: '8,00 €' },
      { name: 'Shawarma-Teller',        de: 'Zartes Hähnchen mit Pommes und Coleslaw. (A,G,N)',                                          price: '10,00 €' },
      { name: 'Number 1 Spezial-Teller',de: 'Shawarma-Röllchen überbacken mit Käse, Pilzen und Mais, dazu Pommes. (A,G,N)',             price: '12,00 €' },
    ],
  },

  // GROUP 2 — Meat shawarma
  beilagen: {
    title: 'Fleisch-Shawarma',
    subtitle: 'Rind/Kalb vom Spieß — herzhaft und satt.',
    items: [
      { name: 'Shawarma mit Fleisch Sandwich', de: 'Geröstetes Brot mit saftigem Fleisch, Knoblauchsoße, Essiggurken. (A,G,N,J)',     price: '8,00 €' },
      { name: 'Dürüm Shawarma mit Fleisch',    de: 'Dünnes Fladenbrot mit Fleisch, Knoblauchsoße, knusprigen Essiggurken. (A,G,N,J)', price: '10,00 €' },
      { name: 'Shawarma mit Fleisch Arabisch', de: 'Geschichtete Shawarma-Rollen mit Pommes, Coleslaw, Knoblauchsoße. (A,G,N,J)',      price: '12,00 €' },
      { name: 'Shawarma mit Fleisch Teller',   de: 'Zartes Fleisch mit Beilage nach Wahl (Reis oder Pommes), Coleslaw. (A,G,N,J)',    price: '15,00 €' },
      { name: '½ kg Shawarma Platte',          de: '500 g Fleisch mit Pommes, Coleslaw, Sauce und einem Softdrink. (A,G,N,J)',        price: '33,00 €' },
      { name: '1 kg Shawarma Platte',          de: 'Riesenplatte: 1 kg reines Fleisch mit Pommes, Coleslaw und Sauce. (A,G,N,J)',     price: '60,00 €' },
    ],
  },

  // GROUP 3 — Falafel & mezze
  andere: {
    title: 'Falafel & Mezze',
    subtitle: 'Knusprige Falafel, hausgemachte Dips und Halloumi.',
    items: [
      { name: 'Falafel-Sandwich',          de: 'Goldbraun frittierte Falafel mit Hummus, Salat, Sesamsauce. (A,E,F,H,K)', price: '4,00 €' },
      { name: 'Falafel Dürüm',             de: 'Dünnes Fladenbrot mit Falafel, Salat und Sauce. (A,E,F,H,K)',             price: '6,00 €' },
      { name: 'Falafel-Teller',            de: '6 Stück Falafel mit Hummus, frischem Salat und Brot. (A,E,F,H,K)',        price: '8,00 €' },
      { name: 'Falafel-Teller mit Gemüse', de: '6 Stück Falafel mit frittiertem Gemüse, Hummus, Salat und Brot. (A,E,F,H,K)', price: '10,00 €' },
      { name: 'Falafel-Portion (7 Stück)', de: 'Falafel-Stücke mit Salat und Hummus. (A,E,F,H,K)',                        price: '3,00 €' },
      { name: 'Hummus',                    de: 'Hausgemachter Kichererbsen-Dip mit Tahini und Olivenöl. (E,F,G,H,K)',     price: '4,00 €' },
      { name: 'Mutabbal',                  de: 'Hausgemachter Auberginen-Dip mit Tahini. (E,F,G,H,K)',                    price: '5,00 €' },
      { name: 'Halloumi-Sandwich',         de: 'Gegrillter Halloumi-Käse mit Salat und Sauce. (A,G)',                     price: '5,50 €' },
      { name: 'Halloumi-Teller',           de: 'Gegrillter Halloumi mit Pommes, Salat und Hummus. (A,G)',                 price: '11,00 €' },
    ],
  },

  drinks: {
    title: 'Getränke',
    subtitle: 'Eisgekühlt.',
    items: [
      { name: 'Coca-Cola',      price: '2,00 €' },
      { name: 'Coca-Cola Zero', price: '2,00 €' },
      { name: 'Fanta',          price: '2,00 €' },
      { name: 'Sprite',         price: '2,00 €' },
      { name: 'Red Bull',       price: '2,50 €' },
    ],
  },
};

// Honest, Google-sourced. Curate/replace with testimonials you want to feature.
window.PRESS = [
  { source: 'Google',            date: 'laufend', quote: 'Super Shawarma.',                              author: 'Google-Gast' },
  { source: 'Google-Bewertungen',date: '2026',    quote: '4,8 von 5 Sternen bei 81 Bewertungen.',        author: '81 Bewertungen' },
  { source: 'Google',            date: 'laufend', quote: 'Perfekt.',                                     author: 'Google-Gast' },
];

window.LOCATION = {
  street: 'Moritzstraße 60',
  city: '65185 Wiesbaden',
  area: 'Wiesbaden-Mitte',
  hours: [
    { day: 'Mo — Do', time: '12:00 — 23:00' },
    { day: 'Fr — Sa', time: '12:00 — 00:00' },
    { day: 'Sonntag', time: '12:00 — 23:00' },
  ],
  pickup: 'ca. 10 Min.',           // TODO: confirm real pickup time
  delivery: 'auf Anfrage',         // TODO: confirm delivery / Lieferdienst
  phone: '+49 178 4932645',
  ownerLine: 'Inhaber: —  ·  USt-IdNr.: —',   // TODO: required for the German Impressum
};

window.Photo = function Photo({ src, alt, style, children, className }) {
  const B = window.BRAND;
  return (
    <div className={className} style={{
      background: `${B.wheat} url(${src}) center/cover no-repeat`,
      position: 'relative',
      overflow: 'hidden',
      ...style,
    }} role="img" aria-label={alt}>
      {children}
    </div>
  );
};

window.Icon = function Icon({ name, size = 20, stroke = 1.5, color = 'currentColor' }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'arrow':   return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case 'pin':     return <svg {...common}><path d="M12 22s7-7.5 7-13a7 7 0 10-14 0c0 5.5 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/></svg>;
    case 'clock':   return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case 'star':    return <svg {...common}><path d="M12 2l3 7 7 .6-5.3 4.7L18 22l-6-4-6 4 1.3-7.7L2 9.6 9 9z"/></svg>;
    case 'leaf':    return <svg {...common}><path d="M3 21c0-8 6-14 18-18-1 12-7 18-15 18-1 0-3 0-3 0z"/><path d="M3 21l9-9"/></svg>;
    case 'flame':   return <svg {...common}><path d="M12 3s5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4 1-6 1-9z"/></svg>;
    default: return null;
  }
};
