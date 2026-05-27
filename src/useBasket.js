// Basket state — persisted to localStorage so it survives refresh.
// All money amounts in integer cents; format at display time with fmt().
import { useState, useEffect } from 'react';

const STORAGE_KEY = 'no1-basket';

export function useBasket() {
  const [basket, setBasket] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(basket));
  }, [basket]);

  // First add → qty 1; subsequent calls increment.
  function add(id, name, priceCents) {
    setBasket(b =>
      b[id]
        ? { ...b, [id]: { ...b[id], qty: b[id].qty + 1 } }
        : { ...b, [id]: { id, name, priceCents, qty: 1 } }
    );
  }

  function inc(id) {
    setBasket(b =>
      b[id] ? { ...b, [id]: { ...b[id], qty: b[id].qty + 1 } } : b
    );
  }

  function dec(id) {
    setBasket(b => {
      if (!b[id]) return b;
      if (b[id].qty === 1) {
        const { [id]: _, ...rest } = b;
        return rest;
      }
      return { ...b, [id]: { ...b[id], qty: b[id].qty - 1 } };
    });
  }

  function remove(id) {
    setBasket(b => {
      const { [id]: _, ...rest } = b;
      return rest;
    });
  }

  function clear() { setBasket({}); }

  const lines      = Object.values(basket);
  const totalCents = lines.reduce((s, l) => s + l.qty * l.priceCents, 0);
  const itemCount  = lines.reduce((s, l) => s + l.qty, 0);

  return { basket, lines, totalCents, itemCount, add, inc, dec, remove, clear };
}
