<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { milestones, site } from '$lib/data';
  import { reveal, sweep } from '$lib/actions';
  import Icon from '$lib/components/Icon.svelte';

  let section: HTMLElement;
  let stage: HTMLElement;
  let photo: HTMLElement;
  let ridge: SVGPathElement;

  /* ascending ridge anchors (viewBox 1440x640): x, ridge-y, dot-y */
  const stops = [
    { x: 100, ry: 560, dy: 440 },
    { x: 390, ry: 470, dy: 350 },
    { x: 680, ry: 370, dy: 250 },
    { x: 970, ry: 260, dy: 150 },
    { x: 1260, ry: 130, dy: 60 }
  ];
  const RIDGE =
    'M0 600 L60 585 L100 560 L150 570 L220 520 L300 530 L390 470 L450 485 L540 420 L610 430 L680 370 L740 385 L830 320 L900 330 L970 260 L1030 275 L1120 200 L1190 210 L1260 130 L1320 140 L1400 60 L1440 50';

  const items = [
    ...milestones.map((m, i) => ({ ...m, ...stops[i], future: false })),
    { year: '未来', records: [] as typeof milestones[number]['records'], ...stops[4], future: true }
  ];

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduced) {
      const len = ridge.getTotalLength();
      gsap.set(ridge, { strokeDasharray: len, strokeDashoffset: len });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: stage, start: 'top 82%', end: 'center 42%', scrub: 0.8 }
      });
      tl.to(ridge, { strokeDashoffset: 0, ease: 'none' }, 0)
        .from(stage.querySelectorAll('.stem'), { scaleY: 0, stagger: 0.1, ease: 'none' }, 0.15)
        .from(stage.querySelectorAll('.dot'), { scale: 0, stagger: 0.1, ease: 'back.out(2)' }, 0.25);
    }

    // mountain photo drifts slower than the ridge (depth)
    if (!reduced) {
      gsap.to(photo, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.4 }
      });
    }
  });
</script>

<section class="milestones" bind:this={section} id="milestones">
  <div class="head container" use:reveal>
    <span class="kicker">0x02 // milestones</span>
    <h2 use:sweep={{ delay: 120 }}>{site.titles.milestone.zh}</h2>
    <span class="en mono">{site.titles.milestone.en}</span>
  </div>

  <div class="stage" bind:this={stage}>
    <img class="photo" bind:this={photo} src="/images/bg/milestone-bg.jpg" alt="" aria-hidden="true" />
    <div class="veil" aria-hidden="true"></div>

    <svg class="ridge-svg" viewBox="0 0 1440 640" preserveAspectRatio="none" aria-hidden="true">
      <path class="ridge" bind:this={ridge} d={RIDGE} vector-effect="non-scaling-stroke" />
    </svg>

    {#each items as it, i}
      <div
        class="stem"
        style:left="{(it.x / 1440) * 100}%; top: {(it.dy / 640) * 100}%; height: {((it.ry - it.dy) / 640) * 100}%"
        aria-hidden="true"
      ></div>
      <div
        class="stop"
        class:future={it.future}
        style:left="{(it.x / 1440) * 100}%; top: {(it.dy / 640) * 100}%"
        use:reveal={{ delay: 140 + i * 110 }}
      >
        <div class="dot" aria-hidden="true">
          {#if it.future}<span class="flag"><Icon name="flag" size={15} strokeWidth={1.8} /></span>{/if}
        </div>
        <span class="year">{it.year}</span>
        {#if it.future}
          <p class="tbd">敬请期待<span class="cursor">▌</span></p>
          <p class="tbd-en mono">TO BE CONTINUED</p>
        {:else}
          <ul>
            {#each it.records as r}
              <li>
                <span class="medal" class:gold={String(r.order) === '1'}>
                  <Icon name={String(r.order) === '1' ? 'trophy' : 'medal'} size={16} />
                </span>
                {#if r.link}
                  <a href={r.link} target="_blank" rel="noopener">{r.title}<b>{r.suffix}</b>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 17L17 7M9 7h8v8"/></svg>
                  </a>
                {:else}
                  <span class="txt">{r.title}<b>{r.suffix}</b></span>
                {/if}
              </li>
            {/each}
          </ul>
        {/if}
      </div>
    {/each}
  </div>
</section>

<style>
  .milestones { position: relative; padding: 100px 0 40px; overflow: hidden; }

  .head { text-align: center; margin-bottom: 46px; }
  .head h2 { font-size: clamp(30px, 4.4vw, 46px); letter-spacing: 0.06em; margin-top: 14px; }
  .head .en {
    display: block;
    margin-top: 10px;
    font-size: 13px;
    letter-spacing: 0.34em;
    color: var(--faint);
    text-transform: uppercase;
  }
  @media (min-width: 1920px) { .head h2 { font-size: 54px; } }

  .stage { position: relative; width: 100%; aspect-ratio: 1440 / 640; min-height: 480px; overflow: hidden; }
  .photo {
    position: absolute;
    inset: -12% 0;
    width: 100%;
    height: 124%;
    object-fit: cover;
    object-position: 50% 70%;
    filter: grayscale(1) brightness(0.55) contrast(1.08);
    opacity: 0.65;
    will-change: transform;
  }
  :global([data-theme='light']) .photo { filter: grayscale(1) brightness(1.35) contrast(0.92); opacity: 0.35; }
  .veil {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(180deg, var(--bg-0) 0%, rgba(var(--veil), 0.25) 22%, rgba(var(--veil), 0.25) 78%, var(--bg-0) 100%),
      radial-gradient(ellipse 60% 55% at 50% 60%, color-mix(in srgb, var(--blue) 7%, transparent), transparent 75%);
  }

  .ridge-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
  .ridge {
    fill: none;
    stroke: var(--warm);
    stroke-width: 2;
    stroke-linejoin: round;
    stroke-linecap: round;
    filter: drop-shadow(0 0 6px color-mix(in srgb, var(--warm) 45%, transparent));
  }

  .stem {
    position: absolute;
    width: 2px;
    translate: -50% 0;
    transform-origin: 50% 100%;
    background: linear-gradient(180deg, color-mix(in srgb, var(--warm) 75%, transparent), color-mix(in srgb, var(--warm) 22%, transparent));
  }
  .dot {
    position: absolute;
    left: 0;
    top: 0;
    width: 12px;
    height: 12px;
    translate: -50% -50%;
    border-radius: 50%;
    background: var(--warm);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--warm) 22%, transparent), 0 0 14px color-mix(in srgb, var(--warm) 60%, transparent);
  }
  .flag {
    position: absolute;
    left: 10px;
    bottom: 8px;
    color: var(--warm);
    filter: drop-shadow(0 0 8px color-mix(in srgb, var(--warm) 50%, transparent));
  }

  .stop { position: absolute; padding-left: 18px; max-width: 260px; }
  .year {
    display: block;
    font-family: var(--font-display);
    font-size: 30px;
    font-weight: 600;
    line-height: 1.1;
    letter-spacing: 0.02em;
    color: var(--ink);
    margin-bottom: 12px;
    text-shadow: 0 2px 18px rgba(var(--veil), 0.9);
  }
  .stop ul { display: flex; flex-direction: column; gap: 10px; }
  .stop li { display: flex; gap: 9px; align-items: flex-start; font-size: 14.5px; line-height: 1.6; text-shadow: 0 1px 10px rgba(var(--veil), 0.95), 0 0 4px rgba(var(--veil), 0.8); }
  .medal { display: inline-flex; margin-top: 3px; color: var(--muted); }
  .medal.gold {
    color: var(--warm);
    filter: drop-shadow(0 0 8px color-mix(in srgb, var(--warm) 35%, transparent));
  }
  .stop li a, .stop li .txt { color: color-mix(in srgb, var(--ink) 88%, transparent); }
  .stop li a { transition: color 0.25s; }
  .stop li a:hover { color: var(--ice); }
  .stop li a svg { display: inline-block; vertical-align: -1px; margin-left: 4px; opacity: 0.6; }
  .stop li b { color: var(--warm); font-weight: 600; margin-left: 6px; }

  .future .year {
    color: transparent;
    -webkit-text-stroke: 1.2px color-mix(in srgb, var(--muted) 60%, transparent);
  }
  .tbd { font-size: 16px; color: var(--muted); letter-spacing: 0.1em; }
  .cursor { color: var(--teal); animation: blink 1.1s steps(2) infinite; margin-left: 4px; }
  @keyframes blink { 50% { opacity: 0; } }
  .tbd-en { margin-top: 8px; font-size: 11px; letter-spacing: 0.3em; color: var(--faint); }

  @media (min-width: 1920px) {
    .stage { min-height: 620px; }
    .year { font-size: 36px; }
    .stop { max-width: 320px; padding-left: 22px; }
    .stop li { font-size: 16px; }
  }

  @media (max-width: 899px) {
    .milestones { padding: 80px 0 20px; }
    .stage { aspect-ratio: auto; min-height: 0; padding: 34px 24px 10px; display: flex; flex-direction: column; gap: 30px; }
    .photo { inset: 0; height: 100%; opacity: 0.3; }
    .ridge-svg, .stem { display: none; }
    .dot { translate: 0 -50%; top: 12px; width: 10px; height: 10px; }
    .flag { left: 8px; bottom: 6px; }
    .stop { position: relative; left: auto !important; top: auto !important; padding-left: 26px; max-width: none; }
    .year { font-size: 26px; margin-bottom: 8px; }
  }
</style>