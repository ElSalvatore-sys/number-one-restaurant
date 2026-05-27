// ============================================================================
// Number One Restaurant — animations.js
// ----------------------------------------------------------------------------
// Pure DOM-level animation hooks. No React state, no re-renders.
// Runs once on DOMContentLoaded, then again every time React commits new nodes
// (we use a MutationObserver to catch dynamic additions, though for this site
// everything mounts on first paint).
//
// What lives here:
//   1. revealOnScroll()  — fades sections in as they enter the viewport
//   2. countUpMetrics()  — counts the MetricsStrip numbers from 0 to target
//   3. stickyNav()       — pins the top nav once user scrolls past hero
//   4. wireSmoothScroll() — makes nav links jump to anchored sections
//
// All logic is idempotent: it can run multiple times without double-binding.
// ============================================================================

function once(el, attr) {
  // Guard against double-binding when we re-run init().
  if (el.dataset[attr]) return false;
  el.dataset[attr] = '1';
  return true;
}

// ---------- 1. Reveal on scroll --------------------------------------------
function revealOnScroll() {
  const targets = document.querySelectorAll('.reveal:not([data-revealBound]), .reveal-left:not([data-revealBound]), .reveal-right:not([data-revealBound])');
  if (!targets.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target); // one-shot
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
  );

  targets.forEach((el) => {
    if (once(el, 'revealBound')) io.observe(el);
  });
}

// ---------- 2. Count-up for metric numbers ---------------------------------
// Targets any element with data-count-to="<number>" and an optional
// data-count-suffix (e.g. "°", "g", "%") and data-count-prefix.
function countUpMetrics() {
  const els = document.querySelectorAll('[data-count-to]:not([data-countBound])');
  if (!els.length) return;

  const animate = (el) => {
    const target = parseFloat(el.dataset.countTo);
    const suffix = el.dataset.countSuffix || '';
    const prefix = el.dataset.countPrefix || '';
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      const value = target * eased;
      // Use Math.round; if the target has decimals we'd need more nuance — but
      // every metric here is an integer (260, 80, 18, 100).
      el.textContent = prefix + Math.round(value) + suffix;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = prefix + target + suffix;
    }
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  els.forEach((el) => {
    if (once(el, 'countBound')) {
      el.textContent = (el.dataset.countPrefix || '') + '0' + (el.dataset.countSuffix || '');
      io.observe(el);
    }
  });
}

// ---------- 3. Sticky nav --------------------------------------------------
function stickyNav() {
  const nav = document.querySelector('.site-nav');
  if (!nav || nav.dataset.stickyBound) return;
  nav.dataset.stickyBound = '1';

  // Insert a spacer right after the nav so when nav goes fixed,
  // the page doesn't lurch up by nav's height.
  const spacer = document.createElement('div');
  spacer.className = 'nav-spacer';
  nav.parentNode.insertBefore(spacer, nav.nextSibling);

  // Trigger point: when nav's bottom would scroll off-screen.
  const TRIGGER = 80; // px scrolled before sticking

  let stuck = false;
  let rafQueued = false;

  function check() {
    rafQueued = false;
    const shouldStick = window.scrollY > TRIGGER;
    if (shouldStick !== stuck) {
      stuck = shouldStick;
      nav.classList.toggle('nav-stuck', stuck);
      spacer.classList.toggle('is-active', stuck);
    }
  }

  window.addEventListener('scroll', () => {
    if (!rafQueued) {
      rafQueued = true;
      requestAnimationFrame(check);
    }
  }, { passive: true });

  check();
}

// ---------- 4. Smooth scroll for nav anchors -------------------------------
// Browsers handle scroll-behavior: smooth via CSS for anchor clicks, but only
// when href="#id" is used. We also manage focus for a11y.
function wireSmoothScroll() {
  document.querySelectorAll('a.nav-link[href^="#"]').forEach((a) => {
    if (!once(a, 'smoothBound')) return;
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      history.replaceState(null, '', '#' + id);
    });
  });
}

// ---------- Init -----------------------------------------------------------
function init() {
  revealOnScroll();
  countUpMetrics();
  stickyNav();
  wireSmoothScroll();
}

// Run on first paint AND after React mounts (DOMContentLoaded may fire before
// React inserts nodes — so we additionally schedule via rAF and a short delay).
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
requestAnimationFrame(init);
setTimeout(init, 100);

// Catch any late-inserted nodes (shouldn't happen on this site, but cheap
// insurance — and helpful if you add lazy components later).
const mo = new MutationObserver(() => init());
mo.observe(document.documentElement, { childList: true, subtree: true });
