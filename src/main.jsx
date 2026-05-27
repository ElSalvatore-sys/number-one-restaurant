// Number One Restaurant — Direction B (Late-Night Poster)
// Vite + React entry. The .jsx side-effect imports below populate window.*
// in the order: __resources -> BRAND/PHOTOS/MENU/etc. -> DirectionB.

import React from 'react';
import ReactDOM from 'react-dom/client';

import './bootstrap.js';      // window.__resources = { heroA: '/img/heroA.jpg', ... }
import './shared.jsx';        // window.BRAND, window.PHOTOS, window.MENU, window.Photo, window.Icon
import './translations.js';   // window.TRANSLATIONS = { de, en, ar }
import './direction-b.jsx';   // window.DirectionB = function DirectionB() { ... }
import './styles.css';
import './animations.css'; // keyframes, transitions, reveal classes
import './mobile.css';     // responsive breakpoints — overrides inline styles
import './animations.js';  // IntersectionObserver reveal, count-up, sticky nav, smooth scroll

const DirectionB = window.DirectionB;
ReactDOM.createRoot(document.getElementById('root')).render(<DirectionB />);

