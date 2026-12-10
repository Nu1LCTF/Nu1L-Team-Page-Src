<script lang="ts">
  import { onMount } from 'svelte';

  /**
   * Procedural, pure-frontend space background (replaces video assets).
   * variant 'nebula': twinkling starfield + drifting single-hue alpha clouds.
   * variant 'globe': rotating wireframe sphere drawn with stroke-only line art.
   * Theme-aware: re-reads CSS tokens when data-theme changes.
   */
  let {
    variant = 'nebula',
    spin = 1,
    hue = '--ice',
    density = 1
  }: { variant?: 'nebula' | 'globe'; spin?: number; hue?: string; density?: number } = $props();

  let canvas: HTMLCanvasElement;

  onMount(() => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const rgb = (hex: string): [number, number, number] => {
      const h = hex.trim().replace('#', '');
      const v = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
      const n = parseInt(v, 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    };
    let pal: Record<string, [number, number, number]> = {};
    const readPal = () => {
      const cs = getComputedStyle(document.documentElement);
      for (const k of ['--blue', '--ice', '--teal', '--violet', '--ink']) {
        pal[k] = rgb(cs.getPropertyValue(k) || '#66ffc2');
      }
    };
    readPal();
    const mo = new MutationObserver(readPal);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    let W = 0, H = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    type Star = { x: number; y: number; r: number; p: number; s: number };
    type Cloud = { h: string; x: number; y: number; r: number; p: number; v: number };
    let stars: Star[] = [];
    let clouds: Cloud[] = [];
    const seed = () => {
      const n = Math.round((W * H) / 9000 * density);
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.3 + 0.3,
        p: Math.random() * Math.PI * 2,
        s: 0.4 + Math.random() * 1.2
      }));
      const hues = ['--blue', '--ice', '--violet'];
      clouds = Array.from({ length: 5 }, (_, i) => ({
        h: hues[i % 3],
        x: (0.12 + 0.76 * Math.random()) * W,
        y: (0.1 + 0.8 * Math.random()) * H,
        r: (0.22 + Math.random() * 0.3) * Math.max(W, H),
        p: Math.random() * Math.PI * 2,
        v: 0.05 + Math.random() * 0.08
      }));
    };

    const rgba = (k: string, a: number) => {
      const [r, g, b] = pal[k] ?? [102, 255, 194];
      return `rgba(${r},${g},${b},${a})`;
    };

    const drawNebula = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      const light = document.documentElement.dataset.theme === 'light';
      const ca = light ? 0.07 : 0.11;
      for (const c of clouds) {
        const x = c.x + Math.sin(t * c.v + c.p) * W * 0.06;
        const y = c.y + Math.cos(t * c.v * 0.8 + c.p) * H * 0.05;
        const g = ctx.createRadialGradient(x, y, 0, x, y, c.r);
        g.addColorStop(0, rgba(c.h, ca));
        g.addColorStop(0.55, rgba(c.h, ca * 0.35));
        g.addColorStop(1, rgba(c.h, 0));
        ctx.fillStyle = g;
        ctx.fillRect(x - c.r, y - c.r, c.r * 2, c.r * 2);
      }
      for (const s of stars) {
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.s + s.p));
        ctx.fillStyle = rgba(light ? '--ink' : '--ice', (light ? 0.25 : 0.7) * tw);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawGlobe = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      const R = Math.min(W, H) * 0.42;
      const cx = W / 2, cy = H / 2;
      const rot = t * 0.12 * spin;
      const tilt = 0.42;
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      const proj = (lat: number, lon: number): [number, number, number] => {
        const x0 = Math.cos(lat) * Math.cos(lon + rot);
        const z0 = Math.cos(lat) * Math.sin(lon + rot);
        const y0 = Math.sin(lat);
        const y = y0 * ct - z0 * st;
        const z = y0 * st + z0 * ct;
        return [cx + R * x0, cy + R * y, z];
      };
      const stroke = (pts: [number, number, number][]) => {
        for (let i = 0; i < pts.length - 1; i++) {
          const z = (pts[i][2] + pts[i + 1][2]) / 2;
          const a = z > 0 ? 0.14 + 0.4 * z : 0.05;
          ctx.strokeStyle = rgba(hue, a);
          ctx.lineWidth = z > 0 ? 1.1 : 0.7;
          ctx.beginPath();
          ctx.moveTo(pts[i][0], pts[i][1]);
          ctx.lineTo(pts[i + 1][0], pts[i + 1][1]);
          ctx.stroke();
        }
      };
      // latitude wireframe
      for (let la = -60; la <= 60; la += 30) {
        const lat = (la * Math.PI) / 180;
        const pts: [number, number, number][] = [];
        for (let i = 0; i <= 72; i++) pts.push(proj(lat, (i / 72) * Math.PI * 2));
        stroke(pts);
      }
      // longitude wireframe
      for (let lo = 0; lo < 180; lo += 30) {
        const lon = (lo * Math.PI) / 180;
        const pts: [number, number, number][] = [];
        for (let i = 0; i <= 72; i++) pts.push(proj(-Math.PI / 2 + (i / 72) * Math.PI, lon));
        stroke(pts);
      }
      // orbit ring (dashed line art)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.32);
      ctx.scale(1, 0.32);
      ctx.setLineDash([3, 7]);
      ctx.strokeStyle = rgba(hue, 0.3);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, R * 1.28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      // surface nodes
      for (let i = 0; i < 7; i++) {
        const lat = Math.sin(i * 12.9898) * 1.1;
        const lon = i * 2.39996;
        const [x, y, z] = proj(lat, lon);
        if (z <= 0) continue;
        ctx.fillStyle = rgba(hue, 0.35 + 0.5 * z);
        ctx.beginPath();
        ctx.arc(x, y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver((e) => (visible = e[0].isIntersecting), { threshold: 0 });
    io.observe(canvas);
    const start = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const t = (now - start) / 1000;
      if (variant === 'nebula') drawNebula(t);
      else drawGlobe(t);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (reduced) {
      // single static frame
      if (variant === 'nebula') drawNebula(1);
      else drawGlobe(1);
    } else {
      raf = requestAnimationFrame(frame);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
    };
  });
</script>

<canvas bind:this={canvas} aria-hidden="true"></canvas>

<style>
  canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
</style>