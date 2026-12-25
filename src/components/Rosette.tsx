import { useEffect, useRef } from 'react';

const WIDTH = 520;
const HEIGHT = 430;
const TAU = Math.PI * 2;
const U_COUNT = 120;
const V_COUNT = 36;
type Point = [number, number, number];

// The same five-lobed surface as the original static wireframe, in 3D.
const points: Point[] = Array.from({ length: U_COUNT * V_COUNT }, (_, i) => {
  const u = TAU * Math.floor(i / V_COUNT) / U_COUNT;
  const v = TAU * (i % V_COUNT) / V_COUNT;
  const major = 1 + .15 * Math.cos(5 * u);
  const minor = .39 + .10 * Math.cos(5 * u + v);
  const radius = major + minor * Math.cos(v);
  return [radius * Math.cos(u), radius * Math.sin(u), minor * Math.sin(v) + .22 * Math.sin(3 * u)];
});
const index = (u: number, v: number) => (u % U_COUNT) * V_COUNT + (v % V_COUNT);
const edges: [number, number][] = [];
for (let u = 0; u < U_COUNT; u++) {
  for (let v = 0; v < V_COUNT; v++) {
    if (u % 3 === 0) edges.push([index(u,v), index(u,v+1)]);
    if (v % 2 === 0) edges.push([index(u,v), index(u+1,v)]);
  }
}

const depthColours = ['#48101d', '#6b1829', '#892336', '#a83b4a', '#c15b65'];

function paint(ctx: CanvasRenderingContext2D, angle: number) {
  // Rotate the actual x/y/z coordinates, then apply perspective. The far side
  // passes behind the near side instead of tilting an already rendered image.
  const pitch = .68 + .12 * Math.sin(angle * 2);
  const yaw = -.38 + angle;
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const projected = points.map(([x,y,z]) => {
    const y1 = y * cp - z * sp;
    const z1 = y * sp + z * cp;
    const x2 = x * cy + z1 * sy;
    const z2 = -x * sy + z1 * cy;
    const perspective = 4.7 / (4.7 - z2);
    return [260 + 119 * x2 * perspective, 205 + 119 * y1 * perspective, z2];
  });
  const paths = depthColours.map(() => new Path2D());
  for (const [a,b] of edges) {
    const [x1,y1,z1] = projected[a];
    const [x2,y2,z2] = projected[b];
    const bucket = Math.max(0, Math.min(4, Math.floor(((z1+z2)/2 + 1.7) * 1.47)));
    paths[bucket].moveTo(x1,y1);
    paths[bucket].lineTo(x2,y2);
  }
  ctx.clearRect(0,0,WIDTH,HEIGHT);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // Draw distant lines first and let only the nearer ones cast a soft red glow.
  paths.forEach((path, i) => {
    ctx.shadowBlur = i >= 3 ? 6 : 0;
    ctx.shadowColor = '#940d2b';
    ctx.strokeStyle = depthColours[i];
    ctx.lineWidth = .65 + i * .13;
    ctx.stroke(path);
  });
  ctx.shadowBlur = 0;
}

export default function Rosette({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const angle = useRef(0);
  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext('2d');
    if (!element || !ctx) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    element.width = WIDTH * ratio;
    element.height = HEIGHT * ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = true;
    let frame = 0;
    let last: number | undefined;
    const stop = () => { cancelAnimationFrame(frame); frame = 0; last = undefined; };
    const tick = (time: number) => {
      frame = 0;
      if (!last) last = time;
      const delta = time - last;
      if (delta >= 30) {
        angle.current = (angle.current + Math.min(delta, 60) / 1000 * TAU / 19) % TAU;
        paint(ctx, angle.current);
        last = time;
      }
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      stop();
      paint(ctx, angle.current);
      if (!paused && !motion.matches && visible && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); });
    observer.observe(element);
    motion.addEventListener('change', start);
    document.addEventListener('visibilitychange', start);
    start();
    return () => {
      stop();
      observer.disconnect();
      motion.removeEventListener('change', start);
      document.removeEventListener('visibilitychange', start);
    };
  }, [paused]);
  return <canvas className="mesh" width={WIDTH} height={HEIGHT} ref={canvas} role="img" aria-label="Burgundy wireframe rosette rotating in three dimensions" />;
}
