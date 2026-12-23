// MakeMyTrip -> myriad logo transition. No dependencies.
// The tuning page and the final prototype both use this file, so they always match.
// Outlines: MakeMyTrip logo SVG on Wikimedia Commons. Colours and end positions: the Figma "myriad logo" component.

const GLYPHS = {
  "tile": "M1023.5 495.8c30-0.4 58.4-12.1 79-33.1 21-21 32.7-49.4 32.7-79v-270.6c0-30-11.7-58.4-32.3-79.8-21-21-49.4-33.1-79.4-33.1h-271.9c-30 0.4-58.4 12.1-79 33.1-21 21.4-32.7 49.8-32.7 79.8v271c0.4 61.5 50.2 111.3 111.7 111.7",
  "my": "M946.5 263.4c-10.5 35 6.6 70.1 42.8 56-10.5 25.3-28 63.1-28 102.4 0 0 0 26.5 19.4 33.1 0 0 27.2 6.6 21.4-17.5-4.3-15.2-5.4-30.7-3.5-46.3 6.6-32.3 16.7-63.9 30-94.2 0 0 41.6-86.9 65.7-127.3 0 0 10.1-20.7-10.5-20.7-6.2 0-12.1 3.1-15.9 8.2l-58.8 104.7c-8.9 16.4-17.5 21.4-24.1 21.4-14.8 0-11.7-23.7-9.3-32.3 6.6-29.2 17.1-57.2 31.1-84.1 10.5-22.9-10.5-24.9-10.5-24.9-13.3-3.5-23.4 18.3-23.4 18.3l-23.3 47.5c-15.2 26.5-31.9 51.8-49.8 76.3 0 0-3.1 3.9-5.5 2.4-2.3-2-1.1-5.9-1.1-5.9 3.9-32.3 10.5-64.2 19.4-95.8 0.4-1.9 0.8-3.5 0.8-5.4 0.4-4.3-0.8-8.6-3.5-11.7-2.7-3.5-6.6-5.4-10.9-5.4-10.5-1.2-15.5 3.8-24.9 15.1-20.6 25.3-44.7 63.5-56.4 80.6-1.2 2-3.5 1.6-3.5-1.1 0-7.8 27.2-91.9 27.2-91.9 0 0 3.2-11.7-6.2-15.6 0 0-14.4-8.9-26 8.6l-56.1 76.3c-4.2 5.8-6.6 3.9-6.6 3.9v-5.1l9-49.8c7-38.2-6.3-40.1-14.8-41.7-6.2 0-12.9 2-18.3 5.5-17.5 8.5-30.7 43.2-30.7 43.2 0 0-3.9 12.4 4.6 17.5 2.8 1.6 5.9 2.7 9 2.3 12.4-0.7 14.8-23.7 23.7-23.7 1.6 0 1.6 1.9 1.6 2.3l-28.8 121.1c-2 7 1.1 14.4 7 18.3 3.9 2.3 8.2 2.7 12.4 2 3.9-1.2 7.4-3.9 9.8-7.4l10.5-16.4c15.1-26.9 43.1-65.4 45.9-65.4 1.1 0 1.5 0 1.5 1.2l-10.5 71.2c-1.1 6.2 2.4 12.9 8.2 15.6 5.4 1.9 11.3 1.5 16.3-1.2 5.9-4.7 10.9-10.5 14.4-17.1 5.9-9.4 33.9-42.4 51-72.8 1.2-2 2.3 0 1.9 1.2-3.5 15.9-6.2 58.4-6.6 68.9-0.8 20.6 15.2 22.9 15.6 22.9 10.5 0.8 20.6-3.9 26.4-12.4",
  "m": "M109.3 310.5h-31.1v-69.7c0.4-7.8-1.2-15.6-4.7-22.2-3.5-5.1-9.7-8.2-16-7.4-5.4 0-10.5 1.2-14.7 3.9-4.7 3.1-8.6 7.4-11.3 12.1v83.3h-31.1v-126.5h17.5l11.6 17.1c3.1-2.7 6.3-5.1 9.4-7.4 3.1-2 6.2-3.5 9.7-5.1q5.2-2.3 10.5-3.5c3.5-0.8 7.4-1.1 11.3-1.1 4.3 0 8.5 0.3 12.4 1.5 3.1 1.2 6.3 2.3 9.4 4.3 2.3 1.9 4.6 4.3 6.6 6.6 2.3 3.1 3.9 5.9 5.4 9 2.4-2.4 5.1-5.1 8.2-7.4 3.1-2.4 6.6-4.7 10.5-6.6q5.3-3.6 11.7-5.9c4.6-1.2 9.3-1.9 14.4-1.9 6.2 0 12 1.5 17.5 4.2 5 3.2 9.3 7.1 12 11.7 3.1 5.9 5.5 11.7 6.6 18.3 1.6 7.4 2.4 14.8 2.4 22.6v70.1h-31.5v-69.7c0.7-7.8-0.8-15.6-4.7-22.2-3.5-5.1-9.3-8.2-15.6-7.4-5 0-10.1 1.2-14.7 3.9-4.7 3.1-9 7-11.7 12.1",
  "a": "M289 296.5c-4.3 4.3-9.7 7.8-15.2 10.1-7.3 2.7-15.1 4.3-22.9 3.9-5.5 0.4-11.3-0.8-16.3-2.7q-7.1-3-12.9-8.2-5.2-5.9-8.2-12.9c-1.9-5-2.7-10.5-2.7-15.9 0-23.4 18.3-38.6 47.5-38.6h31.1v-7c0-4.6-2.7-8.5-6.6-10.5-6.2-2.7-13.2-4.3-20.2-3.9-7.8 0-15.6 1.2-23 2.7q-8.7 2.4-17.5 5.9l-3.5-26.1c1.9-1.2 4.7-1.9 8.2-3.1 3.1-1.2 7-2 10.5-3.1 3.5-0.8 8.1-1.6 12.8-2.4 4.7-0.7 9.7-0.7 14.8-0.7 14.4-1.2 29.2 3.5 40.1 12.8 9.7 10.1 14.4 23.8 13.6 37.4v76.3h-22.2zM289 252.9h-27.6c-5.8-0.4-11.3 1.1-16.4 4.3-3.1 3.1-5 7.4-5 12 0 4.3 1.5 8.2 4.7 11.3 3.5 2.7 8.1 4.3 12.8 3.9 3.5 0 7-0.4 10.5-1.5 3.1-0.8 6.2-2 8.9-3.5q4.1-3 7.1-5.9c2.3-2.3 3.8-4.7 5.4-7z",
  "k": "M414.3 245.1l57.2 65h-38.9l-53-64.2v64.2h-30.7v-173.2h30.7v109l47.1-63.8h37.8z",
  "e": "M539.1 283.2c4.7 0 9.8-0.4 14.4-1.6 4.3-0.7 8.6-1.9 12.5-3.5 3.5-1.1 7-2.7 10.1-4.6 1.5-0.8 3.1-2 4.7-3.1l5.8 27.6c-6.6 3.5-13.6 6.6-21 9-8.6 2.3-17.5 3.5-26.5 3.5-9.7 0-19.4-1.6-28.8-4.7-7.4-2.7-14.7-7-20.6-12.9-5.8-5.4-10.1-12.4-12.8-19.8-3.5-7.8-5.1-16.4-5.5-25.3 0-8.2 1.2-16.4 3.9-24.2 2.8-7.7 6.6-14.4 12.1-20.6 5-5.8 11.7-10.5 19.1-13.6 16.7-6.6 35.7-6.6 52.5 0 7 2.7 12.8 7.4 17.9 12.8 4.6 5.5 8.1 11.7 10.5 18.3 1.9 7 3.1 14.4 3.1 21.8 0 2 0 4.3 0 6.6-0.4 2.4-0.8 4.7-1.2 6.7h-86q0.6 6.4 3.5 11.6c1.6 3.5 4.3 6.7 7.4 9 3.1 2.7 6.6 4.7 10.9 5.4q6.4 2.4 14 2.4c0 0 0-0.8 0-0.8zM533.3 212c-3.9 0-7.8 0.3-11.3 1.5-3.1 0.8-6.2 2.4-8.5 4.3-2.8 1.6-4.7 3.9-6.3 6.6-1.5 2.7-2.7 5.5-3.5 8.6h54.9c0-2.7-0.4-5.5-1.6-8.2-0.8-2.3-2.7-4.7-4.6-6.6-2.4-2-5.1-3.5-7.8-4.7-3.9-1.2-7.8-1.9-11.3-1.5z",
  "t": "M1165.5 201.8l41.2-49.8h9.3v31.5h35.4v27.3h-35.4v52.2c0 2.7 0.4 5.8 1.2 8.9q1.2 2.9 3.5 5.9c1.6 1.1 3.5 2.3 5.5 2.7 1.9 0.8 3.9 1.1 6.2 1.1 3.5 0 7-0.3 10.1-1.5 3.1-0.4 5.8-1.6 8.6-2.7v27.6q-4.7 2.3-10.6 3.5c-10.8 2.3-22.1 2-32.6-1.2-5.1-1.5-9.4-4.2-13.3-7.7-3.1-3.5-5.8-7.8-7.3-12.5-1.6-5.1-2.8-10.9-2.4-16.4v-59.1h-20.2z",
  "r": "M1304.4 209.9c4.6-7.7 10.5-14.4 17.9-19.4 6.2-4.7 14-7 22.2-6.6q3.5-0.6 7 0l4.2 0.7c0 0-0.7 7-5.4 28.8-2.3-0.3-4.7-0.7-7-0.3-5.5-0.4-10.5 0.7-15.6 2.7-4.6 1.9-8.5 5-11.6 8.9-3.2 3.9-5.9 8.6-7.4 13.7q-2.4 9.3-2.4 18.7v53.3h-31.1v-126.5h19.5z",
  "p": "M1503.9 183.8c8.6-0.4 16.8 1.5 24.1 5 6.7 3.5 12.1 8.2 16.8 14.4 4.3 6.3 7.8 13.3 9.7 20.7 1.9 7.8 3.1 15.9 3.1 23.7 0 8.2-1.2 16.4-3.5 24.2-1.9 7.4-5.4 14-10.1 19.8-4.7 5.9-10.1 10.5-16.7 13.6-7 3.6-15.2 5.1-23 5.1-7.8 0-15.2-1.2-22.2-3.9-5.8-2.7-11.2-6.2-15.5-11.3v65.8h-31.1v-177.1h18.2l12.1 15.2c4.7-4.7 10.5-8.6 17.1-11.7 6.6-2.4 13.6-3.9 20.6-3.5zM1495.4 211.4c-3.5-0.4-7 0.4-10.1 1.6-3.1 1.1-5.9 2.7-8.6 4.6-2.3 1.6-4.3 3.9-6.2 6.3-1.6 2.3-3.1 4.6-3.9 7.4v35.8c1.2 2.3 2.7 4.3 4.7 6.2 1.9 2 3.9 3.5 6.2 5.1q4.1 2.3 8.2 3.5c7.7 1.9 15.9 1.5 23.3-1.2 3.5-1.9 7-4.3 9.3-7.4 2.8-3.1 4.7-7 5.9-10.9 1.1-4.7 1.9-9.7 2.3-14.8 0-4.6-0.8-9.7-2.3-14.8q-1.8-6.4-5.9-11.7c-2.7-3.1-5.8-5.8-9.7-7.4-3.9-1.9-7.8-2.7-12.1-2.7z",
  "i": "M1387.7 131.6c4.3 0 8.5 2 11.3 5.1 3.1 3.1 5 7 4.6 11.3 0 8.9-7 16.3-15.9 16.3-9 0-16-7.4-16-16.3 0-9 7-16 16-16zM1371.7 183.8h31.2v126.5h-31.2z"
};

// Used for any value missing from logo-transition.json.
// Every number is 0-1, except duration (seconds). start/end are positions on the timeline; the rest are a share of MAX.
export const DEFAULTS = {
  duration: 2,
  make: { start: 0.05, end: 0.35, stagger: 0.4, slide: 0.3, ease: 'easeIn' },
  tri: { start: 0.12, end: 0.36, stagger: 0.3, slide: 0.3, ease: 'easeIn' },
  center: { start: 0.25, end: 0.7, ease: 'easeInOut' },
  flip: { start: 0.3, end: 0.72, lift: 0.45, overshoot: 0.2, direction: 'clockwise' },
  ria: { start: 0.55, end: 0.95, stagger: 0.4, distance: 0.28, startScale: 0.3, overshoot: 0.425 },
};

// What 1 means for each parameter. Distances are in logo units (the full logo is 1558 wide).
const MAX = { makeSlide: 600, triSlide: 400, lift: 200, distance: 500, overshoot: 4 };

// How far each piece travels from its MakeMyTrip place to its myriad place.
const CENTER_SHIFT = -328.1;
const P_TO_D = { x: 16.7, y: -49.2 };
const RIA = [['r', -112.2], ['i', -114.2], ['a', 1103.6]];

const EASE = {
  linear: t => t,
  easeIn: t => t ** 3,
  easeOut: t => 1 - (1 - t) ** 3,
  easeInOut: t => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2),
};
export const EASE_NAMES = Object.keys(EASE);
const outBack = (t, s) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2;
const inOutBack = (t, s) => {
  const k = s * 1.525;
  return t < 0.5
    ? ((2 * t) ** 2 * ((k + 1) * 2 * t - k)) / 2
    : ((2 * t - 2) ** 2 * ((k + 1) * (2 * t - 2) + k) + 2) / 2;
};
const clamp = t => Math.min(1, Math.max(0, t));

// Local 0-1 progress of item i of n inside a phase. stagger is the share of the phase spent on delays.
function local(p, { start, end, stagger: share = 0 }, i = 0, n = 1) {
  const stagger = Math.min(share, 0.99); // at 1 the letters would have no time left to move
  const length = Math.max(end - start, 0.001);
  const delay = n > 1 ? (stagger * length * i) / (n - 1) : 0;
  return clamp((p - start - delay) / (length * (1 - stagger)));
}

export const withDefaults = (config = {}) =>
  Object.fromEntries(Object.entries(DEFAULTS).map(([key, value]) =>
    [key, typeof value === 'object' ? { ...value, ...config[key] } : config[key] ?? value]));

// Where every piece is at progress p (0-1). Pure, so it can drive any renderer.
export function pose(p, config) {
  const c = withDefaults(config);
  const out = { logo: { x: CENTER_SHIFT * EASE[c.center.ease](local(p, c.center)) } };

  const vanish = (phase, letters, distance) => letters.forEach((letter, i) => {
    const t = EASE[phase.ease](local(p, phase, i, letters.length));
    out[letter] = { x: distance * phase.slide * t, scale: 1 - 0.4 * t, opacity: 1 - t };
  });
  vanish(c.make, ['e', 'k', 'a', 'm'], MAX.makeSlide); // nearest the tile goes first
  vanish(c.tri, ['t', 'r', 'i'], -MAX.triSlide);

  const f = inOutBack(local(p, c.flip), c.flip.overshoot * MAX.overshoot);
  out.p = {
    x: P_TO_D.x * f,
    y: P_TO_D.y * f - c.flip.lift * MAX.lift * Math.sin(Math.PI * clamp(f)),
    rotate: (c.flip.direction === 'clockwise' ? 180 : -180) * f,
  };

  RIA.forEach(([letter, home], i) => {
    const t = local(p, c.ria, i, RIA.length);
    const e = outBack(t, c.ria.overshoot * MAX.overshoot);
    out['new-' + letter] = {
      x: home - c.ria.distance * MAX.distance * (1 - e),
      scale: c.ria.startScale + (1 - c.ria.startScale) * e,
      opacity: clamp(t * 4),
    };
  });
  return out;
}

// Draws the logo inside el. Returns { seek(0-1), play(), stop(), setConfig(config) }.
export function mountLogoTransition(el, config) {
  let current = withDefaults(config);
  let frame = 0;
  let finish = null;

  const path = (id, glyph, fill) => `<path data-part="${id}" d="${GLYPHS[glyph]}" fill="${fill}"/>`;
  const blue = 'var(--logo-blue, #16477F)';
  el.innerHTML = `<svg viewBox="-60 -110 1678 716" width="100%" role="img" aria-label="MakeMyTrip">
    <g data-part="logo">
      ${['m', 'a', 'k', 'e', 't', 'r', 'i', 'p'].map(l => path(l, l, blue)).join('')}
      ${RIA.map(([l]) => path('new-' + l, l, blue)).join('')}
      ${path('tile', 'tile', 'var(--logo-red, #EC2127)')}${path('my', 'my', '#fff')}
    </g></svg>`;
  const svg = el.querySelector('svg');
  const parts = Object.fromEntries([...svg.querySelectorAll('[data-part]')].map(n => [n.dataset.part, n]));
  for (const node of Object.values(parts)) node.style.cssText = 'transform-box:fill-box;transform-origin:center';

  function seek(p) {
    for (const [id, { x = 0, y = 0, rotate = 0, scale = 1, opacity = 1 }] of Object.entries(pose(p, current))) {
      parts[id].style.transform = `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`;
      parts[id].style.opacity = opacity;
    }
    svg.setAttribute('aria-label', p < 0.5 ? 'MakeMyTrip' : 'myriad');
  }

  function stop() {
    cancelAnimationFrame(frame);
    finish?.();
    finish = null;
  }

  // Resolves when the animation ends or is stopped. People who ask for reduced motion go straight to the end.
  function play({ from = 0, onProgress, ignoreReducedMotion = false } = {}) {
    stop();
    const skip = !ignoreReducedMotion && matchMedia('(prefers-reduced-motion: reduce)').matches;
    return new Promise(resolve => {
      finish = resolve;
      let last;
      let p = skip ? 1 : from;
      const tick = now => {
        p = clamp(p + (last === undefined ? 0 : (now - last) / 1000 / current.duration));
        last = now;
        seek(p);
        if (p < 1) frame = requestAnimationFrame(tick);
        onProgress?.(p);
        if (p >= 1) stop();
      };
      frame = requestAnimationFrame(tick);
    });
  }

  seek(0);
  return { seek, play, stop, setConfig: next => { current = withDefaults(next); } };
}
