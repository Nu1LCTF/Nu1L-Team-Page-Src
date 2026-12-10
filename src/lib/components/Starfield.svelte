<script lang="ts">
  /** Lightweight canvas starfield with drift + mouse parallax + occasional meteor */
  let { density = 160 }: { density?: number } = $props();
  let canvas: HTMLCanvasElement;

  $effect(() => {
    if (typeof window === 'undefined' || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, dpr = Math.min(2, window.devicePixelRatio || 1);
    let stars: { x: number; y: number; z: number; r: number; tw: number; ph: number }[] = [];
    let meteor: { x: number; y: number; vx: number; vy: number; life: number } | null = null;
    let mx = 0, my = 0, tx = 0, ty = 0;
    let raf = 0, visible = true, nextMeteor = 3000;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((density * w * h) / (1440 * 900));
      stars = Array.from({ length: Math.max(60, n) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: 0.3 + Math.random() * 0.7,
        r: 0.4 + Math.random() * 1.3,
        tw: 0.5 + Math.random() * 2,
        ph: Math.random() * Math.PI * 2
      }));
    }

    function draw(t: number) {
      ctx!.clearRect(0, 0, w, h);
      mx += (tx - mx) * 0.04;
      my += (ty - my) * 0.04;
      for (const s of stars) {
        const a = reduced ? 0.7 : 0.35 + 0.45 * Math.sin(t * 0.001 * s.tw + s.ph);
        const px = s.x + mx * s.z * 26;
        const py = s.y + my * s.z * 18;
        ctx!.beginPath();
        ctx!.arc(px, py, s.r * s.z, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${180 + s.z * 60}, ${200 + s.z * 40}, 255, ${a * s.z})`;
        ctx!.fill();
      }
      if (!reduced) {
        nextMeteor -= 16;
        if (!meteor && nextMeteor <= 0) {
          meteor = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.3, vx: 5 + Math.random() * 4, vy: 2.4 + Math.random() * 2, life: 1 };
          nextMeteor = 6000 + Math.random() * 9000;
        }
        if (meteor) {
          meteor.x += meteor.vx; meteor.y += meteor.vy; meteor.life -= 0.012;
          const grad = ctx!.createLinearGradient(meteor.x, meteor.y, meteor.x - meteor.vx * 14, meteor.y - meteor.vy * 14);
          grad.addColorStop(0, `rgba(160, 210, 255, ${Math.max(0, meteor.life)})`);
          grad.addColorStop(1, 'rgba(160, 210, 255, 0)');
          ctx!.strokeStyle = grad;
          ctx!.lineWidth = 1.4;
          ctx!.beginPath();
          ctx!.moveTo(meteor.x, meteor.y);
          ctx!.lineTo(meteor.x - meteor.vx * 14, meteor.y - meteor.vy * 14);
          ctx!.stroke();
          if (meteor.life <= 0 || meteor.x > w + 60 || meteor.y > h + 60) meteor = null;
        }
      }
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    }

    function onMouse(e: MouseEvent) {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }

    resize();
    if (reduced) draw(0);
    else raf = requestAnimationFrame(draw);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduced) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
    });
    io.observe(canvas);
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouse, { passive: true });
    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (visible && !reduced) raf = requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
      document.removeEventListener('visibilitychange', onVis);
    };
  });
</script>

<canvas bind:this={canvas} aria-hidden="true"></canvas>

<style>
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
</style>