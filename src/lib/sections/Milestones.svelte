<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { milestones, site } from '$lib/data';
  import { reveal } from '$lib/actions';
  import Icon from '$lib/components/Icon.svelte';

  let section: HTMLElement;
  let track: HTMLElement;
  let viewport: HTMLElement;
  let bar: HTMLElement;
  let bg: HTMLElement;

  const cards = [
    ...milestones.map((m) => ({ kind: 'year' as const, ...m })),
    { kind: 'future' as const, year: '未来', records: [], width: '380px' }
  ];

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const amount = () => Math.max(0, track.scrollWidth - viewport.clientWidth + 48);
      const tween = gsap.to(track, {
        x: () => -amount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => '+=' + amount(),
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            bar.style.transform = `scaleX(${self.progress})`;
          }
        }
      });
      // background drifts slower than the track (depth)
      gsap.to(bg, {
        xPercent: -8,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + amount(), scrub: 1.4 }
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
  });
</script>

<section class="milestones" bind:this={section} id="milestones">
  <div class="bg" bind:this={bg} aria-hidden="true">
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
      <g class="contours">
        <path d="M-40 620 C 240 560, 420 700, 720 640 S 1200 560, 1480 660" />
        <path d="M-40 700 C 260 640, 460 780, 760 720 S 1240 640, 1480 740" />
        <path d="M-40 780 C 280 720, 500 860, 800 800 S 1280 720, 1480 820" />
        <path d="M-40 180 C 240 120, 420 260, 720 200 S 1200 120, 1480 220" />
        <path d="M-40 260 C 260 200, 460 340, 760 280 S 1240 200, 1480 300" />
        <circle cx="1180" cy="240" r="150" />
        <circle cx="1180" cy="240" r="100" class="dash" />
        <circle cx="220" cy="680" r="120" class="dash" />
      </g>
    </svg>
  </div>
  <div class="veil" aria-hidden="true"></div>

  <div class="head container" use:reveal>
    <span class="kicker">0x02 // milestones</span>
    <h2>{site.titles.milestone.zh}<span class="en mono">{site.titles.milestone.en}</span></h2>
    <p class="hint mono">scroll →</p>
  </div>

  <div class="viewport" bind:this={viewport}>
    <div class="track" bind:this={track}>
      {#each cards as card, i}
        {#if card.kind === 'year'}
          <article class="m-card card" style:--i={i}>
            <span class="year gradient-text">{card.year}</span>
            <div class="line"></div>
            <ul>
              {#each card.records as r}
                <li>
                  <span class="medal" class:gold={String(r.order) === '1'}>
                    <Icon name={String(r.order) === '1' ? 'trophy' : 'medal'} size={22} />
                  </span>
                  {#if r.link}
                    <a href={r.link} target="_blank" rel="noopener">{r.title}<b>{r.suffix}</b>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 17L17 7M9 7h8v8"/></svg>
                    </a>
                  {:else}
                    <span>{r.title}<b>{r.suffix}</b></span>
                  {/if}
                </li>
              {/each}
            </ul>
            <span class="idx mono">{String(i + 1).padStart(2, '0')}</span>
          </article>
        {:else}
          <article class="m-card future card">
            <span class="year future-year">未来</span>
            <div class="line"></div>
            <p class="tbd">敬请期待<span class="cursor">▌</span></p>
            <p class="tbd-en mono">TO BE CONTINUED</p>
            <span class="idx mono">∞</span>
          </article>
        {/if}
      {/each}
    </div>
  </div>

  <div class="progress container"><div class="bar" bind:this={bar}></div></div>
</section>

<style>
  .milestones {
    position: relative;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    overflow: hidden;
    padding: 90px 0 70px;
  }
  .bg {
    position: absolute;
    inset: -4% -10%;
    width: 120%;
    height: 108%;
    opacity: 0.55;
    will-change: transform;
  }
  .bg svg { width: 100%; height: 100%; }
  .contours path, .contours circle {
    fill: none;
    stroke: var(--line-strong);
    stroke-width: 1;
    opacity: 0.6;
  }
  .contours .dash { stroke-dasharray: 3 8; }
  .veil {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(180deg, var(--bg-0) 0%, rgba(var(--veil), 0.55) 26%, rgba(var(--veil), 0.55) 74%, var(--bg-0) 100%),
      radial-gradient(ellipse 70% 60% at 50% 50%, transparent, rgba(var(--veil), 0.5));
  }

  .head {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: baseline;
    gap: 26px;
    flex-wrap: wrap;
    margin-bottom: 52px;
  }
  .head h2 { font-size: clamp(30px, 4vw, 44px); letter-spacing: 0.05em; }
  .head .en {
    margin-left: 18px;
    font-size: 12px;
    letter-spacing: 0.3em;
    color: var(--faint);
    text-transform: uppercase;
  }
  .hint { margin-left: auto; font-size: 12px; letter-spacing: 0.24em; color: var(--faint); }

  .viewport { position: relative; z-index: 2; overflow: hidden; padding: 10px 0 30px; }
  .track {
    display: flex;
    gap: 28px;
    width: max-content;
    padding-inline: max(24px, calc((100vw - var(--container)) / 2));
    will-change: transform;
  }

  .m-card {
    position: relative;
    width: 400px;
    flex-shrink: 0;
    padding: 40px 36px 34px;
    min-height: 360px;
    display: flex;
    flex-direction: column;
    background: linear-gradient(165deg, var(--card-a), var(--card-b));
  }
  .year {
    font-family: var(--font-display);
    font-size: 76px;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.02em;
  }
  .line {
    height: 1px;
    margin: 26px 0 24px;
    background: linear-gradient(90deg, var(--line-strong), transparent);
  }
  .m-card ul { display: flex; flex-direction: column; gap: 18px; }
  .m-card li { display: flex; gap: 12px; align-items: flex-start; font-size: 15px; line-height: 1.65; }
  .medal {
    display: inline-flex;
    margin-top: 2px;
    color: var(--muted);
  }
  .medal.gold {
    color: var(--warm);
    filter: drop-shadow(0 0 8px color-mix(in srgb, var(--warm) 35%, transparent));
  }
  .m-card li a, .m-card li span { color: color-mix(in srgb, var(--ink) 85%, transparent); }
  .m-card li a { transition: color 0.25s; display: inline; }
  .m-card li a:hover { color: var(--ice); }
  .m-card li a svg { display: inline-block; vertical-align: -1px; margin-left: 4px; opacity: 0.6; }
  .m-card li b { color: var(--warm); font-weight: 600; margin-left: 6px; }
  .idx {
    position: absolute;
    right: 26px;
    bottom: 20px;
    font-size: 12px;
    letter-spacing: 0.2em;
    color: color-mix(in srgb, var(--faint) 50%, transparent);
  }

  .future { border-style: dashed; border-color: color-mix(in srgb, var(--muted) 25%, transparent); }
  .future-year {
    color: transparent;
    -webkit-text-stroke: 1.5px color-mix(in srgb, var(--muted) 50%, transparent);
    font-size: 64px;
  }
  .tbd { font-size: 20px; color: var(--muted); letter-spacing: 0.1em; }
  .cursor { color: var(--teal); animation: blink 1.1s steps(2) infinite; margin-left: 4px; }
  @keyframes blink { 50% { opacity: 0; } }
  .tbd-en { margin-top: 10px; font-size: 11px; letter-spacing: 0.3em; color: var(--faint); }

  .progress {
    position: relative;
    z-index: 2;
    height: 2px;
    background: color-mix(in srgb, var(--muted) 10%, transparent);
    border-radius: 2px;
    margin-top: 14px;
  }
  .bar {
    height: 100%;
    width: 100%;
    transform: scaleX(0);
    transform-origin: 0 50%;
    background: linear-gradient(90deg, color-mix(in srgb, var(--blue) 35%, transparent), var(--blue));
    border-radius: 2px;
  }

  @media (min-width: 1920px) {
    .m-card { width: 470px; min-height: 400px; padding: 48px 44px 40px; }
    .year { font-size: 92px; }
    .m-card li { font-size: 16.5px; }
    .track { gap: 36px; }
  }

  @media (max-width: 899px) {
    .milestones { min-height: 0; padding: 80px 0 40px; }
    .hint, .progress { display: none; }
    .viewport { overflow: visible; }
    .track {
      flex-direction: column;
      width: auto;
      padding-inline: 24px;
      gap: 20px;
    }
    .m-card { width: 100%; min-height: 0; }
    .year { font-size: 56px; }
  }
</style>