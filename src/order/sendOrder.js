// Order dispatch — channel selected by VITE_ORDER_CHANNEL env var (default: whatsapp).
// All message text is always GERMAN regardless of customer UI language.
const CHANNEL = import.meta.env.VITE_ORDER_CHANNEL || 'whatsapp';

function fmtEur(cents) {
  return (cents / 100).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
}

function buildGermanMessage(order) {
  const modeLabel = order.mode === 'pickup' ? 'ABHOLUNG' : 'LIEFERUNG';
  const lines = order.lines
    .map(l => `${l.qty}× ${l.name} — ${fmtEur(l.qty * l.priceCents)}`)
    .join('\n');

  let msg = `*Neue Bestellung — Number One*\n[${modeLabel}]\n\n${lines}\n—\nZwischensumme: ${fmtEur(order.subtotalCents)}`;

  if (order.mode === 'delivery') {
    msg += `\nLiefergebühr: ${order.feeCents === 0 ? 'Kostenlos' : fmtEur(order.feeCents)}`;
  }

  msg += `\nGesamt: ${fmtEur(order.grandTotalCents)}\n—\nZeit: ${order.zeit}`;

  if (order.mode === 'delivery') {
    const adresse = `${order.strasse} ${order.hausnummer}, ${order.plz} ${order.ort}`;
    const zusatz = order.adresszusatz ? ` (${order.adresszusatz})` : '';
    msg += `\nAdresse: ${adresse}${zusatz}`;
    msg += `\nZahlung: ${order.zahlung}`;
  }

  msg += `\nName: ${order.name}`;
  if (order.telefon) msg += ` / Tel: ${order.telefon}`;
  if (order.anmerkung) msg += `\nAnmerkung: ${order.anmerkung}`;

  return msg;
}

async function sendViaWhatsApp(order) {
  const phone = (import.meta.env.VITE_ORDER_WHATSAPP || '').replace(/\D/g, '');
  if (!phone) {
    console.error('[sendOrder] VITE_ORDER_WHATSAPP is not set — order will have no recipient.');
  }
  const msg = buildGermanMessage(order);
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

// Stubs — replace with real HTTP calls in the backend phase.
async function sendViaTelegram(order) {
  console.log('[telegram stub — backend phase]', buildGermanMessage(order));
}

async function sendViaNtfy(order) {
  console.log('[ntfy stub — backend phase]', buildGermanMessage(order));
}

async function sendViaEmail(order) {
  console.log('[email stub — backend phase]', buildGermanMessage(order));
}

const adapters = {
  whatsapp: sendViaWhatsApp,
  telegram: sendViaTelegram,
  ntfy:     sendViaNtfy,
  email:    sendViaEmail,
};

export async function sendOrder(order) {
  const adapter = adapters[CHANNEL] ?? adapters.whatsapp;
  return adapter(order);
}
