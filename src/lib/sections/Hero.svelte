<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import Starfield from '$lib/components/Starfield.svelte';
  import { site } from '$lib/data';
  import { scrollToTarget } from '$lib/scroll';

  let { onJoin }: { onJoin: () => void } = $props();

  let hero: HTMLElement;
  let videoLayer: HTMLElement;
  let starsLayer: HTMLElement;
  let earthL: HTMLImageElement;
  let earthR: HTMLImageElement;
  let content: HTMLElement;
  let cue: HTMLElement;
  let video: HTMLVideoElement;

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;

    if (reduced) video?.pause();
    else video?.play().catch(() => {});

    // entrance
    if (!reduced) {
      gsap.fromTo(
        content.querySelectorAll('[data-entrance]'),
        { y: 44, opacity: 0, filter: 'blur(10px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.3, stagger: 0.12, ease: 'power3.out', delay: 0.15 }
      );
      gsap.fromTo(cue, { opacity: 0 }, { opacity: 1, duration: 1, delay: 1.4 });
    }

    if (reduced) return;

    // scroll parallax — each layer moves at its own speed
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6
      }
    });
    tl.to(videoLayer, { yPercent: 14, scale: 1.16, ease: 'none' }, 0)
      .to(starsLayer, { yPercent: 26, ease: 'none' }, 0)
      .to(earthL, { yPercent: -20, xPercent: -6, rotate: -5, ease: 'none' }, 0)
      .to(earthR, { yPercent: -34, xPercent: 7, rotate: 5, ease: 'none' }, 0)
      .to(content, { yPercent: -62, opacity: 0, ease: 'none' }, 0)
      .to(cue, { opacity: 0, ease: 'none' }, 0);

    // mouse parallax
    if (fine) {
      const q = (el: Element, prop: string, mult: number) =>
        gsap.quickTo(el, prop, { duration: 0.9, ease: 'power3.out' });
      const vx = q(videoLayer, 'x', 1), vy = q(videoLayer, 'y', 1);
      const sx = q(starsLayer, 'x', 1), sy = q(starsLayer, 'y', 1);
      const lx = q(earthL, 'x', 1), ly = q(earthL, 'y', 1);
      const rx = q(earthR, 'x', 1), ry = q(earthR, 'y', 1);
      const cx = q(content, 'x', 1), cy = q(content, 'y', 1);
      const onMove = (e: MouseEvent) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        vx(nx * -10); vy(ny * -8);
        sx(nx * -20); sy(ny * -14);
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
  <!-- layer 0: video -->
  <div class="layer video-layer" bind:this={videoLayer}>
    <video
      bind:this={video}
      src="/images/bg.mp4"
      poster="/images/bg/banner.png"
      muted
      autoplay
      loop
      playsinline
      preload="auto"
      aria-hidden="true"
    ></video>
    <div class="video-tint"></div>
  </div>

  <!-- layer 1: aurora -->
  <div class="aurora a1"></div>
  <div class="aurora a2"></div>
  <div class="aurora a3"></div>

  <!-- layer 2: stars -->
  <div class="layer stars-layer" bind:this={starsLayer}>
    <Starfield density={170} />
  </div>

  <!-- layer 3: earths -->
  <img class="earth earth-l" bind:this={earthL} src="/images/bg/left_earth_1.png" alt="" aria-hidden="true" />
  <img class="earth earth-r" bind:this={earthR} src="/images/bg/right_earth_2.png" alt="" aria-hidden="true" />

  <!-- layer 4: grid -->
  <div class="grid-overlay" aria-hidden="true"></div>

  <!-- layer 5: content -->
  <div class="content container" bind:this={content}>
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
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14m-7-7l7 7 7-7"/></svg>
      </button>
      <button class="btn btn-ghost" onclick={onJoin}>
        加入我们
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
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

  .video-layer video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.5;
  }
  .video-tint {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 90% 65% at 50% 42%, transparent 30%, rgba(3, 5, 18, 0.82) 100%),
      linear-gradient(180deg, rgba(3, 5, 18, 0.55) 0%, transparent 30%, rgba(3, 5, 18, 0.4) 70%, var(--bg-0) 100%);
  }

  .a1 { width: 560px; height: 560px; left: -140px; top: 8%; background: radial-gradient(circle, rgba(46, 123, 255, 0.4), transparent 70%); animation: drift1 22s ease-in-out infinite alternate; }
  .a2 { width: 620px; height: 620px; right: -160px; top: -10%; background: radial-gradient(circle, rgba(191, 133, 255, 0.3), transparent 70%); animation: drift2 26s ease-in-out infinite alternate; }
  .a3 { width: 520px; height: 520px; left: 34%; bottom: -22%; background: radial-gradient(circle, rgba(0, 218, 171, 0.22), transparent 70%); animation: drift1 30s ease-in-out infinite alternate-reverse; }
  @keyframes drift1 { to { transform: translate(70px, 46px) scale(1.12); } }
  @keyframes drift2 { to { transform: translate(-60px, 60px) scale(1.08); } }

  .stars-layer { inset: -10% -6%; }

  .earth {
    position: absolute;
    pointer-events: none;
    mix-blend-mode: screen;
    opacity: 0.55;
    will-change: transform;
    filter: saturate(1.15);
    mask-image: radial-gradient(ellipse 66% 66% at 50% 50%, black 32%, transparent 74%);
    -webkit-mask-image: radial-gradient(ellipse 66% 66% at 50% 50%, black 32%, transparent 74%);
  }
  .earth-l { width: min(480px, 44vw); left: -6%; bottom: -8%; }
  .earth-r { width: min(500px, 46vw); right: -7%; top: -6%; }

  .grid-overlay {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(120, 160, 255, 0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(120, 160, 255, 0.05) 1px, transparent 1px);
    background-size: 72px 72px;
    mask-image: radial-gradient(ellipse 75% 65% at 50% 45%, black 20%, transparent 75%);
    -webkit-mask-image: radial-gradient(ellipse 75% 65% at 50% 45%, black 20%, transparent 75%);
    pointer-events: none;
  }

  .content {
    position: relative;
    z-index: 5;
    text-align: center;
    padding-top: 40px;
    will-change: transform, opacity;
  }
  .hero-kicker { margin-bottom: 26px; }
  h1 {
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: clamp(12px, 2vw, 26px);
    line-height: 0.95;
  }
  .title {
    font-size: clamp(88px, 15vw, 190px);
    font-weight: 700;
    letter-spacing: -0.02em;
    filter: drop-shadow(0 0 44px rgba(46, 123, 255, 0.4));
  }
  .subtitle {
    font-size: clamp(26px, 4.4vw, 56px);
    font-weight: 500;
    letter-spacing: 0.42em;
    color: transparent;
    -webkit-text-stroke: 1px rgba(148, 180, 255, 0.55);
  }
  .tagline {
    margin-top: 30px;
    font-size: clamp(17px, 2.2vw, 23px);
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
    color: rgba(0, 218, 171, 0.75);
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
    background: rgba(148, 180, 255, 0.18);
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
    .earth { opacity: 0.35; }
    .tagline { letter-spacing: 0.18em; }
    .cta { gap: 12px; }
  }
</style>