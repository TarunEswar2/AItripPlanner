// Myriad, the mascot that lives in the prompt bar as its glow.
// One clock drives the glow, the blob and the face. The blob and the face are separate layers.

import { RULES, SIZE, WAYS, turn } from './games.js';
import { mountBackdrop } from './backdrop.js';

/* ---------- Settings ---------- */
export const PRESETS = {
  'MakeMyTrip blue': { light: '#53b2fe', mid: '#2f86fb', dark: '#065af3', rim: '#9cecff', highlight: '#e6f5ff', face: '#ffffff' },
  'MakeMyTrip red': { light: '#ff7d6e', mid: '#ec2127', dark: '#c0101f', rim: '#ffc9a8', highlight: '#ffece4', face: '#ffffff' },
  'Original purple': { light: '#a675ff', mid: '#7a4df5', dark: '#4a35e6', rim: '#7fe3ff', highlight: '#ecc8ff', face: '#ffffff' },
};
for (const p of Object.values(PRESETS)) Object.assign(p, { glow1: p.light, glow2: p.dark });

// Separate from the body presets, so any eyes go on any body.
export const EYES = { White: '#ffffff', 'MakeMyTrip red': '#ec2127', Navy: '#010916', Yellow: '#ffd54a' };

export const DEFAULTS = {
  colors: { ...PRESETS['MakeMyTrip blue'], eyes: EYES.White, bg1: '#53b2fe', bg2: '#065af3', bg3: '#ec2127' },
  matchGlow: true, // the glow takes the body's light and dark
  voice: true,     // off: Listening and Speaking behave as Resting
  idle: true,      // off: Myriad never comes out by itself
  // From 0 to 1, where 1 is the strongest setting. Real sizes are in MAX.
  size: 0.5, pop: 0.5, bounce: 0.5, wobble: 0.4, speed: 0.5, glow: 0.5, spread: 0.5,
  backdrop: true,  // the faint light behind the screen. Its real sizes are in backdrop.js
  bgIdle: 0.6, bgThink: 0.85, bgIdleSpeed: 0.5, bgThinkSpeed: 0.5, bgSoft: 0.8, bgMove: 0.5,
};
const MAX = {
  size: v => 70 + v * 120,     // body width in px
  pop: v => -0.2 - v * 0.56,   // body centre above the bar's top edge, in body widths
  bounce: v => 1 - v * 0.75,   // spring damping, lower is bouncier
  wobble: v => v * 0.09,       // how far the outline moves, share of the radius
  speed: v => 0.3 + v * 1.4,   // time multiplier
  glow: v => v * 2,            // glow multiplier
  spread: v => 0.4 + v * 1.2,  // glow size multiplier
};

const isObject = v => v && typeof v === 'object' && !Array.isArray(v);
export function withDefaults(config) {
  const from = isObject(config) ? config : {};
  const colors = isObject(from.colors) ? from.colors : {};
  const out = { colors: {} };
  for (const [key, fallback] of Object.entries(DEFAULTS.colors))
    out.colors[key] = /^#[0-9a-f]{6}$/i.test(colors[key]) ? colors[key].toLowerCase() : fallback;
  for (const [key, fallback] of Object.entries(DEFAULTS)) {
    if (key === 'colors') continue;
    out[key] = typeof from[key] !== typeof fallback || Number.isNaN(from[key]) ? fallback
      : typeof fallback === 'number' ? Math.min(1, Math.max(0, from[key])) : from[key];
  }
  if (out.matchGlow) Object.assign(out.colors, { glow1: out.colors.light, glow2: out.colors.dark });
  return out;
}

/* ---------- Faces: [eyes, mouth and brow]. Drawn in blob units, where the blob is about 150 wide. ---------- */
const line = (d, width = 5) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const solid = d => `<path d="${d}" fill="currentColor"/>`;
const oval = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="currentColor"/>`;
const star = (x, y) => solid(Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 ? 4.6 : 10.5, a = i * Math.PI / 5 - Math.PI / 2;
  return `${i ? 'L' : 'M'}${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
}).join('') + 'Z');
const halfLids = solid('M-33,-10 L-19,-5 C-19,2 -22,5 -26,5 C-32,5 -35,-3 -33,-10Z') + solid('M2,-4 L16,-1 C16,6 13,9 9,9 C4,9 1,3 2,-4Z');
const raisedBrow = line('M2,-17 C7,-23 14,-24 21,-20', 4.5);
const openEyes = oval(-25, -4, 6, 8) + oval(11, -4, 6, 8);

export const FACES = {
  open: [openEyes, line('M-13,13 Q-7,18 -1,13', 4)],
  thinking: [halfLids, raisedBrow],
  skeptical: [halfLids, raisedBrow + line('M-14,20 Q-7,14 0,19', 4)],
  happy: [line('M-33,-6 C-30,-15 -19,-15 -16,-6') + line('M3,-5 C6,-14 17,-14 20,-4'), solid('M-17,7 C-17,4 -15,4 -13,4 L0,4.5 C3,5 3,6 3,8 C2,16 -2,20 -7,20 C-12,20 -16,15 -17,7Z')],
  joy: [star(-25, -6) + star(11, -6), solid('M-19,8 C-19,5 -17,5 -15,5 L1,5 C4,5 5,6 5,9 C4,19 -1,24 -7,24 C-14,24 -18,18 -19,8Z')],
  sad: [solid('M-34,1 C-28,1 -22,-2 -18,-7 C-15,0 -19,8 -26,7 C-31,7 -34,4 -34,1Z') + solid('M20,2 C14,1 8,-2 4,-7 C1,0 5,8 12,8 C17,8 20,5 20,2Z'), line('M-15,22 Q-7,13 1,22', 4)],
  error: [line('M-31,-11 L-19,2 M-19,-11 L-31,2') + line('M5,-10 L17,3 M17,-10 L5,3'), line('M-23,18 C-19,11 -15,11 -11,17 C-8,22 -5,20 -1,16 C2,12 6,14 8,19', 4.5)],
  wide: [oval(-25, -6, 8.5, 11) + oval(11, -6, 8.5, 11), oval(-7, 16, 4.5, 5.5)],
  sleepy: [line('M-32,-3 Q-25,4 -18,-3', 4.5) + line('M4,-3 Q11,4 18,-3', 4.5), oval(-7, 14, 3, 2.5)],
  shades: [solid('M-37,-11 L-13,-11 C-12,-1 -17,3 -25,3 C-33,3 -38,-1 -37,-11Z') + solid('M-1,-11 L23,-11 C24,-1 19,3 11,3 C3,3 -2,-1 -1,-11Z') + line('M-13,-9 L-1,-9', 3), line('M-14,13 Q-5,19 1,11', 4)],
  talk: [openEyes, solid('M-16,8 C-12,6 -2,6 2,8 C3,16 -2,21 -7,21 C-12,21 -17,16 -16,8Z')],
  ask: [openEyes, raisedBrow + line('M-13,14 Q-6,18 1,11', 4)],
};

/* ---------- States ---------- */
const { PI, sin, cos, min, max, abs, floor, round, hypot } = Math;
const TAU = PI * 2;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
const smooth = v => v * v * (3 - 2 * v);
// Eased value through [time, value] points.
const keys = (t, ...points) => {
  const i = points.findIndex(([at]) => t < at);
  if (i === 0) return points[0][1];
  if (i < 0) return points.at(-1)[1];
  const [[t0, a], [t1, b]] = [points[i - 1], points[i]];
  return a + (b - a) * smooth((t - t0) / (t1 - t0));
};
const beat = (t, every) => (t % every) / every;
// A scripted voice, between 0 and 1.
const voice = t => clamp(abs(sin(t * 7.3)) * (0.55 + 0.45 * sin(t * 2.1)) + 0.15 * sin(t * 17));

const HIDDEN = 0.75; // body centre below the bar's top edge, in body widths
const PEEK = -0.16;

const PANEL = { cell: 18, gap: 16, w: 320 }; // px: one dot of the game grid, the room between grid and bar, the row above the grid

// Every animated value and its resting place. A state only lists what differs.
export const REST = {
  x: 0.5, y: HIDDEN, scale: 1, sx: 1, sy: 1, rot: 0,          // the blob
  faceX: 0, faceY: 0, faceRot: 0, mouth: 1,                    // the face, on its own layer
  glow: 0.95,                                                  // the even glow around the bar
  hand: 0, wave: 0, paws: 0, orbs: 0, minis: 0, spread: 0, dots: 0, plane: 0, zzz: 0, camera: 0, flash: 0, parasol: 0, confetti: 0,
};
const EXTRAS = ['hand', 'wave', 'paws', 'orbs', 'minis', 'dots', 'plane', 'zzz', 'camera', 'flash', 'parasol', 'confetti'];
const SPOTS = 4;

// pose(t, c) gets seconds in the state and c = { w, h, size, out, spot, from, grid }: spot is the place beside the greeting, from is where the blob was when the state began, grid is how high the middle of the game grid is. Lights are [x, y, strength] in px from the bar's top left.
const under = (c, strength = 0.8, x = 0.5) => [[x * c.w, 0, strength]];
const ends = (c, k, strength) => [[k * c.w / 2, 0, strength], [c.w - k * c.w / 2, 0, strength]]; // k 0: at both ends, 1: met in the middle
const around = (c, turn, strength) => [c.w / 2 + cos(turn) * c.w / 2, c.h / 2 + sin(turn) * c.h / 2, strength];
const float = t => 0.02 * sin(t * 2.2);

export const STATES = {
  waiting: { group: 'Bar', label: 'Before hi', face: null, pose: () => ({ glow: 0 }) }, // nothing moves or glows until the greeting
  resting: { group: 'Bar', label: 'Resting', face: null,
    pose: t => ({ glow: 0.95 + 0.2 * sin(t * 1.4) }) },
  hi: { group: 'Bar', label: 'Say hi', length: 4.4, next: 'resting', still: 1.5, face: t => t < 2.5 || t > 3 ? 'happy' : 'wide',
    pose: (t, { spot, w }) => {
      const k = keys(t, [0, 0], [0.3, 1]) * spot.scale;
      return {
        x: keys(t, [2.75, spot.x], [3.5, 0.5]), y: keys(t, [2.5, spot.y], [2.7, spot.y + 0.06], [3.1, min(spot.y, 0) - 0.55], [3.6, HIDDEN]), scale: k,
        sx: keys(t, [2.45, 1], [2.68, 1.22], [2.95, 0.86], [3.5, 1]), sy: keys(t, [2.45, 1], [2.68, 0.76], [2.95, 1.2], [3.5, 1]),
        rot: t < 2.5 ? 5 * sin(t * 5) : keys(t, [2.7, 0], [3.2, 16], [3.6, 0]), faceX: 0.2, wave: t > 0.35 && t < 2.45 ? 1 : 0,
        glow: keys(t, [3.35, 0], [3.65, 1.9], [4.4, 0.95]), lights: ends({ w }, keys(t, [3.4, 1], [4.1, 0]), keys(t, [3.3, 0], [3.5, 1], [4.2, 0])),
      };
    } },
  popout: { group: 'Bar', label: 'Pop out', line: 'Thinking', length: 1.5, next: 'thinking', face: t => t < 1 ? 'wide' : 'open',
    pose: (t, c) => ({
      y: keys(t, [0.35, HIDDEN], [0.5, 0.42], [0.62, 0.42], [0.75, c.out]),
      sx: keys(t, [0.35, 1], [0.55, 1.35], [0.72, 0.78], [0.95, 1]), sy: keys(t, [0.35, 1], [0.55, 0.6], [0.72, 1.28], [0.95, 1]),
      glow: keys(t, [0, 0.95], [0.4, 0.2]), lights: ends(c, keys(t, [0, 0], [0.42, 1]), keys(t, [0, 0], [0.12, 1], [0.8, 1], [1.2, 0.6])),
    }) },
  // For interruptions: straight down from wherever it is, no jump and no squash.
  sink: { group: 'Bar', label: 'Interrupted', length: 0.8, next: 'resting', still: 0.8, face: null,
    pose: (t, { from }) => ({ x: from.x, y: keys(t, [0, from.y], [0.5, max(HIDDEN, from.y)]), scale: from.scale }) },
  divein: { group: 'Bar', label: 'Dive in', length: 1.5, next: 'resting', face: 'happy',
    pose: (t, c) => ({
      y: keys(t, [0, c.out], [0.2, c.out - 0.14], [0.45, HIDDEN]), sx: keys(t, [0, 1], [0.2, 0.86], [0.42, 1.25]), sy: keys(t, [0, 1], [0.2, 1.18], [0.42, 0.7]),
      glow: keys(t, [0.35, 0.3], [0.7, 1.7], [1.4, 0.95]), lights: ends(c, keys(t, [0.4, 1], [1.05, 0]), keys(t, [0, 0.6], [0.4, 1], [0.7, 0.9], [1.15, 0])),
    }) },
  listening: { group: 'Bar', label: 'Listening', line: 'Listening', voice: true, face: 'open',
    pose: (t, c) => ({
      y: PEEK - 0.05 - 0.05 * voice(t), rot: -9 + 3 * sin(t * 1.3), sx: 1 + 0.07 * voice(t), sy: 1 + 0.04 * voice(t), faceX: 0.5, faceY: 0.6, paws: 1,
      glow: 0.55 + 0.6 * voice(t), lights: ends(c, beat(t, 1.1), 0.9 * sin(beat(t, 1.1) * PI)),
    }) },
  speaking: { group: 'Bar', label: 'Speaking', line: 'Speaking', voice: true, face: 'talk',
    pose: (t, c) => ({
      y: c.out + float(t), rot: 3 * sin(t * 1.7), sy: 1 + 0.06 * voice(t), mouth: 0.25 + voice(t), faceX: 0.25 * sin(t * 0.9),
      glow: 0.4 + 0.4 * voice(t), lights: ends(c, 1 - beat(t, 1.1), 0.9 * sin(beat(t, 1.1) * PI)),
    }) },

  thinking: { group: 'Working', label: 'Thinking', line: 'Reading your request', face: 'thinking',
    pose: (t, c) => ({ y: c.out + float(t), rot: 3 * sin(t * 0.8), hand: 1, faceX: 0.35 * sin(t * 0.7), faceY: -0.2, glow: 0.35, lights: [...under(c, 0.55), around(c, t * 1.5 - PI / 2, 0.95)] }) },
  searching: { group: 'Working', label: 'Searching', line: 'Searching places to stay', face: 'open',
    pose: (t, c) => ({ y: c.out + float(t), rot: 5 * sin(t * 1.9), faceX: 1.5 * sin(t * 1.9), faceRot: -3 * sin(t * 1.9), glow: 0.3, lights: under(c, 1, 0.5 + 0.42 * sin(t * 1.9)) }) },
  weighing: { group: 'Working', label: 'Weighing options', line: 'Weighing price against location', face: 'open',
    pose: (t, c) => ({
      y: c.out + 0.03 * cos(t * 9), rot: 4 * sin(t * 3), orbs: 1, faceX: 0.9 * sin(t * 3), faceY: -1.1,
      sy: 1 - 0.05 * max(0, cos(t * 9)), glow: 0.35 + 0.5 * max(0, cos(t * 9)) ** 3, lights: under(c, 0.6 + 0.4 * max(0, cos(t * 9)) ** 3),
    }) },
  splitting: { group: 'Working', label: 'Splitting', line: 'Thinking about each person in the group', face: t => t % 4.6 > 3.7 || t < 0.35 ? 'happy' : 'open',
    pose: (t, c) => {
      const u = t % 4.6, apart = keys(u, [0.35, 0], [0.9, 1], [3.1, 1], [3.6, 0]), split = u > 0.35 && u < 3.55;
      return {
        y: c.out + float(t), scale: split ? 0 : 1, sx: keys(u, [0, 1], [0.3, 1.3], [0.4, 1]), minis: split ? 1 : 0, spread: apart, glow: 0.35,
        lights: Array.from({ length: SPOTS }, (_, i) => [c.w / 2 + (i - 1.5) * miniGap(c) * apart, 0, split ? 0.6 : 0.3]),
      };
    } },
  dozing: { group: 'Working', label: 'Dozing', line: 'Still working, this one is taking longer', face: t => t % 6 < 4.4 ? 'sleepy' : t % 6 < 5.3 ? 'wide' : 'open',
    pose: (t, c) => {
      const u = t % 6, asleep = u < 4.4;
      return {
        y: asleep ? c.out + keys(u, [0, 0], [2, 0.1]) + 0.02 * sin(u * 1.8) : keys(u, [4.4, c.out - 0.3], [4.75, c.out]), rot: asleep ? keys(u, [0, 0], [2, 13]) : 0,
        sx: asleep ? 1.04 + 0.03 * sin(u * 1.8) : 0.94, sy: asleep ? 0.94 - 0.03 * sin(u * 1.8) : 1.08, faceY: asleep ? 0.7 : -0.3, zzz: asleep && u > 0.8 ? 1 : 0,
        glow: asleep ? 0.2 : keys(u, [4.4, 1.8], [5.2, 0.4]), lights: under(c, asleep ? 0.3 : 0.9),
      };
    } },

  found: { group: 'Reply', label: 'Found it', line: 'Found something that fits everyone', length: 1.4, next: 'happy', face: 'wide',
    pose: (t, c) => ({
      y: keys(t, [0, c.out], [0.15, c.out + 0.12], [0.4, c.out - 0.42], [0.75, c.out]), sx: keys(t, [0, 1], [0.15, 1.18], [0.35, 0.86], [0.75, 1.12], [1, 1]), sy: keys(t, [0, 1], [0.15, 0.82], [0.35, 1.18], [0.75, 0.88], [1, 1]),
      faceY: -0.6, glow: keys(t, [0.1, 0.4], [0.3, 2], [1.2, 0.8]), lights: under(c, keys(t, [0.1, 0.6], [0.3, 1])),
    }) },
  happy: { group: 'Reply', label: 'Happy', line: 'Done', face: 'happy',
    pose: (t, c) => { const hop = abs(sin(t * 3.4)); return { y: c.out - 0.1 * hop, sx: 1.05 - 0.07 * hop, sy: 0.95 + 0.08 * hop, rot: 4 * sin(t * 3.4), faceY: -0.3 * hop, glow: 0.65 + 0.35 * hop, lights: under(c, 0.95 - 0.3 * hop) }; } },
  needsyou: { group: 'Reply', label: 'Needs you', line: 'I need one answer from you', face: 'ask',
    pose: (t, c) => ({ x: 0.3, y: c.out + float(t), rot: -13 + 3 * sin(t * 2), faceX: 0.2, faceY: 1.3 + 0.3 * sin(t * 4), glow: 0.35, lights: [[c.w * 0.3, 0, 0.6], [c.w * 0.3, c.h, 0.5 + 0.5 * sin(t * 4)]] }) },
  skeptical: { group: 'Working', label: 'Skeptical', line: 'Double-checking the total cost', face: 'skeptical',
    pose: (t, c) => ({ y: c.out + float(t), rot: 7 * sin(t * 1.2), faceX: 0.9 * sin(t * 1.2), glow: 0.3, lights: ends(c, 0.25, 0).map(([x, y], i) => [x, y, 0.55 + 0.45 * sin(t * 2.4 + i * PI)]) }) },
  noresults: { group: 'Reply', label: 'No results', line: 'Nothing fits yet', face: 'sad',
    pose: (t, c) => ({ y: c.out + 0.12 + float(t * 0.6), sx: 1.07, sy: 0.9, rot: -4 + 2 * sin(t * 0.8), faceX: -0.3, faceY: 0.9, glow: 0.25, lights: [[c.w / 2, c.h + 4, 0.75]] }) },
  error: { group: 'Reply', label: 'Error', line: 'Something went wrong, try again', face: 'error',
    pose: (t, c) => {
      const shake = max(0, 1 - (t % 3.2) / 0.9);
      return { x: 0.5 + sin(t * 38) * shake * 14 / c.w, y: c.out + float(t), rot: 6 * sin(t * 5) * (0.4 + shake), faceRot: -5 * sin(t * 5), glow: sin(t * 23) * sin(t * 7.7) > 0.1 ? 0.15 : 0.75, lights: under(c, sin(t * 19) > 0 ? 0.8 : 0.3) };
    } },
  stopped: { group: 'Reply', label: 'Stopped', line: 'Stopped', length: 0.9, next: 'resting', face: 'wide',
    pose: (t, c) => ({ y: keys(t, [0, c.out - 0.16], [0.22, c.out - 0.12], [0.4, HIDDEN]), sx: keys(t, [0, 0.88], [0.3, 1.15]), sy: keys(t, [0, 1.15], [0.3, 0.8]), glow: keys(t, [0.3, 0.3], [0.5, 1.3], [0.9, 0.95]), lights: under(c, keys(t, [0.2, 0.7], [0.5, 0])) }) },

  celebrate: { group: 'Fun', label: 'Celebrate', line: 'It’s a plan', length: 2.8, next: 'happy', face: 'joy',
    pose: (t, c) => ({
      y: keys(t, [0, c.out], [0.15, c.out + 0.12], [0.55, c.out - 0.45], [1.1, c.out], [1.5, c.out - 0.15], [1.9, c.out]), rot: keys(t, [0.15, 0], [1.05, 360]),
      sx: keys(t, [0, 1], [0.15, 1.15], [0.4, 0.95], [1.1, 1.12], [1.4, 1]), sy: keys(t, [0, 1], [0.15, 0.85], [0.4, 1.06], [1.1, 0.88], [1.4, 1]), confetti: t < 2.4 ? 1 : 0,
      glow: keys(t, [0.1, 0.5], [0.4, 1.8], [2.6, 0.8]), lights: [around(c, t * TAU / 1.4 - PI / 2, 1), around(c, t * TAU / 1.4 + PI / 2, 1), ...under(c, 0.7)],
    }) },
  // Games, only for when thinking takes too long or the task is big. The blob splits into the 10 by 10 grid.
  dotrun: { group: 'Long wait', label: 'Snake', line: 'Still on it, there’s a lot to check', face: t => t < 0.45 ? 'wide' : null, pose: split },
  pingpong: { group: 'Long wait', label: 'Ping pong', line: 'Taking a little longer than usual', face: t => t < 0.45 ? 'wide' : null, pose: split },
  // Passive: what Myriad gets up to by itself while nobody is using the bar. Always ends back inside.
  stroll: { group: 'Idle', label: 'Stroll', length: 7.2, next: 'divein', face: t => t > 1.9 && t < 2.5 || t > 5.1 && t < 5.7 ? 'happy' : 'open',
    pose: (t, c) => {
      const x = keys(t, [0.4, 0.5], [1.9, 0.18], [2.5, 0.18], [5.1, 0.82], [5.7, 0.82], [7, 0.5]);
      const way = t < 0.4 || t > 1.9 && t < 2.5 || t > 5.1 && t < 5.7 ? 0 : t < 1.9 || t > 5.7 ? -1 : 1, hop = way ? abs(sin(t * 7)) : 0;
      return { x, y: c.out - 0.13 * hop, rot: 9 * way, sx: 1.05 - 0.09 * hop, sy: 0.95 + 0.09 * hop, faceX: 1.2 * way, glow: 0.4, lights: under(c, 0.95 - 0.35 * hop, x) };
    } },
  snapshot: { group: 'Idle', label: 'Holiday snaps', length: 5.6, next: 'divein', face: t => t > 4 ? 'happy' : 'open',
    pose: (t, c) => {
      const shots = [1.5, 3.1], flash = shots.some(s => t > s && t < s + 0.12) ? 1 : 0;
      return { y: c.out + float(t), rot: keys(t, [0.3, 0], [0.8, -11], [2, -11], [2.5, 11], [3.7, 11], [4.2, 0]), faceX: keys(t, [0.3, 0], [0.8, -0.7], [2, -0.7], [2.5, 0.7], [3.7, 0.7], [4.2, 0]),
        camera: t > 0.4 && t < 4 ? 1 : 0, flash, sy: flash ? 0.93 : 1, glow: flash ? 2 : 0.4, lights: under(c, flash ? 1 : 0.7) };
    } },
  takeoff: { group: 'Idle', label: 'Takeoff', length: 6.3, next: 'divein', face: t => t < 4.8 ? 'open' : 'happy',
    pose: (t, c) => ({ y: c.out + float(t), rot: 3 * cos(t * 2), faceX: 1.3 * cos(t * 2), faceY: -0.5 + 0.5 * sin(t * 2), plane: t < 5.8 ? 1 : 0, glow: 0.35, lights: under(c, 0.95, 0.5 + clamp(0.72 * c.size / c.w, 0, 0.45) * cos(t * 2)) }) },
  sunbathe: { group: 'Idle', label: 'Beach break', length: 6.8, next: 'divein', face: t => t > 0.7 && t < 6.3 ? 'shades' : 'happy',
    pose: (t, c) => ({ y: c.out + 0.06 + 0.015 * sin(t * 1.8), rot: -12 + 2 * sin(t * 0.9), sx: 1.05 + 0.02 * sin(t * 1.8), sy: 0.95 - 0.02 * sin(t * 1.8), faceY: -0.5, parasol: t > 0.5 && t < 6.3 ? 1 : 0, glow: 0.6 + 0.25 * sin(t * 1.8), lights: under(c, 0.8 + 0.2 * sin(t * 1.8)) }) },
};
const faceAt = (state, t) => typeof STATES[state].face === 'function' ? STATES[state].face(t) : STATES[state].face;

// What the light behind the screen does in each state. Nothing shows before the greeting is over.
export const backdropMode = name => ['waiting', 'hi'].includes(name) ? 'off'
  : name === 'popout' || ['Working', 'Long wait'].includes(STATES[name].group) ? 'think' : 'idle';

export const GAMES = ['dotrun', 'pingpong'];
export const IDLE = Object.keys(STATES).filter(name => STATES[name].group === 'Idle');
const IDLE_WAIT = 6; // seconds at rest before Myriad comes out by itself

// The shake when Myriad is clicked, on top of whatever it is doing. s is seconds since the click.
const POKE = 1.5;
export function poke(s) {
  const fade = k => Math.exp(-s * k);
  const jelly = 0.17 * sin(s * 24) * fade(2.8);
  return s >= POKE ? null : { x: 0.1 * sin(s * 36) * fade(3.4), y: -0.12 * abs(sin(s * 9)) * fade(2.6), sx: 1 + jelly, sy: 1 - jelly, rot: 15 * sin(s * 18) * fade(2.6), glow: 0.9 * fade(3), face: s < 0.55 ? 'wide' : 'happy' };
}

// Everything on screen at one moment, before springs. Pure, so it can be tested without a browser.
export function pose(state, t, c) {
  const { lights = [], ...values } = STATES[state].pose(t, c);
  return { ...REST, ...values, lights, face: faceAt(state, t) };
}

/* ---------- Game grid ---------- */
// The blob hops to the middle of the grid, swells and bursts into the dots. Function, not const: STATES is built above.
function split(t, c) {
  const already = c.from?.dots ?? 0; // from one game to the other the grid stays out
  const swell = clamp(t / 0.45);
  return { y: c.grid ?? -0.9, scale: already > 0.5 || t > 0.45 ? 0 : 1 + 0.18 * swell, sx: 1 + 0.05 * sin(t * 40) * swell, dots: max(already, smooth(clamp((t - 0.4) / 0.85))), glow: 0.35, lights: under(c, 0.9) };
}
const miniGap = c => min(c.size * 0.62, c.w * 0.2);

/* ---------- Drawing ---------- */
// Outline radius every 36 degrees, clockwise from the right, taken from the mascot page.
const RADII = [75, 68, 66, 70, 69, 75, 77, 74, 70, 74];
function outline(t, amount) {
  const p = RADII.map((r, i) => {
    const a = i / RADII.length * TAU;
    const k = r * (1 + amount * (sin(t * 1.3 + i * 1.9) * 0.6 + sin(t * 2.1 - i * 2.7) * 0.4));
    return [cos(a) * k, sin(a) * k];
  });
  const at = i => p[(i + p.length) % p.length];
  const n = v => v.toFixed(1);
  return `M${n(p[0][0])},${n(p[0][1])}` + p.map((_, i) => {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    return `C${n(b[0] + (c[0] - a[0]) / 6)},${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (d[0] - b[0]) / 6)},${n(c[1] - (d[1] - b[1]) / 6)} ${n(c[0])},${n(c[1])}`;
  }).join('') + 'Z';
}
const PLATE = 'M-26,-60 C10,-66 38,-55 45,-35 C50,-15 48,5 52,28 C40,44 10,50 -6,46 C-30,42 -45,28 -56,10 C-70,-12 -62,-26 -44,-32 C-36,-38 -34,-50 -26,-60Z';
const PLANE = 'M15.75 12V10.5L9.75 6.75V2.625C9.75 2.0025 9.2475 1.5 8.625 1.5C8.0025 1.5 7.5 2.0025 7.5 2.625V6.75L1.5 10.5V12L7.5 10.125V14.25L6 15.375V16.5L8.625 15.75L11.25 16.5V15.375L9.75 14.25V10.125L15.75 12Z';
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const COLORS = ['light', 'mid', 'dark', 'rim'];
let mounts = 0;

const backMarkup = id => `
<defs>
  <linearGradient id="${id}shell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--m-rim)"/><stop offset=".22" stop-color="var(--m-light)"/><stop offset=".6" stop-color="var(--m-mid)"/><stop offset="1" stop-color="var(--m-light)"/></linearGradient>
  <linearGradient id="${id}plate" x1="0" y1=".45" x2="1" y2=".5"><stop offset="0" stop-color="var(--m-light)"/><stop offset=".4" stop-color="var(--m-mid)"/><stop offset=".85" stop-color="var(--m-dark)"/></linearGradient>
  <linearGradient id="${id}rim" x1=".1" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="var(--m-rim)"/><stop offset=".35" stop-color="var(--m-rim)" stop-opacity="0"/><stop offset=".7" stop-color="var(--m-rim)" stop-opacity=".1"/><stop offset="1" stop-color="var(--m-rim)"/></linearGradient>
  <linearGradient id="${id}hand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--m-highlight)"/><stop offset=".45" stop-color="var(--m-light)"/><stop offset="1" stop-color="var(--m-mid)"/></linearGradient>
  ${COLORS.map(c => `<radialGradient id="${id}${c}" cx=".32" cy=".25" r=".85"><stop offset="0" stop-color="var(--m-highlight)"/><stop offset=".5" stop-color="var(--m-${c})"/><stop offset="1" stop-color="var(--m-${c})"/></radialGradient>`).join('')}
  <filter id="${id}soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
  <filter id="${id}haze" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
  <clipPath id="${id}skin"><path data-outline/></clipPath>
  <clipPath id="${id}bar"><rect data-clip x="-2000" y="-2000" width="6000"/></clipPath>
</defs>
<g data-extra="dots">${range(SIZE * SIZE, () => '<circle data-dot r="7"/>')}</g>
<g clip-path="url(#${id}bar)">
  <g data-plane-back><path d="${PLANE}" fill="var(--m-dark)" stroke="var(--m-highlight)" stroke-width="1.6" stroke-linejoin="round" paint-order="stroke"/></g>
  <g data-extra="minis" style="pointer-events:auto;cursor:pointer">${COLORS.map(c => `<g data-mini><circle r="50" fill="url(#${id}${c})"/><g fill="var(--m-${c === 'rim' ? 'dark' : 'eyes'})"><ellipse cx="-15" cy="-4" rx="6.5" ry="9"/><ellipse cx="15" cy="-4" rx="6.5" ry="9"/></g></g>`).join('')}</g>
  <g data-extra="parasol"><path d="M0,-58 L0,70" stroke="var(--m-dark)" stroke-width="4" stroke-linecap="round"/><path d="M-62,-52 A62,50 0 0 1 62,-52 Q41,-62 21,-52 Q0,-62 -21,-52 Q-41,-62 -62,-52Z" fill="var(--m-light)"/><path d="M-21,-52 Q-20,-88 0,-102 Q20,-88 21,-52 Q0,-62 -21,-52Z" fill="var(--m-highlight)"/><path d="M-62,-52 A62,50 0 0 1 62,-52 Q41,-62 21,-52 Q0,-62 -21,-52 Q-41,-62 -62,-52Z" fill="none" stroke="var(--m-dark)" stroke-width="2" stroke-linejoin="round"/></g>
  <g data-part="blob" style="pointer-events:auto;cursor:pointer">
    <path data-outline fill="url(#${id}shell)"/>
    <g clip-path="url(#${id}skin)">
      <path data-outline fill="none" stroke="url(#${id}rim)" stroke-width="26" filter="url(#${id}haze)"/>
      <g data-plate>
        <path d="${PLATE}" fill="url(#${id}plate)" filter="url(#${id}soft)"/>
        <g fill="none" stroke="var(--m-highlight)" stroke-linecap="round" filter="url(#${id}soft)">
          <path d="M-26,-54 C-30,-44 -36,-36 -44,-32 C-62,-26 -66,-12 -57,8" stroke-width="15" opacity=".5"/>
          <path d="M-14,-62 C-28,-56 -30,-42 -44,-33 C-64,-26 -68,-12 -58,10 C-50,26 -36,38 -22,43" stroke-width="6" opacity=".5"/>
          <path d="M4,-67 C32,-60 45,-42 47,-20 C48,0 51,14 51,30" stroke-width="4" opacity=".55"/>
          <path d="M-6,48 C14,51 40,44 54,30" stroke-width="3" opacity=".35"/>
        </g>
      </g>
    </g>
  </g>
  <g data-part="face" style="color:var(--m-face)"><g data-eyes style="color:var(--m-eyes)"></g><g data-mouth></g></g>
  <g data-part="hand" data-extra="hand"><path d="M-17,8 C-18,-2 -12,-7 -11,-14 C-11,-20 -10,-24 -6,-24 C-1,-24 0,-18 3,-13 C9,-15 16,-18 21,-16 C26,-13 25,-7 19,-5 C14,-3 13,-1 14,5 C16,14 8,20 -3,20 C-12,20 -17,16 -17,8Z" fill="url(#${id}hand)" stroke="var(--m-highlight)" stroke-width="1.2" stroke-opacity=".7"/></g>
  <g data-extra="wave"><path d="M-11,16 C-16,6 -15,-14 -9,-19 C-3,-23 6,-22 10,-15 C13,-9 13,-3 13,2 C18,-4 24,-4 25,1 C25,7 17,12 12,18 C6,24 -6,24 -11,16Z" fill="url(#${id}hand)" stroke="var(--m-highlight)" stroke-width="1.2" stroke-opacity=".7"/></g>
</g>`;
const frontMarkup = id => `
<g data-extra="paws"><rect data-paw x="-10" y="-9" width="20" height="17" rx="8.5" fill="url(#${id}light)"/><rect data-paw x="-10" y="-9" width="20" height="17" rx="8.5" fill="url(#${id}light)"/></g>
<g data-extra="orbs">${['light', 'dark', 'rim'].map(c => `<circle data-orb fill="url(#${id}${c})"/>`).join('')}</g>
<g data-extra="camera"><rect x="-13" y="-24" width="26" height="12" rx="4" fill="var(--m-dark)"/><rect x="-34" y="-17" width="68" height="42" rx="9" fill="var(--m-highlight)" stroke="var(--m-dark)" stroke-width="3"/><circle cy="4" r="14" fill="var(--m-dark)"/><circle cy="4" r="8.5" fill="var(--m-light)"/><circle cx="-3" cy="1" r="2.6" fill="var(--m-highlight)"/><circle cx="25" cy="-8" r="3" fill="var(--m-dark)"/></g>
<g data-extra="flash"><path d="M0,-46 L9,-10 L46,0 L9,10 L0,46 L-9,10 L-46,0 L-9,-10Z" fill="var(--m-highlight)" stroke="var(--m-light)" stroke-width="2" stroke-linejoin="round"/></g>
<g data-extra="plane"><path d="${PLANE}" fill="var(--m-dark)" stroke="var(--m-highlight)" stroke-width="1.6" stroke-linejoin="round" paint-order="stroke"/></g>
<g data-extra="zzz" fill="var(--m-dark)" font-family="Lato, sans-serif" font-weight="900" text-anchor="middle">${range(3, () => '<text data-z>z</text>')}</g>
<g data-extra="confetti">${range(34, i => `<rect data-bit x="-3" y="-5" width="6" height="${i % 3 ? 10 : 6}" rx="${i % 3 ? 1.5 : 3}" fill="${i % 5 === 4 ? '#ec2127' : `var(--m-${COLORS[i % 4]})`}"/>`)}</g>`;

/* ---------- Mount ---------- */
export function mountMyriad(bar, config, { onState = () => {}, onGameOver = () => {}, calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, start = 'resting', backdrop } = {}) {
  const id = `myriad${mounts++}-`;
  const layer = z => {
    const el = document.createElement('div');
    el.dataset.myriad = '';
    el.ariaHidden = 'true';
    el.style.cssText = `position:absolute;pointer-events:none;z-index:${z}`;
    return el;
  };
  const svg = markup => `<svg width="100%" height="100%" style="position:absolute;inset:0;overflow:visible">${markup}</svg>`;
  const [back, front] = [layer(0), layer(2)];
  back.innerHTML = '<div data-glow style="position:absolute;inset:0;opacity:0"></div>' + '<div data-lights style="position:absolute;overflow:clip">' + '<div data-light style="position:absolute;left:0;top:0;border-radius:50%"></div>'.repeat(SPOTS) + '</div>' + svg(backMarkup(id));
  front.innerHTML = svg(frontMarkup(id));
  const before = bar.getAttribute('style');
  Object.assign(bar.style, { boxShadow: 'none', position: 'relative', zIndex: 1 });
  // The game's own row and the area to play on, in front of the drawn grid.
  const panel = document.createElement('div');
  panel.className = 'game';
  panel.hidden = true;
  panel.innerHTML = `<div class="game-row"><p><b data-score></b><span data-hint></span></p><button type="button" data-exit hidden></button><button type="button" data-switch>Switch game</button></div><div class="game-board" role="application" tabindex="0"></div><p class="sr" role="status" data-said></p>`;
  bar.before(back, panel);
  bar.after(front);

  const one = s => back.querySelector(s) ?? front.querySelector(s);
  const all = s => [...back.querySelectorAll(s), ...front.querySelectorAll(s)];
  const [glow, blob, faceLayer, eyes, mouth, plate, clip, planeBack, lightBox] = ['[data-glow]', '[data-part=blob]', '[data-part=face]', '[data-eyes]', '[data-mouth]', '[data-plate]', '[data-clip]', '[data-plane-back]', '[data-lights]'].map(one);
  const [scoreText, hint, exit, change, board, said] = ['[data-score]', '[data-hint]', '[data-exit]', '[data-switch]', '.game-board', '[data-said]'].map(s => panel.querySelector(s));
  const [lights, outlines, minis, dots, paws, orbs, zs, bits] = ['[data-light]', '[data-outline]', '[data-mini]', '[data-dot]', '[data-paw]', '[data-orb]', '[data-z]', '[data-bit]'].map(all);
  const extra = Object.fromEntries(EXTRAS.map(key => [key, one(`[data-extra=${key}]`)]));

  let state = start, t = 0, clock = 0;       // seconds in this state, seconds since mounting
  let beside, pinned;                            // the greeting to stand next to, a face chosen by hand
  let busy = false, nextIdle = 0, poked = -Infinity;    // is the bar in use, which idle act is next, when it was last clicked
  let face = null, nextFace = null, swap = 1;    // swap runs 0 to 1, the face changes while the eyes are shut
  let blink = 0, blinkAt = 2;
  let still = calm(), raf = 0, last = 0;
  let from = REST, after;                        // where the blob was when this state began, what follows a sink
  const now = { ...REST, glow: start === 'waiting' ? 0 : REST.glow }, speed = {};           // where every value is, and how fast it is moving
  const spots = Array.from({ length: SPOTS }, () => [0, 0, 0]);

  const behind = backdrop && mountBackdrop(backdrop, bar, { mode: backdropMode(start), calm });

  function setConfig(next) {
    config = withDefaults(next);
    behind?.setConfig(config);
    for (const el of [back, front, bar])
      for (const [key, value] of Object.entries(config.colors)) el.style.setProperty(`--m-${key}`, value);
    const k = MAX.spread(config.spread);
    glow.style.boxShadow = `0 0 ${40 * k}px color-mix(in srgb, var(--m-glow1) 95%, transparent), 0 0 ${20 * k}px color-mix(in srgb, var(--m-glow2) 72%, transparent)`;
    for (const el of lights) {
      el.style.width = `${300 * k}px`;
      el.style.height = `${150 * k}px`;
      el.style.margin = `${-75 * k}px ${-150 * k}px`;
      el.style.background = `radial-gradient(closest-side, ${[[2, 85, 0], [2, 50, 18], [1, 42, 38], [1, 16, 64], [1, 4, 84], [1, 0, 100]].map(([n, mix, at]) => `color-mix(in srgb, var(--m-glow${n}) ${mix}%, transparent) ${at}%`)})`;
    }
    if (!config.voice && STATES[state].voice) setState('resting');
  }

  function setState(name, options = {}) {
    if (name === 'hi' && busy) { // too late to greet, someone is already using the bar
      if (state !== 'waiting') return;
      name = 'resting';
    }
    if (!STATES[name]) throw new Error(`Unknown state: ${name}`);
    if (STATES[name].voice && !config.voice) name = 'resting';
    if (options.beside) beside = options.beside;
    if (name === state && !STATES[name].length) return; // already looping
    after = undefined;
    if (STATES[name].voice && playing()) [name, after] = ['sink', name]; // go home first instead of flying across the greeting
    state = name;
    if (GAMES.includes(name)) deal('demo');
    else if (mode !== 'demo') leave();
    behind?.setMode(backdropMode(name), name === 'waiting');
    t = 0;
    from = { ...now };
    if (name === 'hi' && bar.offsetWidth) { // appears next to the greeting instead of flying there
      const { spot } = measure();
      Object.assign(now, { x: spot.x, y: spot.y, scale: 0 });
      for (const key in speed) speed[key] = 0;
    }
    if (calm()) [back, front].forEach(el => el.animate([{ opacity: 0 }, { opacity: 1 }], 250));
    onState(name);
  }

  // Out for fun or to answer, so an interruption sends it home.
  const playing = () => state === 'hi' || !['Bar', 'Working'].includes(STATES[state].group);

  /* The games. 'demo' plays by itself, 'ready' waits for someone, 'play' is theirs, 'over' shows the result. */
  let game, mode = 'demo', since = 0, best = 0, record = false, ripple = null;
  const touch = matchMedia('(pointer: coarse)').matches;
  const store = key => { try { return localStorage[key]; } catch { return 0; } }; // blocked storage only loses the best score
  const inGame = () => GAMES.includes(state);

  function deal(next) {
    mode = next;
    since = 0;
    ripple = null;
    game = RULES[state].start(Math.random);
    best = Number(store(`myriad-best-${state}`)) || 0;
    if (next === 'demo') record = false;
    tell();
  }
  function tell() {
    const how = state === 'dotrun' ? (touch ? 'Swipe to steer' : 'Arrow keys, or swipe') : (touch ? 'Drag to move your bat' : 'Up and down, or the mouse');
    scoreText.textContent = mode === 'over' ? `Round over: ${game.score}` : mode === 'play' ? `Score ${game.score}` : touch ? 'Tap to play' : 'Your turn to play';
    hint.textContent = mode === 'over' && record ? 'New best!' : mode === 'demo' || mode === 'ready' ? how : `Best ${best}`;
    board.ariaLabel = `${STATES[state].label}. ${how} to play, Escape to stop.`;
  }
  // Someone took over. A key pressed just as a round ends must not start the next one.
  function take() {
    if (!inGame() || (mode === 'over' && since < 0.5)) return false;
    if (mode !== 'play') deal('play');
    return true;
  }
  function endRound() {
    mode = 'over';
    since = 0;
    if (game.score > best) {
      best = game.score;
      record = true;
      try { localStorage[`myriad-best-${state}`] = best; } catch { /* see store */ }
    }
    tell();
    said.textContent = `${scoreText.textContent}. ${hint.textContent}`;
  }
  // Hands the screen back, so Myriad can carry on with whatever comes next.
  function leave() {
    const result = { record };
    exit.hidden = true;
    if (inGame()) deal('demo'); else mode = 'demo';
    if (inGame()) onGameOver(result);
  }
  function play(dt) {
    since += dt;
    const was = game.score, pop = game.pop;
    if (mode === 'demo' || mode === 'play') RULES[state].move(game, dt, mode === 'demo', Math.random);
    if (game.pop !== pop) ripple = { at: game.pop, age: 0 };
    if (ripple) ripple.age += dt;
    if (mode === 'play' && game.score !== was) tell();
    if (game.over && mode === 'demo') deal('demo');
    if (game.over && mode === 'play') endRound();
    if (mode === 'over' && since > (exit.hidden ? 5 : 1.8) || mode === 'ready' && since > 8) leave();
  }

  // Keys work without clicking the grid first, unless someone is writing.
  const KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' };
  const writing = el => el.matches?.('input, textarea, select, [contenteditable]') && !el.readOnly;
  function onKey(e) {
    if (!inGame() || !bar.offsetWidth || e.ctrlKey || e.metaKey || e.altKey || writing(e.target)) return;
    const way = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (e.type === 'keyup') { if (way && state === 'pingpong' && game.hold === WAYS[way][1]) game.hold = 0; return; }
    if (e.key === 'Escape' && mode !== 'demo') return leave();
    if (!way || (state === 'pingpong' && !WAYS[way][1])) return;
    e.preventDefault(); // no scrolling while playing
    if (e.repeat && mode !== 'play' || !take()) return;
    if (state === 'dotrun') turn(game, WAYS[way]); else game.hold = WAYS[way][1];
  }
  let grip; // where the finger or mouse button went down
  const cellAt = e => { const box = board.getBoundingClientRect(); return [(e.clientX - box.x) / PANEL.cell - 0.5, (e.clientY - box.y) / PANEL.cell - 0.5]; };
  board.addEventListener('pointerdown', e => {
    if (!take()) return;
    board.setPointerCapture(e.pointerId);
    grip = { x: e.clientX, y: e.clientY, swiped: false };
    if (state === 'pingpong') game.aim = cellAt(e)[1];
  });
  board.addEventListener('pointermove', e => {
    if (mode !== 'play') return;
    if (state === 'pingpong') { if (grip || e.pointerType === 'mouse') game.aim = cellAt(e)[1]; return; }
    if (!grip) return;
    const dx = e.clientX - grip.x, dy = e.clientY - grip.y;
    if (max(abs(dx), abs(dy)) < 14) return;
    turn(game, abs(dx) > abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]);
    grip = { x: e.clientX, y: e.clientY, swiped: true };
  });
  board.addEventListener('pointerup', e => {
    if (grip && !grip.swiped && state === 'dotrun' && mode === 'play') { // a tap turns toward the spot
      const [x, y] = cellAt(e), [hx, hy] = game.body[0];
      turn(game, game.way[0] ? [0, Math.sign(y - hy) || 1] : [Math.sign(x - hx) || 1, 0]);
    }
    grip = null;
  });
  board.addEventListener('pointercancel', () => { grip = null; });
  change.addEventListener('click', () => {
    setState(GAMES[(GAMES.indexOf(state) + 1) % GAMES.length]);
    deal('ready');
  });
  exit.addEventListener('click', leave);
  addEventListener('keydown', onKey);
  addEventListener('keyup', onKey);

  // The bar in use means no surprises: anything playful sinks back inside.
  function setBusy(on) {
    if (on === busy) return;
    busy = on;
    if (on && state === 'waiting') setState('resting');
    if (state === 'resting') t = 0; // the wait for the next idle act starts over
    if (on && playing()) setState('sink');
  }

  // Sizes on screen, and the free place left of the greeting's text.
  function measure() {
    const w = bar.offsetWidth, h = bar.offsetHeight, box = bar.getBoundingClientRect();
    const size = max(30, min(MAX.size(config.size), w * 0.36, (box.top + scrollY) / 1.35)); // fits narrow bars and short windows
    const c = { w, h, size, box, from, grid: -(PANEL.gap + SIZE * PANEL.cell / 2) / size, out: MAX.pop(config.pop), spot: { x: 0.5, y: MAX.pop(config.pop), scale: 0.7 } };
    if (beside?.offsetWidth) {
      const lines = [...beside.children].map(line => {
        const range = document.createRange();
        range.selectNodeContents(line);
        return range.getBoundingClientRect();
      });
      const left = min(...lines.map(r => r.left)), { top } = lines[0], height = lines.at(-1).bottom - top, d = clamp(left - 34, 40, height);
      c.spot = { x: (left - 16 - d / 2 - box.left) / w, y: (top + height / 2 - box.top) / size, scale: d / size };
    }
    return c;
  }

  // A spring that carries its speed over, so a new target never causes a jump.
  function spring(key, to, dt, stiffness, damping) {
    const v = speed[key] = (speed[key] ?? 0) + ((to - now[key]) * stiffness * stiffness - (speed[key] ?? 0) * 2 * damping * stiffness) * dt;
    now[key] += v * dt;
  }

  function frame(time) {
    raf = requestAnimationFrame(frame);
    const real = min(0.05, (time - last) / 1000 || 0);
    last = time;
    const shown = bar.offsetWidth > 0;
    back.style.display = front.style.display = shown ? '' : 'none';
    if (!shown) return;
    still = calm();
    const dt = real * MAX.speed(config.speed);
    t += dt;
    if (!still) clock += dt;
    if (STATES[state].length && t >= STATES[state].length) setState(after ?? STATES[state].next);
    if (state === 'resting' && t > IDLE_WAIT && config.idle && !busy && !still) setState(IDLE[nextIdle++ % IDLE.length]);

    if (inGame() && (!still || mode !== 'demo')) play(real);
    const c = measure();
    const jolt = poke((time - poked) / 1000);
    const to = pose(state, still ? STATES[state].still ?? (STATES[state].length ? STATES[state].length * 0.7 : 1) : t, c);
    if (still) to.confetti = 0;

    if (still) for (const key in REST) { now[key] = to[key]; speed[key] = 0; }
    else {
      const steps = Math.ceil(dt * 120) || 1;
      for (let n = 0; n < steps; n++) for (const key in REST) {
        const body = 'x y scale sx sy rot'.includes(key), faceKey = key.startsWith('face');
        spring(key, to[key], dt / steps, body ? 20 : faceKey ? 13 : 16, body ? (state === 'sink' ? 1 : MAX.bounce(config.bounce)) : faceKey ? 0.75 : 1);
      }
    }
    // A finished spin lands on the same angle, so start the next move from there instead of unwinding.
    if (state !== 'celebrate') now.rot -= round(now.rot / 360) * 360;
    spots.forEach((spot, i) => {
      const goal = to.lights[i] ?? [spot[0], spot[1], 0];
      if (spot[2] < 0.02) [spot[0], spot[1]] = goal; // a light that is off starts where it is needed
      spot.forEach((v, n) => spot[n] = still ? goal[n] : v + (goal[n] - v) * (1 - Math.exp(-dt * 16)));
    });
    draw(c, to.face && (jolt?.face ?? pinned ?? to.face), dt, still ? null : jolt);
  }

  function draw(c, wanted, dt, jolt) {
    const { w, h, size } = c;
    jolt ??= { x: 0, y: 0, sx: 1, sy: 1, rot: 0, glow: 0 };
    for (const el of [back, front]) Object.assign(el.style, { left: `${bar.offsetLeft}px`, top: `${bar.offsetTop}px`, width: `${w}px`, height: `${h}px` });
    clip.setAttribute('height', 2000 + h / 2);
    const move = (el, x, y, k = 1, rot = 0, ky = k) => el.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rot.toFixed(2)}) scale(${k.toFixed(4)} ${ky.toFixed(4)})`);

    /* Glow */
    glow.style.borderRadius = getComputedStyle(bar).borderRadius;
    glow.style.opacity = clamp((now.glow + jolt.glow) * MAX.glow(config.glow) * 0.55);
    // The lights may spill past the bar but never past the window, which would add scrollbars.
    const page = document.documentElement;
    const [left, right, below] = [c.box.left, page.clientWidth - c.box.right, page.clientHeight - c.box.bottom].map(v => clamp(v, 0, 240));
    lightBox.style.inset = `-240px ${-right}px ${-below}px ${-left}px`;
    lights.forEach((el, i) => {
      const [x, y, strength] = spots[i];
      el.style.transform = `translate(${x + left}px, ${y + 240}px)`;
      el.style.opacity = clamp(strength * MAX.glow(config.glow) * 0.8);
    });

    /* Blob */
    const x = now.x * w + jolt.x * size, y = (now.y + jolt.y) * size, rot = now.rot + jolt.rot, unit = size / 150;
    const kx = max(0, now.scale * now.sx * jolt.sx) * unit, ky = max(0, now.scale * now.sy * jolt.sy) * unit;
    const shown = y < h / 2 + size && now.scale > 0.03;
    blob.style.display = faceLayer.style.display = shown ? '' : 'none';
    move(blob, x, y, kx, rot, ky);
    const d = outline(clock * 1.4, MAX.wobble(config.wobble));
    outlines.forEach(el => el.setAttribute('d', d));
    move(plate, now.faceX * 3, now.faceY * 2, 1 + 0.02 * sin(clock * 1.7), 3 * sin(clock * 0.9));

    /* Face: its own layer, slides across the blob */
    if (wanted && wanted !== nextFace) { nextFace = wanted; swap = 0; }
    swap = still ? 1 : min(1, swap + dt / 0.2);
    if (nextFace !== face && swap >= 0.5) { face = nextFace; [eyes.innerHTML, mouth.innerHTML] = FACES[face]; }
    if (!still && clock > blinkAt) { blink = 1; blinkAt = clock + 1.8 + 2.5 * abs(sin(clock * 91)); }
    blink = still ? 0 : max(0, blink - dt / 0.16);
    const shut = min(abs(swap * 2 - 1), abs(blink * 2 - 1));
    const a = rot * PI / 180, fx = now.faceX * 11 * kx, fy = now.faceY * 9 * ky;
    move(faceLayer, x + fx * cos(a) - fy * sin(a), y + fx * sin(a) + fy * cos(a), kx, rot + now.faceRot, ky);
    eyes.setAttribute('transform', `translate(0 ${(-4 * (1 - shut)).toFixed(2)}) scale(1 ${max(0.08, shut).toFixed(3)})`);
    mouth.setAttribute('transform', `translate(-7 12) scale(1 ${max(0.05, now.mouth * abs(swap * 2 - 1)).toFixed(3)}) translate(7 -12)`);

    /* Extras. Hidden once they have faded, so nothing is left behind. */
    for (const key of EXTRAS) {
      extra[key].style.display = now[key] > 0.02 ? '' : 'none';
      extra[key].style.opacity = clamp(now[key]);
    }
    planeBack.style.display = 'none';
    const on = key => now[key] > 0.02;
    if (on('hand')) {
      const hx = (-27 + 2 * sin(clock * 2)) * kx, hy = (41 + 40 * (1 - now.hand)) * ky;
      move(extra.hand, x + hx * cos(a) - hy * sin(a), y + hx * sin(a) + hy * cos(a), kx, rot + 5 * sin(clock * 2.6), ky);
    }
    if (on('wave')) move(extra.wave, x - 66 * kx, y + (-34 + 30 * (1 - now.wave)) * ky, kx * 0.95, -22 + 24 * sin(clock * 11), ky * 0.95);
    if (on('camera')) move(extra.camera, x + now.faceX * 11 * kx, y + (6 + 50 * (1 - now.camera)) * ky, kx, rot, ky);
    if (on('flash')) move(extra.flash, x + size * 0.2 + now.faceX * 8 * kx, y - size * 0.16, size / 110 * now.flash, 20);
    if (on('parasol')) move(extra.parasol, x + size * 0.4, y - size * (0.02 - 0.5 * (1 - now.parasol)), unit * 0.95, 16);
    if (on('paws')) paws.forEach((el, i) => move(el, x + (i ? 1 : -1) * size * 0.3, 1 + 14 * (1 - now.paws), size / 120));
    if (on('orbs')) orbs.forEach((el, i) => {
      const turn = clock * 3 + i * TAU / 3;
      el.setAttribute('r', size * 0.085);
      move(el, x + cos(turn) * size * 0.56, y - size * 0.32 - abs(sin(turn)) * size * (sin(turn) < 0 ? 0.52 : 0.3), now.orbs);
    });
    if (on('minis')) minis.forEach((el, i) =>
      move(el, w / 2 + (i - 1.5) * miniGap(c) * now.spread + jolt.x * size * (i % 2 ? 1 : -1), jolt.y * size + (c.out + 0.2) * size - abs(sin(clock * 3 + i * 1.1)) * size * 0.16 * now.spread, now.minis * size * (0.7 - 0.24 * now.spread) / 100, 6 * sin(clock * 3 + i) + jolt.rot * 2));
    panel.hidden = !inGame() || now.dots < 0.6;
    if (!panel.hidden) Object.assign(panel.style, { left: `${bar.offsetLeft + (w - min(w, PANEL.w)) / 2}px`, width: `${min(w, PANEL.w)}px`, bottom: `${bar.offsetParent.clientHeight - bar.offsetTop + PANEL.gap}px`, opacity: clamp(now.dots * 2.5 - 1.5) });
    if (on('dots')) {
      extra.dots.style.opacity = clamp(now.dots * 5);
      const lit = new Map();
      if (inGame()) for (const [col, row, k, color] of RULES[state].lit(game)) {
        const key = row * SIZE + col;
        if (k > (lit.get(key)?.[0] ?? 0.02)) lit.set(key, [k, color]);
      }
      const mid = (SIZE - 1) / 2, middle = c.grid * size;
      dots.forEach((el, i) => {
        const col = i % SIZE, row = floor(i / SIZE), dx = col - mid, dy = row - mid, away = hypot(dx, dy);
        const u = smooth(clamp(now.dots * 1.5 - away / 6.4 * 0.5)); // the middle flies first
        const bx = x + dx * size * 0.1 * Math.sqrt(1 - (dy / mid) ** 2 / 2), by = y + dy * size * 0.1 * Math.sqrt(1 - (dx / mid) ** 2 / 2); // the same dots pressed into a round blob
        const px = bx + (w / 2 + dx * PANEL.cell - bx) * u, py = by + (middle + dy * PANEL.cell - by) * u;
        const [k, color] = lit.get(i) ?? [0, 'mid'];
        const wave = ripple && inGame() ? Math.exp(-((hypot(col - ripple.at[0], row - ripple.at[1]) - ripple.age * 14) ** 2)) * clamp(1 - ripple.age / 0.7) : 0;
        el.setAttribute('fill', color === 'red' ? '#ec2127' : `var(--m-${k ? color : 'mid'})`);
        el.setAttribute('fill-opacity', (1 + (max(k, 0.2 + 0.35 * wave) - 1) * u * (mode === 'over' ? 0.8 : 1)).toFixed(3));
        move(el, px, py, 1 + ((0.55 + 0.6 * k + 0.25 * wave) - 1) * u);
      });
    }
    if (on('plane')) {
      const turn = clock * 2, px = x + cos(turn) * size * 0.72, py = y - size * 0.05 + sin(turn) * size * 0.2, k = size / 62 * (1 + 0.25 * sin(turn));
      const heading = Math.atan2(cos(turn) * 0.2, -sin(turn) * 0.72) * 180 / PI + 90;
      const behind = sin(turn) < 0; // the far half of the loop passes behind the blob
      extra.plane.style.display = behind ? 'none' : '';
      planeBack.style.display = behind ? '' : 'none';
      planeBack.style.opacity = clamp(now.plane);
      const r = heading * PI / 180, off = 9 * k;
      move(behind ? planeBack : extra.plane, px - off * cos(r) + off * sin(r), py - off * sin(r) - off * cos(r), k, heading);
    }
    if (on('zzz')) zs.forEach((el, i) => {
      const u = beat(clock + i * 0.8, 2.4);
      el.setAttribute('font-size', size * (0.13 + 0.12 * u));
      el.style.opacity = sin(u * PI);
      move(el, x + size * (0.36 + 0.2 * u + 0.04 * sin(u * 8)), y - size * (0.32 + 0.5 * u));
    });
    if (on('confetti')) bits.forEach((el, i) => {
      const u = max(0, t - 0.35), dir = -PI / 2 + ((i * 0.618) % 1 - 0.5) * 2.5, power = size * (2.2 + (i * 0.37) % 1 * 2);
      el.style.opacity = u ? clamp(2 - u * 1.1) : 0;
      move(el, x + cos(dir) * power * u * 0.8, y + sin(dir) * power * u + size * 1.9 * u * u, size / 120, u * (200 + i * 40) * (i % 2 ? 1 : -1), size / 120 * cos(u * 9 + i));
    });
  }

  // Clicking Myriad shakes it. The press is held back so the cursor stays in the bar.
  for (const el of [blob, extra.minis]) {
    el.addEventListener('mousedown', e => e.preventDefault());
    el.addEventListener('click', () => { poked = performance.now(); });
  }

  setConfig(config);
  raf = requestAnimationFrame(frame); // the browser pauses this while the page is hidden
  return {
    setState,
    setFace(name) { // any face on any movement, null goes back to the state's own face
      if (name && !FACES[name]) throw new Error(`Unknown face: ${name}`);
      pinned = name ?? undefined;
    },
    setConfig,
    setBusy,
    playing: () => inGame() && mode !== 'demo', // someone is in the middle of a game, so don't take the screen away
    offerExit(label) { exit.textContent = label; exit.hidden = false; },
    poke() { poked = performance.now(); },
    destroy() {
      cancelAnimationFrame(raf);
      behind?.destroy();
      removeEventListener('keydown', onKey);
      removeEventListener('keyup', onKey);
      panel.remove();
      back.remove();
      front.remove();
      if (before === null) bar.removeAttribute('style'); else bar.setAttribute('style', before);
    },
  };
}
