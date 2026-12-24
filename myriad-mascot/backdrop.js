// The faint colored light behind the myriad screen: it drifts while Myriad is idle and gathers at the prompt bar while it thinks.
const { PI, sin, cos, min, max, exp } = Math;
const TAU = PI * 2;

const MAX = {
  // Peak opacity of the strongest light. Thinking gets less because all three overlap at the bar.
  // The test checks that small grey text stays readable at full strength.
  idle: v => v * 0.26,
  think: v => v * 0.21,
  idleSpeed: v => v / 20,       // drifts per second
  thinkSpeed: v => v / 6,       // laps per second
  core: v => (1 - v) * 0.2,     // share of the light that stays solid before it fades
};
const SHARE = [1, 0.86, 0.86];  // the dark blue and red stay a little fainter than the sky blue
const HOME = [[0.88, 0.14], [0.08, 0.72], [0.86, 0.92]]; // where each light rests, in shares of the window

export const lightSize = (w, h) => max(w * 0.5, h * 0.5);
export const opacities = (config, think) =>
  SHARE.map(share => share * (MAX.idle(config.bgIdle) * (1 - think) + MAX.think(config.bgThink) * think));

// How strong a light is, from its centre (0) to its edge (1).
export function falloff(at, soft) {
  const core = MAX.core(soft), u = min(1, max(0, (at - core) / (1 - core)));
  return 1 - u * u * (3 - 2 * u);
}

// Light centres in px. think runs from 0 (drifting) to 1 (circling the bar at x, y).
export function backdropLights(think, phase, { w, h, x, y }, move) {
  return HOME.map(([hx, hy], i) => {
    const drift = TAU * phase.idle + i * 2.1, lap = TAU * (phase.think + i / 3), wide = 0.8 + move;
    const idle = [(hx + move * 0.2 * sin(drift)) * w, (hy + move * 0.2 * cos(drift)) * h];
    const near = [x + cos(lap) * min(w * 0.3, 300) * wide, y + sin(lap) * h * 0.2 * wide];
    return idle.map((v, n) => v + (near[n] - v) * think);
  });
}

// host is the screen the light sits behind. It needs its own stacking context (isolation: isolate).
export function mountBackdrop(host, bar, { mode, calm }) {
  const layer = document.createElement('div');
  layer.dataset.backdrop = '';
  layer.ariaHidden = 'true';
  layer.style.cssText = 'position:fixed;inset:0;z-index:-1;overflow:clip;pointer-events:none';
  layer.innerHTML = '<div style="position:absolute;left:0;top:0;border-radius:50%;opacity:0;will-change:transform"></div>'.repeat(3);
  host.prepend(layer);
  const lights = [...layer.children];

  let config, raf = 0, last = 0, size = 0, seen = '';
  let on = 0, gather = mode === 'think' ? 1 : 0, at; // how visible, how gathered, and the bar's centre
  let moved = true;                                 // reduced motion reads the bar's place only when the mode or the window size changes
  const phase = { idle: 0, think: 0 };

  function frame(time) {
    raf = requestAnimationFrame(frame);
    const dt = min(0.05, (time - last) / 1000 || 0);
    last = time;
    const w = layer.clientWidth, h = layer.clientHeight;
    if (!w) return; // the screen is hidden
    if (seen !== (seen = `${w} ${h}`)) moved = true;
    if (on < 0.01) gather = mode === 'think' ? 1 : 0; // nobody sees it, so start in the right place
    const still = calm(), ease = still ? 1 : 1 - exp(-dt * 4);
    on += ((mode !== 'off' && config.backdrop ? 1 : 0) - on) * ease;
    const step = still ? 1 : dt / 2; // seconds from one mode to the other
    if (mode !== 'off') gather = min(1, max(0, gather + (mode === 'think' ? step : -step))); // otherwise fades out in place
    const think = gather * gather * (3 - 2 * gather);
    if (!still) {
      phase.idle += dt * MAX.idleSpeed(config.bgIdleSpeed);
      phase.think += dt * MAX.thinkSpeed(config.bgThinkSpeed);
    }
    const box = bar.getBoundingClientRect();
    if (box.width && (!still || moved)) { // hidden in voice mode: the last place is kept
      const goal = [box.x + box.width / 2, min(h, max(0, box.y + box.height / 2))];
      at = at ? at.map((v, n) => v + (goal[n] - v) * ease) : goal;
      moved = false;
    }
    const [x, y] = at ?? [w / 2, h / 2];
    const wide = lightSize(w, h);
    if (wide !== size) {
      size = wide;
      for (const el of lights) el.style.width = el.style.height = `${size}px`;
    }
    const strength = opacities(config, think);
    backdropLights(think, phase, { w, h, x, y }, config.bgMove).forEach(([lx, ly], i) => {
      lights[i].style.transform = `translate(${lx - size / 2}px, ${ly - size / 2}px)`;
      lights[i].style.opacity = on * strength[i];
    });
  }
  raf = requestAnimationFrame(frame);

  return {
    setConfig(next) {
      config = next;
      lights.forEach((el, i) => {
        const color = config.colors[`bg${i + 1}`];
        const stops = Array.from({ length: 13 }, (_, n) => `color-mix(in srgb, ${color} ${(falloff(n / 12, config.bgSoft) * 100).toFixed(1)}%, transparent) ${(n / 0.12).toFixed(1)}%`);
        el.style.background = `radial-gradient(closest-side, ${stops})`;
      });
    },
    // clear: goes at once instead of fading.
    setMode(next, clear) {
      if (clear) {
        on = 0;
        for (const el of lights) el.style.opacity = 0;
      }
      if (next === mode) return;
      mode = next;
      moved = true;
      if (calm()) layer.animate([{ opacity: 0 }, { opacity: 1 }], 600);
    },
    destroy() {
      cancelAnimationFrame(raf);
      layer.remove();
    },
  };
}
