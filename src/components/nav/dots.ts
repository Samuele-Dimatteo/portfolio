import { useEffect, useRef } from 'react';

type Draw = (now: number, dt: number) => void;

const mouse = { x: -1e4, y: -1e4 };
let tracking = false;

function trackPointer() {
  if (tracking) return;
  tracking = true;
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  document.documentElement.addEventListener('pointerleave', () => {
    mouse.x = mouse.y = -1e4;
  });
}

const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp = (k: number) => Math.max(0, Math.min(1, k));
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const hidden = (el: Element) => el.closest('[inert]') !== null || el.getClientRects().length === 0;

export function useDots<T extends HTMLElement>(setup: (el: T, canvas: HTMLCanvasElement) => Promise<Draw> | Draw) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    trackPointer();
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    let frame = 0;
    let stopped = false;
    void Promise.resolve(setup(el, canvas)).then((draw) => {
      if (stopped) return;
      el.append(canvas);
      el.dataset.dots = '';
      let last: number | undefined;
      let painted = '';
      const loop = (ms: number) => {
        frame = requestAnimationFrame(loop);
        const now = ms / 1000;
        if (last !== undefined && now - last < 1 / 32) return;
        const dt = Math.min(now - (last ?? now), 1 / 30);
        last = now;
        if (hidden(el)) return;
        const look = still() ? getComputedStyle(el).color : '';
        if (look && look === painted) return;
        painted = look;
        draw(now, dt);
      };
      frame = requestAnimationFrame(loop);
    });
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      canvas.remove();
      delete el.dataset.dots;
    };
  }, []);
  return ref;
}

export async function wordmark(el: HTMLElement, canvas: HTMLCanvasElement, size: number, intro: boolean): Promise<Draw> {
  const text = el.textContent ?? '';
  const font = `800 ${size}px ${getComputedStyle(el).fontFamily.split(',')[0]}`;
  await document.fonts.load(font);
  const ctx = canvas.getContext('2d')!;
  ctx.font = font;
  const line = size * 1.15;
  const step = Math.max(1.25, size / 48);
  const pad = Math.ceil(size * 0.6);
  const dpr = devicePixelRatio || 1;
  const textWidth = Math.ceil(ctx.measureText(text).width);
  const capital = ctx.measureText('S').actualBoundingBoxAscent;
  const w = textWidth + pad * 2;
  const h = Math.ceil(line) + pad * 2;
  const ends = [...text].map((_, i) => pad + ctx.measureText(text.slice(0, i + 1)).width);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.cssText = `position:absolute;left:${-pad}px;top:calc(50% - ${h / 2}px);width:${w}px;height:${h}px;max-width:none;pointer-events:none`;
  el.style.width = `${textWidth}px`;

  const off = new OffscreenCanvas(w * 4, h * 4);
  const o = off.getContext('2d')!;
  o.scale(4, 4);
  o.font = font;
  o.fillText(text, pad, (h + capital) / 2);
  const data = o.getImageData(0, 0, w * 4, h * 4).data;
  const dots: { x: number; y: number; boost: number; r: number; phase: number; fx: number; fy: number; amp: number; delay: number }[] = [];
  for (let y = step / 2; y < h; y += step)
    for (let x = step / 2; x < w; x += step) {
      if (data[((y * 4) | 0) * w * 16 + ((x * 4) | 0) * 4 + 3]! <= 128) continue;
      dots.push({
        x,
        y,
        boost: 0,
        r: step * 0.5 * rand(1.05, 1.55),
        phase: rand(0, Math.PI * 2),
        fx: rand(5, 11),
        fy: rand(5, 11),
        amp: line * 0.017 * rand(0.6, 1.4),
        delay: 0.1 * ends.findIndex((end) => x < end) + rand(0, 0.05),
      });
    }

  let start: number | undefined;
  return (now, dt) => {
    start ??= intro ? now : now - 10;
    const age = now - start;
    const box = canvas.getBoundingClientRect();
    const mx = mouse.x - box.left;
    const my = mouse.y - box.top;
    const hover = mx > 0 && mx < w && my > 0 && my < h;
    const moving = !still();
    const style = getComputedStyle(el);
    const plain = new Path2D();
    const tinted = new Path2D();
    for (const p of dots) {
      let { x, y, r } = p;
      let path = plain;
      if (moving) {
        const target = hover ? smooth(clamp(1 - Math.hypot(p.x - mx, p.y - my) / line)) : 0;
        p.boost += (target - p.boost) * (1 - Math.exp(-10 * dt));
        x += p.amp * Math.sin(now * p.fx + p.phase);
        y += p.amp * Math.cos(now * p.fy + p.phase);
        if (p.boost > 0.2 + p.phase / 20) path = tinted;
        const t = age - p.delay;
        r *= t <= 0 ? 0 : t < 0.4 ? 2.6 * smooth(t / 0.4) : 1 + 1.6 * (1 - smooth(Math.min(1, (t - 0.4) / 0.45)));
      }
      path.moveTo(x + r, y);
      path.arc(x, y, r, 0, 7);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = style.color;
    ctx.fill(plain);
    ctx.fillStyle = style.caretColor;
    ctx.fill(tinted);
  };
}

const R = 32;
const bulge = (off: number, height: number) =>
  R + height * (Math.exp(-(Math.abs(off / 0.55) ** 1.6)) - (0.07 * (1 - Math.cos(off))) / 2);

export function drop(el: HTMLElement, canvas: HTMLCanvasElement): Draw {
  const scale = devicePixelRatio || 1;
  canvas.width = canvas.height = 144 * scale;
  canvas.style.cssText = 'position:absolute;left:-40px;top:-40px;width:144px;height:144px;max-width:none;pointer-events:none';
  const ctx = canvas.getContext('2d')!;
  const dot = () => ({ r: rand(0.6, 0.95), phase: rand(0, 6.28), fx: rand(5, 11), fy: rand(5, 11), amp: rand(0.2, 0.5) });
  const reach = R + 22;
  const count = Math.round(1700 * (reach / R) ** 2);
  const disc = Array.from({ length: count }, (_, i) => {
    const d = reach * Math.sqrt((i + 0.5) / count);
    const a = i * 2.39996;
    const x = d * Math.cos(a) + rand(-0.5, 0.5);
    const y = d * Math.sin(a) + rand(-0.5, 0.5);
    return { ...dot(), x, y, d: Math.hypot(x, y), angle: Math.atan2(y, x) };
  });
  const bars = [-5, 5].flatMap((offset) =>
    Array.from({ length: 150 }, () => ({ ...dot(), x: rand(-11.5, 11.5), y: rand(-1.1, 1.1) + offset })),
  );

  const paint = (color: string, points: typeof bars, now: number, moving: boolean) => {
    ctx.beginPath();
    for (const p of points) {
      const x = moving ? p.x + p.amp * Math.sin(now * p.fx + p.phase) : p.x;
      const y = moving ? p.y + p.amp * Math.cos(now * p.fy + p.phase) : p.y;
      ctx.moveTo(x + p.r, y);
      ctx.arc(x, y, p.r, 0, 7);
    }
    ctx.fillStyle = color;
    ctx.fill();
  };

  let pull = 0;
  let growth = 0;
  let aim = 0;
  let far = 0;
  return (now, dt) => {
    const moving = !still();
    const box = el.getBoundingClientRect();
    const k = box.width / 64;
    const mx = (mouse.x - box.left) / k - R;
    const my = (mouse.y - box.top) / k - R;
    const d = Math.hypot(mx, my);
    const goal = moving ? smooth(clamp((120 - d) / 60)) : 0;
    if (goal > 0) {
      const turn = Math.atan2(Math.sin(Math.atan2(my, mx) - aim), Math.cos(Math.atan2(my, mx) - aim));
      const ease = pull < 0.05 ? 1 : 1 - Math.exp(-12 * dt);
      aim += turn * ease;
      far += (d - far) * ease;
    }
    growth = (growth + (goal - pull) * 150 * dt) * Math.exp(-11 * dt);
    pull += growth * dt;
    const height = Math.max(0, pull) * Math.min(20, Math.max(7, far - 34));
    ctx.setTransform(scale, 0, 0, scale, 72 * scale, 72 * scale);
    ctx.clearRect(-72, -72, 144, 144);
    paint('#e29d65', disc.filter((p) => p.d <= R - 1.5 || p.d <= bulge(p.angle - aim, height)), now, moving);
    paint('#1f1f1f', bars, now, moving);
  };
}
