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
  // SIGNATURE TRIO — the three pillars of the house.
  smash: {
    t: {
      de: { title: 'Spezialitäten', subtitle: 'Frisch vom Spieß, ins geröstete Brot. Hähnchen, Fleisch oder knusprige Falafel.' },
      en: { title: 'Specialities',  subtitle: 'Fresh from the spit, into toasted bread. Chicken, meat or crispy falafel.' },
      ar: { title: 'المميزات',      subtitle: 'طازج من السيخ، في خبز محمص. دجاج، لحم أو فلافل مقرمشة.' },
    },
    items: [
      {
        id: 'shawarma', priceCents: 450,
        name: 'Shawarma',
        names: { de: 'Shawarma', en: 'Shawarma', ar: 'شاورما' },
        de: 'Geröstetes Brot mit saftigem Hähnchen, Knoblauchsoße und Essiggurken. (A,G,N)',
        en: 'Toasted bread with juicy chicken, garlic sauce and pickles. (A,G,N)',
        ar: 'خبز محمص مع دجاج طري، صلصة الثوم والمخللات. (أ،ج،ن)',
        price: '4,50',
        tag: 'Signature',
        photo: 'smashClassic',
      },
      {
        id: 'shawarma-fleisch-sandwich', priceCents: 800,
        name: 'Fleisch-Shawarma',
        names: { de: 'Fleisch-Shawarma', en: 'Meat Shawarma', ar: 'شاورما لحم' },
        de: 'Geröstetes Brot mit saftigem Fleisch, Knoblauchsoße und Essiggurken. (A,G,N,J)',
        en: 'Toasted bread with juicy beef, garlic sauce and pickles. (A,G,N,J)',
        ar: 'خبز محمص مع لحم طري، صلصة الثوم والمخللات. (أ،ج،ن،ي)',
        price: '8,00',
        tag: 'Hot',
        photo: 'smashBacon',
      },
      {
        id: 'falafel-sandwich', priceCents: 400,
        name: 'Falafel-Sandwich',
        names: { de: 'Falafel-Sandwich', en: 'Falafel Sandwich', ar: 'ساندويش فلافل' },
        de: 'Goldbraun frittierte Falafel mit Hummus, Salat und Sesamsauce. (A,E,F,H,K)',
        en: 'Golden-fried falafel with hummus, salad and sesame sauce. (A,E,F,H,K)',
        ar: 'فلافل مقلية ذهبية مع حمص، سلطة وصلصة السمسم. (أ،هـ،ف،ح،ك)',
        price: '4,00',
        tag: 'Veggie',
        photo: 'smashJalapeno',
      },
    ],
  },

  // GROUP 1 — Chicken shawarma
  classics: {
    t: {
      de: { title: 'Hähnchen-Shawarma', subtitle: 'Vom Spieß — saftig, mit Knoblauch und Essiggurken.' },
      en: { title: 'Chicken Shawarma',  subtitle: 'From the spit — juicy, with garlic and pickles.' },
      ar: { title: 'شاورما دجاج',       subtitle: 'من السيخ — طري، بالثوم والمخللات.' },
    },
    items: [
      { id: 'shawarma',            priceCents: 450,  name: 'Shawarma',                names: { de: 'Shawarma',                  en: 'Shawarma',                    ar: 'شاورما'                 }, de: 'Geröstetes Brot mit Hähnchen, Knoblauchsoße, Essiggurken. (A,G,N)',                       en: 'Toasted bread with chicken, garlic sauce, pickles. (A,G,N)',                              ar: 'خبز محمص مع دجاج، صلصة الثوم، مخللات. (أ،ج،ن)',                  price: '4,50 €' },
      { id: 'shawarma-dueruem',    priceCents: 700,  name: 'Shawarma Dürüm',          names: { de: 'Shawarma Dürüm',            en: 'Shawarma Wrap',               ar: 'شاورما دورم'            }, de: 'Dünnes Fladenbrot mit Hähnchen, Knoblauchsoße, knusprigen Essiggurken und Salat. (A,G,N)', en: 'Thin flatbread with chicken, garlic sauce, crunchy pickles and salad. (A,G,N)',           ar: 'خبز رقيق مع دجاج، صلصة الثوم، مخللات وسلطة. (أ،ج،ن)',           price: '7,00 €' },
      { id: 'number-1-sandwich',   priceCents: 600,  name: 'Number 1 Sandwich',       names: { de: 'Number 1 Sandwich',         en: 'Number 1 Sandwich',           ar: 'ساندويش رقم ١'          }, de: 'Spezialbrot mit Käse, Pilzen, Mais und Knoblauchsoße. (A,G,N)',                            en: 'Special bread with cheese, mushrooms, corn and garlic sauce. (A,G,N)',                    ar: 'خبز خاص مع جبنة، فطر، ذرة وصلصة الثوم. (أ،ج،ن)',                price: '6,00 €' },
      { id: 'arabische-shawarma',  priceCents: 800,  name: 'Arabische Shawarma',      names: { de: 'Arabische Shawarma',        en: 'Arabic-Style Shawarma',       ar: 'شاورما عربية'           }, de: 'Geschichtete Shawarma-Rollen mit Pommes, Coleslaw und Knoblauchsoße. (A,G,N)',             en: 'Layered shawarma rolls with fries, coleslaw and garlic sauce. (A,G,N)',                   ar: 'لفائف شاورما مع بطاطس، كول سلو وصلصة الثوم. (أ،ج،ن)',            price: '8,00 €' },
      { id: 'shawarma-teller',     priceCents: 1000, name: 'Shawarma-Teller',         names: { de: 'Shawarma-Teller',           en: 'Shawarma Plate',              ar: 'طبق شاورما'             }, de: 'Zartes Hähnchen mit Pommes und Coleslaw. (A,G,N)',                                         en: 'Tender chicken with fries and coleslaw. (A,G,N)',                                          ar: 'دجاج طري مع بطاطس وكول سلو. (أ،ج،ن)',                             price: '10,00 €' },
      { id: 'number-1-spezial',    priceCents: 1200, name: 'Number 1 Spezial-Teller', names: { de: 'Number 1 Spezial-Teller',   en: 'Number 1 Special Plate',     ar: 'طبق رقم ١ الخاص'        }, de: 'Shawarma-Röllchen überbacken mit Käse, Pilzen und Mais, dazu Pommes. (A,G,N)',             en: 'Shawarma rolls baked with cheese, mushrooms and corn, with fries. (A,G,N)',               ar: 'لفائف شاورما مخبوزة مع جبنة، فطر وذرة، مع بطاطس. (أ،ج،ن)',       price: '12,00 €' },
    ],
  },

  // GROUP 2 — Meat shawarma
  beilagen: {
    t: {
      de: { title: 'Fleisch-Shawarma', subtitle: 'Rind/Kalb vom Spieß — herzhaft und satt.' },
      en: { title: 'Meat Shawarma',   subtitle: 'Beef/veal from the spit — hearty and filling.' },
      ar: { title: 'شاورما لحم',      subtitle: 'لحم بقري/عجل من السيخ — شهي ومشبع.' },
    },
    items: [
      { id: 'shawarma-fleisch-sandwich', priceCents: 800,  name: 'Shawarma mit Fleisch Sandwich', names: { de: 'Shawarma mit Fleisch Sandwich', en: 'Meat Shawarma Sandwich',        ar: 'ساندويش شاورما لحم'      }, de: 'Geröstetes Brot mit saftigem Fleisch, Knoblauchsoße, Essiggurken. (A,G,N,J)',     en: 'Toasted bread with juicy beef, garlic sauce, pickles. (A,G,N,J)',                    ar: 'خبز محمص مع لحم طري، صلصة الثوم، مخللات. (أ،ج،ن،ي)',            price: '8,00 €'  },
      { id: 'dueruem-shawarma-fleisch',  priceCents: 1000, name: 'Dürüm Shawarma mit Fleisch',    names: { de: 'Dürüm Shawarma mit Fleisch',    en: 'Meat Shawarma Wrap',           ar: 'دورم شاورما لحم'         }, de: 'Dünnes Fladenbrot mit Fleisch, Knoblauchsoße, knusprigen Essiggurken. (A,G,N,J)', en: 'Thin flatbread with beef, garlic sauce, crunchy pickles. (A,G,N,J)',                  ar: 'خبز رقيق مع لحم، صلصة الثوم، مخللات مقرمشة. (أ،ج،ن،ي)',         price: '10,00 €' },
      { id: 'shawarma-fleisch-arabisch', priceCents: 1200, name: 'Shawarma mit Fleisch Arabisch', names: { de: 'Shawarma mit Fleisch Arabisch', en: 'Arabic-Style Meat Shawarma',   ar: 'شاورما لحم عربية'        }, de: 'Geschichtete Shawarma-Rollen mit Pommes, Coleslaw, Knoblauchsoße. (A,G,N,J)',      en: 'Layered shawarma rolls with fries, coleslaw, garlic sauce. (A,G,N,J)',               ar: 'لفائف شاورما مع بطاطس، كول سلو، صلصة الثوم. (أ،ج،ن،ي)',         price: '12,00 €' },
      { id: 'shawarma-fleisch-teller',   priceCents: 1500, name: 'Shawarma mit Fleisch Teller',   names: { de: 'Shawarma mit Fleisch Teller',   en: 'Meat Shawarma Plate',          ar: 'طبق شاورما لحم'          }, de: 'Zartes Fleisch mit Beilage nach Wahl (Reis oder Pommes), Coleslaw. (A,G,N,J)',    en: 'Tender beef with side of choice (rice or fries), coleslaw. (A,G,N,J)',               ar: 'لحم طري مع طبق جانبي (أرز أو بطاطس)، كول سلو. (أ،ج،ن،ي)',       price: '15,00 €' },
      { id: 'shawarma-platte-halb',      priceCents: 3300, name: '½ kg Shawarma Platte',          names: { de: '½ kg Shawarma Platte',          en: '½ kg Shawarma Platter',        ar: 'طبق شاورما ½ كجم'        }, de: '500 g Fleisch mit Pommes, Coleslaw, Sauce und einem Softdrink. (A,G,N,J)',        en: '500g beef with fries, coleslaw, sauce and a soft drink. (A,G,N,J)',                  ar: '٥٠٠ جرام لحم مع بطاطس، كول سلو، صلصة ومشروب. (أ،ج،ن،ي)',       price: '33,00 €' },
      { id: 'shawarma-platte-1kg',       priceCents: 6000, name: '1 kg Shawarma Platte',          names: { de: '1 kg Shawarma Platte',          en: '1 kg Shawarma Platter',        ar: 'طبق شاورما ١ كجم'        }, de: 'Riesenplatte: 1 kg reines Fleisch mit Pommes, Coleslaw und Sauce. (A,G,N,J)',     en: 'Giant plate: 1kg pure beef with fries, coleslaw and sauce. (A,G,N,J)',               ar: 'طبق عملاق: ١ كجم لحم مع بطاطس، كول سلو وصلصة. (أ،ج،ن،ي)',      price: '60,00 €' },
    ],
  },

  // GROUP 3 — Falafel & mezze
  andere: {
    t: {
      de: { title: 'Falafel & Mezze', subtitle: 'Knusprige Falafel, hausgemachte Dips und Halloumi.' },
      en: { title: 'Falafel & Mezze', subtitle: 'Crispy falafel, homemade dips and halloumi.' },
      ar: { title: 'فلافل ومزة',      subtitle: 'فلافل مقرمشة، صلصات منزلية وحلومي.' },
    },
    items: [
      { id: 'falafel-sandwich',       priceCents: 400,  name: 'Falafel-Sandwich',          names: { de: 'Falafel-Sandwich',          en: 'Falafel Sandwich',          ar: 'ساندويش فلافل'        }, de: 'Goldbraun frittierte Falafel mit Hummus, Salat, Sesamsauce. (A,E,F,H,K)',          en: 'Golden-fried falafel with hummus, salad, sesame sauce. (A,E,F,H,K)',       ar: 'فلافل ذهبية مع حمص، سلطة وصلصة السمسم. (أ،هـ،ف،ح،ك)',       price: '4,00 €'  },
      { id: 'falafel-dueruem',        priceCents: 600,  name: 'Falafel Dürüm',             names: { de: 'Falafel Dürüm',             en: 'Falafel Wrap',              ar: 'دورم فلافل'           }, de: 'Dünnes Fladenbrot mit Falafel, Salat und Sauce. (A,E,F,H,K)',                      en: 'Thin flatbread with falafel, salad and sauce. (A,E,F,H,K)',               ar: 'خبز رقيق مع فلافل، سلطة وصلصة. (أ،هـ،ف،ح،ك)',                price: '6,00 €'  },
      { id: 'falafel-teller',         priceCents: 800,  name: 'Falafel-Teller',            names: { de: 'Falafel-Teller',            en: 'Falafel Plate',             ar: 'طبق فلافل'            }, de: '6 Stück Falafel mit Hummus, frischem Salat und Brot. (A,E,F,H,K)',                 en: '6 falafel with hummus, fresh salad and bread. (A,E,F,H,K)',               ar: '٦ حبات فلافل مع حمص، سلطة طازجة وخبز. (أ،هـ،ف،ح،ك)',        price: '8,00 €'  },
      { id: 'falafel-teller-gemuese', priceCents: 1000, name: 'Falafel-Teller mit Gemüse', names: { de: 'Falafel-Teller mit Gemüse', en: 'Falafel & Vegetable Plate', ar: 'طبق فلافل بالخضار'    }, de: '6 Stück Falafel mit frittiertem Gemüse, Hummus, Salat und Brot. (A,E,F,H,K)',     en: '6 falafel with fried vegetables, hummus, salad and bread. (A,E,F,H,K)',  ar: '٦ حبات فلافل مع خضار مقلية، حمص، سلطة وخبز. (أ،هـ،ف،ح،ك)', price: '10,00 €' },
      { id: 'falafel-portion',        priceCents: 300,  name: 'Falafel-Portion (7 Stück)', names: { de: 'Falafel-Portion (7 Stück)', en: 'Falafel Bites (7 pcs)',     ar: 'حصة فلافل (٧ حبات)'  }, de: 'Falafel-Stücke mit Salat und Hummus. (A,E,F,H,K)',                                  en: 'Falafel pieces with salad and hummus. (A,E,F,H,K)',                       ar: 'قطع فلافل مع سلطة وحمص. (أ،هـ،ف،ح،ك)',                       price: '3,00 €'  },
      { id: 'hummus',                 priceCents: 400,  name: 'Hummus',                    names: { de: 'Hummus',                    en: 'Hummus',                    ar: 'حمص'                  }, de: 'Hausgemachter Kichererbsen-Dip mit Tahini und Olivenöl. (E,F,G,H,K)',              en: 'Homemade chickpea dip with tahini and olive oil. (E,F,G,H,K)',           ar: 'حمص منزلي مع طحينة وزيت زيتون. (هـ،ف،ج،ح،ك)',               price: '4,00 €'  },
      { id: 'mutabbal',               priceCents: 500,  name: 'Mutabbal',                  names: { de: 'Mutabbal',                  en: 'Mutabbal',                  ar: 'متبل'                 }, de: 'Hausgemachter Auberginen-Dip mit Tahini. (E,F,G,H,K)',                             en: 'Homemade aubergine dip with tahini. (E,F,G,H,K)',                        ar: 'متبل منزلي مع طحينة. (هـ،ف،ج،ح،ك)',                           price: '5,00 €'  },
      { id: 'halloumi-sandwich',      priceCents: 550,  name: 'Halloumi-Sandwich',         names: { de: 'Halloumi-Sandwich',         en: 'Halloumi Sandwich',         ar: 'ساندويش حلومي'        }, de: 'Gegrillter Halloumi-Käse mit Salat und Sauce. (A,G)',                               en: 'Grilled halloumi cheese with salad and sauce. (A,G)',                    ar: 'جبنة حلومي مشوية مع سلطة وصلصة. (أ،ج)',                      price: '5,50 €'  },
      { id: 'halloumi-teller',        priceCents: 1100, name: 'Halloumi-Teller',           names: { de: 'Halloumi-Teller',           en: 'Halloumi Plate',            ar: 'طبق حلومي'            }, de: 'Gegrillter Halloumi mit Pommes, Salat und Hummus. (A,G)',                          en: 'Grilled halloumi with fries, salad and hummus. (A,G)',                   ar: 'حلومي مشوي مع بطاطس، سلطة وحمص. (أ،ج)',                      price: '11,00 €' },
    ],
  },

  drinks: {
    t: {
      de: { title: 'Getränke',    subtitle: 'Eisgekühlt.' },
      en: { title: 'Drinks',      subtitle: 'Ice cold.' },
      ar: { title: 'المشروبات',   subtitle: 'مثلجة.' },
    },
    items: [
      { id: 'coca-cola',      priceCents: 200, name: 'Coca-Cola',      price: '2,00 €' },
      { id: 'coca-cola-zero', priceCents: 200, name: 'Coca-Cola Zero', price: '2,00 €' },
      { id: 'fanta',          priceCents: 200, name: 'Fanta',          price: '2,00 €' },
      { id: 'sprite',         priceCents: 200, name: 'Sprite',         price: '2,00 €' },
      { id: 'red-bull',       priceCents: 250, name: 'Red Bull',       price: '2,50 €' },
    ],
  },
};

// Delivery config — all money in cents. TODO: vom Inhaber bestätigen.
window.DELIVERY = {
  enabled: true,
  etaPickup:   'ca. 10–15 Min.',   // TODO: vom Inhaber bestätigen
  etaDelivery: 'ca. 30–45 Min.',   // TODO: vom Inhaber bestätigen
  payment: [
    'Barzahlung bei Lieferung',    // TODO: vom Inhaber bestätigen
    'Kartenzahlung bei Lieferung', // TODO: vom Inhaber bestätigen
  ],
  zones: [
    { label: 'Wiesbaden-Mitte', plz: ['65183','65185','65187','65189'], fee:  250, min: 1500, freeOver: 2500 }, // TODO: vom Inhaber bestätigen
    { label: 'Wiesbaden-Nord',  plz: ['65191','65193','65195','65197'], fee:  350, min: 2000, freeOver: 3500 }, // TODO: vom Inhaber bestätigen
  ],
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
    { time: '12:00 — 23:00' },
    { time: '12:00 — 00:00' },
    { time: '12:00 — 23:00' },
  ],
  pickup: 'ca. 10 Min.',
  delivery: 'auf Anfrage',
  phone: '+49 178 4932645',
  ownerLine: 'Inhaber: —  ·  USt-IdNr.: —',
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
