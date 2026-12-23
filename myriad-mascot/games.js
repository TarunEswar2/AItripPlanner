// The rules of the two waiting games, played on a 10 by 10 grid. No browser here, so they can be tested in Node.
export const SIZE = 10;
export const WAYS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const { min, max, abs, sin, sign, hypot } = Math;
const clamp = (v, lo = 0, hi = 1) => min(hi, max(lo, v));
const same = (a, b) => a[0] === b[0] && a[1] === b[1];
const step = ([x, y], way) => [(x + way[0] + SIZE) % SIZE, (y + way[1] + SIZE) % SIZE];

/* ---------- Snake: the edges lead to the other side, only biting yourself ends the round ---------- */
function feed(g, random) {
  const free = [];
  for (let x = 0; x < SIZE; x++) for (let y = 0; y < SIZE; y++) if (!g.body.some(p => same(p, [x, y]))) free.push([x, y]);
  g.food = free[Math.floor(random() * free.length)];
  if (!g.food) g.over = true; // the grid is full
}
function newSnake(random) {
  const g = { body: [[4, 5], [3, 5], [2, 5]], way: WAYS.right, turns: [], score: 0, wait: 0, k: 0, over: false };
  feed(g, random);
  return g;
}
// Two turns can wait, so a quick corner is never lost. Turning back on yourself is ignored.
export function turn(g, way) {
  const last = g.turns.at(-1) ?? g.way;
  if (last[0] * way[0] + last[1] * way[1] === 0 && g.turns.length < 2) g.turns.push(way);
}
function autopilot(g) {
  const gap = (a, b) => min(abs(a - b), SIZE - abs(a - b));
  const far = way => { const [x, y] = step(g.body[0], way); return gap(x, g.food[0]) + gap(y, g.food[1]); };
  const safe = Object.values(WAYS).filter(way => !g.body.slice(0, -1).some(p => same(p, step(g.body[0], way))));
  return safe.sort((a, b) => far(a) - far(b))[0] ?? g.way;
}
function moveSnake(g, dt, auto, random) {
  const pace = max(0.13, 0.27 - g.score * 0.008); // seconds per dot
  for (g.wait += dt; g.wait >= pace && !g.over; g.wait -= pace) {
    g.way = auto ? autopilot(g) : g.turns.shift() ?? g.way;
    const head = step(g.body[0], g.way);
    const ate = same(head, g.food);
    const rest = ate ? g.body : g.body.slice(0, -1);
    if (rest.some(p => same(p, head))) { g.over = true; break; }
    g.gone = ate ? null : g.body.at(-1);
    g.body = [head, ...rest];
    if (ate) { g.score++; g.pop = head; feed(g, random); }
  }
  g.k = g.over ? 1 : clamp(g.wait / pace);
}
const litSnake = g => [
  ...(g.gone ? [[...g.gone, 1 - g.k, 'light']] : []),
  ...g.body.map(([x, y], i) => [x, y, i ? 1 : 0.4 + 0.6 * g.k, i ? 'mid' : 'dark']),
  ...(g.food ? [[...g.food, 1, 'red']] : []),
];

/* ---------- Ping pong: 1 point for a return, 3 when the other bat misses, a miss ends the round ---------- */
const BAT = 3; // dots tall. Bats stand in the first and last column
const newPong = () => ({ x: 4.5, y: 3, vx: -5, vy: 2, speed: 5, bats: [4.5, 4.5], hold: 0, aim: null, score: 0, hits: 0, over: false });
function movePong(g, dt, auto) {
  const toward = (from, to, most) => from + clamp(to - from, -most, most);
  const lean = 0.9 * sin(g.hits * 2.4); // keeps the other bat's returns varied
  if (auto) g.bats[0] = toward(g.bats[0], g.vx < 0 ? g.y - lean : 4.5, 12 * dt);
  else if (g.hold) { g.aim = null; g.bats[0] += g.hold * 11 * dt; }
  else if (g.aim !== null) g.bats[0] = toward(g.bats[0], g.aim, 40 * dt);
  g.bats[1] = toward(g.bats[1], g.vx > 0 ? g.y - lean : 4.5, (auto ? 12 : 3.4) * dt);
  g.bats = g.bats.map(y => clamp(y, (BAT - 1) / 2, SIZE - 1 - (BAT - 1) / 2));
  g.x += g.vx * dt;
  g.y += g.vy * dt;
  if (g.y < 0 || g.y > SIZE - 1) { g.y = clamp(g.y, 0, SIZE - 1); g.vy *= -1; }
  const side = g.vx < 0 ? 0 : 1;
  const past = side ? g.x - (SIZE - 2) : 1 - g.x; // dots beyond the front of the bat
  if (past < 0) return;
  const off = g.y - g.bats[side];
  if (past < 1.2 && abs(off) < BAT / 2 + 0.45) {
    if (!side) { g.score++; g.speed = min(12, g.speed * 1.05); g.pop = [0, g.y]; }
    g.x = side ? SIZE - 2 : 1;
    g.vx = side ? -g.speed : g.speed;
    g.vy = clamp(off / (BAT / 2), -1, 1) * g.speed * 0.85;
    g.hits++;
  } else if (past > 2) {
    if (!side) { g.over = true; return; }
    g.score += 3;
    g.pop = [SIZE - 1, g.y];
    Object.assign(g, { x: 4.5, y: 4.5, vx: -g.speed, vy: sign(sin(g.hits * 9 + 1)) * g.speed * 0.4 });
  }
}
const litPong = g => {
  const out = [];
  for (const side of [0, 1]) for (let y = 0; y < SIZE; y++) out.push([side * (SIZE - 1), y, clamp(BAT / 2 + 0.5 - abs(y - g.bats[side])), side ? 'light' : 'dark']);
  for (let x = Math.floor(g.x); x <= g.x + 1; x++) for (let y = Math.floor(g.y); y <= g.y + 1; y++) if (x >= 0 && y >= 0 && x < SIZE && y < SIZE) out.push([x, y, clamp(1.15 - hypot(x - g.x, y - g.y)), 'red']);
  return out;
};

// lit: [column, row, strength, color] for every dot that is part of the game right now.
export const RULES = {
  dotrun: { start: newSnake, move: moveSnake, lit: litSnake },
  pingpong: { start: newPong, move: movePong, lit: litPong },
};
