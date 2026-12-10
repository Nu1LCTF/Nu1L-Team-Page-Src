<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import SpaceCanvas from '$lib/components/SpaceCanvas.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import { site } from '$lib/data';
  import { scrollToTarget } from '$lib/scroll';

  let { onJoin }: { onJoin: () => void } = $props();

  let hero: HTMLElement;
  let nebulaLayer: HTMLElement;
  let globeL: HTMLElement;
  let globeR: HTMLElement;
  let content: HTMLElement;
  let cue: HTMLElement;

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;

    // entrance
    if (!reduced) {
      gsap.fromTo(
        content.querySelectorAll('[data-entrance]:not(img)'),
        { y: 44, opacity: 0, filter: 'blur(10px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.3, stagger: 0.12, ease: 'power3.out', delay: 0.15 }
      );
      // logo: no inline filter (light theme uses CSS invert)
      gsap.fromTo(
        content.querySelectorAll('img[data-entrance]'),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 0.95, duration: 1.2, ease: 'power3.out', delay: 0.1 }
      );
      gsap.fromTo(cue, { opacity: 0 }, { opacity: 1, duration: 1, delay: 1.4 });
    }

    if (reduced) return;

    // scroll parallax — each procedural layer moves at its own speed
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6
      }
    });
    tl.to(nebulaLayer, { yPercent: 14, scale: 1.16, ease: 'none' }, 0)
      .to(globeL, { yPercent: -20, xPercent: -6, rotate: -5, ease: 'none' }, 0)
      .to(globeR, { yPercent: -34, xPercent: 7, rotate: 5, ease: 'none' }, 0)
      .to(content, { yPercent: -62, opacity: 0, ease: 'none' }, 0)
      .to(cue, { opacity: 0, ease: 'none' }, 0);

    // mouse parallax
    if (fine) {
      const q = (el: Element, prop: string) => gsap.quickTo(el, prop, { duration: 0.9, ease: 'power3.out' });
      const vx = q(nebulaLayer, 'x'), vy = q(nebulaLayer, 'y');
      const lx = q(globeL, 'x'), ly = q(globeL, 'y');
      const rx = q(globeR, 'x'), ry = q(globeR, 'y');
      const cx = q(content, 'x'), cy = q(content, 'y');
      const onMove = (e: MouseEvent) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        vx(nx * -10); vy(ny * -8);
        lx(nx * 26); ly(ny * 18);
        rx(nx * 34); ry(ny * 24);
        cx(nx * -8); cy(ny * -6);
      };
      window.addEventListener('mousemove', onMove, { passive: true });
      return () => window.removeEventListener('mousemove', onMove);
    }
  });
</script>

<section class="hero" bind:this={hero} id="top">
  <!-- layer 0: procedural nebula + starfield (pure frontend, no video) -->
  <div class="layer nebula-layer" bind:this={nebulaLayer}>
    <SpaceCanvas variant="nebula" />
  </div>

  <!-- layer 1: aurora (single-hue alpha blobs) -->
  <div class="aurora a1"></div>
  <div class="aurora a2"></div>
  <div class="aurora a3"></div>

  <!-- layer 2: wireframe globes (line art) -->
  <div class="globe globe-l" bind:this={globeL}>
    <SpaceCanvas variant="globe" hue="--ice" spin={1} />
  </div>
  <div class="globe globe-r" bind:this={globeR}>
    <SpaceCanvas variant="globe" hue="--violet" spin={-1} />
  </div>

  <!-- layer 3: grid -->
  <div class="grid-overlay" aria-hidden="true"></div>

  <!-- layer 3.5: CRT scanlines + roaming scan band -->
  <div class="scanlines" aria-hidden="true"></div>
  <div class="scanband" aria-hidden="true"></div>

  <!-- layer 4: content -->
  <div class="content container" bind:this={content}>
    <img class="hero-logo" data-entrance src="/images/logo.png" alt="Nu1L Team" width="240" height="80" />
    <p class="kicker hero-kicker" data-entrance>{site.hero.kicker}</p>
    <h1 data-entrance>
      <span class="title gradient-text">{site.hero.title}</span>
      <span class="subtitle">{site.hero.subtitle}</span>
    </h1>
    <p class="tagline" data-entrance>{site.hero.tagline}</p>
    <p class="tagline-en mono" data-entrance>{site.hero.taglineEn}</p>
    <p class="motto mono" data-entrance>{site.hero.motto}</p>
    <div class="cta" data-entrance>
      <button class="btn btn-primary" onclick={() => scrollToTarget('#intro')}>
        探索战队
        <Icon name="arrow-down" size={15} strokeWidth={2} />
      </button>
      <button class="btn btn-ghost" onclick={onJoin}>
        加入我们
        <Icon name="plus" size={15} strokeWidth={2} />
      </button>
    </div>
  </div>

  <div class="scroll-cue" bind:this={cue} aria-hidden="true">
    <span class="mono">SCROLL</span>
    <div class="line"><i></i></div>
  </div>

  <div class="bottom-fade" aria-hidden="true"></div>
</section>

<style>
  .hero {
    position: relative;
    height: 100vh;
    min-height: 640px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .layer { position: absolute; inset: -6% -4%; will-change: transform; }

  .a1 { width: 560px; height: 560px; left: -140px; top: 8%; background: radial-gradient(circle, color-mix(in srgb, var(--blue) 40%, transparent), transparent 70%); animation: drift1 22s ease-in-out infinite alternate; }
  .a2 { width: 620px; height: 620px; right: -160px; top: -10%; background: radial-gradient(circle, color-mix(in srgb, var(--violet) 30%, transparent), transparent 70%); animation: drift2 26s ease-in-out infinite alternate; }
  .a3 { width: 520px; height: 520px; left: 34%; bottom: -22%; background: radial-gradient(circle, color-mix(in srgb, var(--teal) 22%, transparent), transparent 70%); animation: drift1 30s ease-in-out infinite alternate-reverse; }
  @keyframes drift1 { to { transform: translate(70px, 46px) scale(1.12); } }
  @keyframes drift2 { to { transform: translate(-60px, 60px) scale(1.08); } }

  .globe {
    position: absolute;
    pointer-events: none;
    will-change: transform;
    mask-image: radial-gradient(ellipse 68% 68% at 50% 50%, black 40%, transparent 76%);
    -webkit-mask-image: radial-gradient(ellipse 68% 68% at 50% 50%, black 40%, transparent 76%);
  }
  .globe-l { width: min(480px, 44vw); aspect-ratio: 1; left: -6%; bottom: -10%; opacity: 0.8; }
  .globe-r { width: min(560px, 46vw); aspect-ratio: 1; right: -7%; top: -8%; opacity: 0.7; }

  .grid-overlay {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(color-mix(in srgb, var(--ice) 5%, transparent) 1px, transparent 1px),
      linear-gradient(90deg, color-mix(in srgb, var(--ice) 5%, transparent) 1px, transparent 1px);
    background-size: 72px 72px;
    mask-image: radial-gradient(ellipse 75% 65% at 50% 45%, black 20%, transparent 75%);
    -webkit-mask-image: radial-gradient(ellipse 75% 65% at 50% 45%, black 20%, transparent 75%);
    pointer-events: none;
  }

  .scanlines {
    position: absolute;
    inset: 0;
    z-index: 3;
    pointer-events: none;
    background: repeating-linear-gradient(180deg, rgba(0, 0, 0, 0.3) 0 1px, transparent 1px 3px);
    opacity: 0.15;
  }
  :global([data-theme='light']) .scanlines { opacity: 0.05; }
  .scanband {
    position: absolute;
    left: 0;
    right: 0;
    height: 140px;
    z-index: 3;
    pointer-events: none;
    background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--acc) 8%, transparent), transparent);
    animation: scan 9s linear infinite;
  }
  @keyframes scan { from { top: -25%; } to { top: 115%; } }

  .content {
    position: relative;
    z-index: 5;
    text-align: center;
    padding-top: 40px;
    will-change: transform, opacity;
  }
  .hero-logo {
    height: clamp(44px, 4vw, 72px);
    width: auto;
    margin: 0 auto 22px;
    opacity: 0.95;
    filter: drop-shadow(0 0 22px color-mix(in srgb, var(--ice) 35%, transparent));
  }
  :global([data-theme='light']) .hero-logo { filter: invert(0.92); }
  .hero-kicker { margin-bottom: 26px; }
  h1 {
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: clamp(12px, 2vw, 26px);
    line-height: 0.95;
  }
  .title {
    font-size: clamp(84px, 11vw, 230px);
    font-weight: 700;
    letter-spacing: -0.02em;
    filter: drop-shadow(0 0 44px color-mix(in srgb, var(--ice) 40%, transparent));
  }
  :global([data-theme='light']) .title { filter: none; }
  .subtitle {
    font-size: clamp(26px, 4.4vw, 72px);
    font-weight: 500;
    letter-spacing: 0.42em;
    color: transparent;
    -webkit-text-stroke: 1px var(--stroke-soft);
  }
  .tagline {
    margin-top: 30px;
    font-size: clamp(17px, 2.2vw, 26px);
    letter-spacing: 0.3em;
    color: var(--ink);
    font-weight: 300;
  }
  .tagline-en {
    margin-top: 12px;
    font-size: 13px;
    letter-spacing: 0.52em;
    color: var(--faint);
  }
  .motto {
    margin-top: 22px;
    font-size: 13.5px;
    color: color-mix(in srgb, var(--teal) 75%, transparent);
    letter-spacing: 0.06em;
  }
  .cta { margin-top: 42px; display: flex; gap: 18px; justify-content: center; flex-wrap: wrap; }

  .scroll-cue {
    position: absolute;
    bottom: 34px;
    left: 50%;
    translate: -50% 0;
    z-index: 6;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    opacity: 0;
  }
  .scroll-cue span { font-size: 10px; letter-spacing: 0.4em; color: var(--faint); }
  .scroll-cue .line {
    width: 1px;
    height: 52px;
    background: var(--line);
    position: relative;
    overflow: hidden;
  }
  .scroll-cue .line i {
    position: absolute;
    top: -40%;
    left: 0;
    width: 100%;
    height: 40%;
    background: linear-gradient(180deg, transparent, var(--ice));
    animation: cue-flow 2.2s var(--ease-out) infinite;
  }
  @keyframes cue-flow { to { top: 110%; } }

  .bottom-fade {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 160px;
    background: linear-gradient(180deg, transparent, var(--bg-0));
    pointer-events: none;
    z-index: 4;
  }

  @media (max-width: 768px) {
    .globe { opacity: 0.45; }
    .tagline { letter-spacing: 0.18em; }
    .cta { gap: 12px; }
  }
</style>