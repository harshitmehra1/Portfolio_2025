/**
 * Generative "data wave": a perspective field of points shaped by layered sine
 * waves, with a few bright signals travelling across it. Plain 2D canvas.
 *
 * It stops drawing when off screen or in a hidden tab, shows a single still
 * frame for reduced motion, and takes its colours from CSS variables.
 */

interface Signal {
  row: number;
  position: number;
  speed: number;
}

const SIGNAL_COUNT = 3;
const STILL_TIME = 6;
const TAU = Math.PI * 2;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function initParticleWave(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

  let width = 0;
  let height = 0;
  let columns = 0;
  let rows = 0;
  let time = STILL_TIME;
  let lastFrame = 0;
  let frame = 0;
  let onScreen = true;
  let pointColor = '';
  let accentColor = '';
  let strength = 1;

  // Each visit gets a slightly different wave.
  const seed = [Math.random() * TAU, Math.random() * TAU, Math.random() * TAU];

  // Pointer position in canvas pixels, eased towards its target.
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, strength: 0, target: 0 };

  const newSignal = (position: number): Signal => ({
    row: Math.floor(Math.random() * Math.max(rows, 1)),
    position,
    speed: 0.03 + Math.random() * 0.04,
  });
  let signals: Signal[] = [];

  function readColors() {
    const styles = getComputedStyle(document.documentElement);
    pointColor = styles.getPropertyValue('--viz-point').trim();
    accentColor = styles.getPropertyValue('--viz-accent').trim();
    // Dark dots on a light page need more opacity to read as clearly.
    strength = Number(styles.getPropertyValue('--viz-strength')) || 1;
  }

  function waveAt(u: number, z: number) {
    const swell = Math.sin(u * 6 + z * 3.2 + time * 0.55 + seed[0]) * 0.5;
    const ripple = Math.sin(u * 13 - z * 5 + time * 0.8 + seed[1]) * 0.2;
    const drift = Math.sin((u + z) * 4.2 - time * 0.35 + seed[2]) * 0.42;
    const envelope = 0.3 + 0.7 * Math.sin(Math.PI * u);
    return (swell + ripple + drift) * envelope;
  }

  /** Screen position of the grid point at (u across, z towards the viewer). */
  function project(u: number, z: number) {
    const wave = waveAt(u, z);
    const x = width * 0.54 + (u - 0.5) * width * mix(0.85, 1.55, z);
    let y = height * mix(0.23, 0.83, z ** 1.3) - wave * height * mix(0.05, 0.12, z);

    if (pointer.strength > 0.001) {
      const radius = Math.min(width, height) * 0.22;
      const dx = x - pointer.x;
      const dy = y - pointer.y;
      y -= Math.exp(-(dx * dx + dy * dy) / (radius * radius)) * 14 * pointer.strength;
    }

    return { x, y, wave };
  }

  function draw() {
    ctx!.clearRect(0, 0, width, height);

    // Far rows first, so nearer points sit on top.
    for (let r = 0; r < rows; r++) {
      const z = r / (rows - 1);
      const size = mix(0.8, 2, z);
      const base = new Path2D();
      const crest = new Path2D();
      const line = new Path2D();

      for (let c = 0; c < columns; c++) {
        const { x, y, wave } = project(c / (columns - 1), z);
        if (c === 0) line.moveTo(x, y);
        else line.lineTo(x, y);
        (wave > 0.78 ? crest : base).rect(x - size / 2, y - size / 2, size, size);
      }

      // A faint thread on every fourth row gives the field some structure.
      if (r % 4 === 0) {
        ctx!.globalAlpha = mix(0.04, 0.1, z) * strength;
        ctx!.strokeStyle = pointColor;
        ctx!.lineWidth = 1;
        ctx!.stroke(line);
      }

      ctx!.globalAlpha = Math.min(1, mix(0.14, 0.48, z) * strength);
      ctx!.fillStyle = pointColor;
      ctx!.fill(base);
      ctx!.globalAlpha = Math.min(1, mix(0.3, 0.72, z) * strength);
      ctx!.fillStyle = accentColor;
      ctx!.fill(crest);
    }

    ctx!.fillStyle = accentColor;
    for (const signal of signals) {
      const z = signal.row / (rows - 1);
      for (let tail = 0; tail < 12; tail++) {
        const u = signal.position - tail * 0.011;
        if (u < 0 || u > 1) continue;
        const { x, y } = project(u, z);
        ctx!.globalAlpha = mix(0.35, 0.75, z) * (1 - tail / 12);
        ctx!.beginPath();
        ctx!.arc(x, y, mix(0.9, 1.9, z) * (1 - tail / 18), 0, TAU);
        ctx!.fill();
      }
    }
    ctx!.globalAlpha = 1;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);

    // Fewer points on small screens.
    const compact = width < 600;
    columns = compact ? 46 : 76;
    rows = compact ? 24 : 34;
    signals = Array.from({ length: compact ? 2 : SIGNAL_COUNT }, () =>
      newSignal(Math.random()),
    );
    draw();
  }

  function tick(now: number) {
    // Clamp the step so returning to the tab does not jump the animation.
    const delta = Math.min((now - (lastFrame || now)) / 1000, 0.05);
    lastFrame = now;
    // Slow, unhurried drift.
    time += delta * 0.6;

    pointer.x += (pointer.tx - pointer.x) * 0.08;
    pointer.y += (pointer.ty - pointer.y) * 0.08;
    pointer.strength += (pointer.target - pointer.strength) * 0.05;

    signals = signals.map((signal) => {
      const position = signal.position + signal.speed * delta;
      return position > 1.1 ? newSignal(0) : { ...signal, position };
    });

    draw();
    frame = requestAnimationFrame(tick);
  }

  /** Start or stop the loop to match visibility and motion preference. */
  function update() {
    const shouldRun = onScreen && !document.hidden && !reducedMotion.matches;
    if (shouldRun && !frame) {
      lastFrame = 0;
      frame = requestAnimationFrame(tick);
    } else if (!shouldRun && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  window.addEventListener(
    'pointermove',
    (event) => {
      if (!finePointer.matches || reducedMotion.matches || !onScreen) return;
      const rect = canvas.getBoundingClientRect();
      pointer.tx = event.clientX - rect.left;
      pointer.ty = event.clientY - rect.top;
      const inside =
        pointer.tx >= 0 && pointer.tx <= width && pointer.ty >= 0 && pointer.ty <= height;
      // Jump to the entry point rather than sweeping in from a stale position.
      if (inside && pointer.strength < 0.02) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.target = inside ? 1 : 0;
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', () => (pointer.target = 0));

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  }).observe(canvas);
  document.addEventListener('visibilitychange', update);
  reducedMotion.addEventListener('change', () => {
    pointer.strength = pointer.target = 0;
    update();
    draw();
  });
  window.addEventListener('themechange', () => {
    readColors();
    draw();
  });

  readColors();
  resize();
  update();
}
