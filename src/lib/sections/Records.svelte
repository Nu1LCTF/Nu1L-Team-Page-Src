<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { achievementYears, futureEntry, site } from '$lib/data';
  import { reveal, sweep } from '$lib/actions';
  import SpaceCanvas from '$lib/components/SpaceCanvas.svelte';
  import Icon from '$lib/components/Icon.svelte';

  let section: HTMLElement;
  let earthL: HTMLElement;
  let earthR: HTMLElement;

  const years = [futureEntry, ...achievementYears.slice(0, 3)];

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.to(earthL, {
      yPercent: -26,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.2 }
    });
    gsap.to(earthR, {
      yPercent: 22,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.6 }
    });
  });
</script>

<section class="records" bind:this={section} id="records">
  <div class="globe-wrap gw-l" bind:this={earthL}>
    <SpaceCanvas variant="globe" hue="--blue" spin={1} />
  </div>
  <div class="globe-wrap gw-r" bind:this={earthR}>
    <SpaceCanvas variant="globe" hue="--violet" spin={-1} />
  </div>

  <div class="container">
    <div class="r-head" use:reveal>
      <div class="side"></div>
      <div class="mid">
        <h2 use:sweep={{ delay: 120 }}>{site.titles.excellentRecord.zh}</h2>
        <span class="en mono">{site.titles.excellentRecord.en}</span>
      </div>
      <div class="side act">
        <a class="btn btn-primary btn-sm" href="/achievements">
          查看全部战绩
          <Icon name="arrow-right" size={14} strokeWidth={2} />
        </a>
      </div>
    </div>

    <div class="timeline">
      <div class="axis" aria-hidden="true"><i class="flow"></i></div>

      {#each years as y, i}
        <div class="row" class:right={i % 2 === 1} class:future={y.time === '未来'} use:reveal={{ delay: 60 }}>
          <div class="node" aria-hidden="true"><i></i></div>
          <div class="divider" aria-hidden="true"></div>
          <span class="year mono">{y.time}</span>
          <ul>
            {#each y.records as r}
              <li>
                <svg class="tri" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l10 6-10 6z"/></svg>
                <span class="comp">{r.competition}</span>
                {#if r.score}
                  <span class="score" class:champion={r.isChampion}>
                    {#if r.isChampion}
                      <span class="t-ic"><Icon name="trophy" size={12} strokeWidth={2} /></span>
                    {/if}
                    {r.score}
                  </span>
                {/if}
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .records { position: relative; padding: 110px 0 60px; overflow: hidden; }
  .globe-wrap {
    position: absolute;
    width: min(430px, 38vw);
    aspect-ratio: 1;
    opacity: 0.4;
    pointer-events: none;
    will-change: transform;
    mask-image: radial-gradient(ellipse 66% 66% at 50% 50%, black 32%, transparent 74%);
    -webkit-mask-image: radial-gradient(ellipse 66% 66% at 50% 50%, black 32%, transparent 74%);
  }
  .gw-l { left: -8%; bottom: 4%; }
  .gw-r { right: -8%; top: 10%; }

  /* header: centered title, action on the right (old-site layout) */
  .r-head {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 18px;
    margin-bottom: 64px;
  }
  .mid { text-align: center; }
  .mid h2 { font-size: clamp(30px, 4.4vw, 46px); letter-spacing: 0.06em; }
  .mid .en {
    display: block;
    margin-top: 10px;
    font-size: 13px;
    letter-spacing: 0.34em;
    color: var(--faint);
    text-transform: uppercase;
  }
  .act { display: flex; justify-content: flex-end; }
  @media (min-width: 1920px) { .mid h2 { font-size: 54px; } }

  .timeline { position: relative; max-width: 1080px; margin: 0 auto; padding: 10px 0 10px; }
  .axis {
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 2px;
    translate: -50% 0;
    background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--cy) 55%, transparent) 6%, color-mix(in srgb, var(--cy) 40%, transparent) 92%, transparent);
    overflow: hidden;
  }
  .flow {
    position: absolute;
    left: 0;
    top: -30%;
    width: 100%;
    height: 26%;
    background: linear-gradient(180deg, transparent, var(--teal), transparent);
    animation: axis-flow 4.5s linear infinite;
    filter: blur(1px);
  }
  @keyframes axis-flow { to { top: 110%; } }

  .row { position: relative; width: 50%; padding: 30px 52px 34px 0; }
  .row.right { margin-left: 50%; padding: 30px 0 34px 52px; }

  /* concentric ring node on the axis */
  .node {
    position: absolute;
    top: 40px;
    right: -12px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--cy) 28%, transparent);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
    box-shadow: 0 0 16px color-mix(in srgb, var(--cy) 45%, transparent);
  }
  .row.right .node { right: auto; left: -12px; }
  .node i {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--cy);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .node i::after { content: ''; width: 6px; height: 6px; border-radius: 50%; background: #fff; }
  .future .node { background: color-mix(in srgb, var(--ice) 28%, transparent); box-shadow: 0 0 16px color-mix(in srgb, var(--ice) 45%, transparent); }
  .future .node i { background: var(--ice); }

  /* horizontal single-hue fade divider from the node outward */
  .divider {
    position: absolute;
    top: 51px;
    left: 0;
    right: 12px;
    height: 2px;
    background: linear-gradient(270deg, color-mix(in srgb, var(--cy) 70%, transparent), color-mix(in srgb, var(--cy) 12%, transparent) 62%, transparent);
  }
  .row.right .divider {
    left: 12px;
    right: 0;
    background: linear-gradient(90deg, color-mix(in srgb, var(--cy) 70%, transparent), color-mix(in srgb, var(--cy) 12%, transparent) 62%, transparent);
  }
  .future .divider { background: linear-gradient(270deg, color-mix(in srgb, var(--ice) 70%, transparent), color-mix(in srgb, var(--ice) 12%, transparent) 62%, transparent); }
  .future.right .divider { background: linear-gradient(90deg, color-mix(in srgb, var(--ice) 70%, transparent), color-mix(in srgb, var(--ice) 12%, transparent) 62%, transparent); }

  .year {
    display: block;
    font-size: 28px;
    font-weight: 600;
    letter-spacing: 0.06em;
    --gt: var(--ice);
    color: var(--gt);
    background: linear-gradient(180deg, var(--gt) 20%, color-mix(in srgb, var(--gt) 35%, transparent));
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    margin: 0 40px 22px;
    text-align: right;
  }
  .row.right .year { text-align: left; }
  .future .year {
    color: transparent;
    background: none;
    -webkit-text-fill-color: transparent;
    -webkit-text-stroke: 1.2px color-mix(in srgb, var(--muted) 60%, transparent);
  }

  .row ul { display: flex; flex-direction: column; gap: 11px; margin: 0 40px; }
  .row li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 15.5px;
    color: color-mix(in srgb, var(--ink) 88%, transparent);
  }
  .row:not(.right) li { flex-direction: row-reverse; text-align: right; }
  .tri { color: var(--cy); flex-shrink: 0; opacity: 0.85; }
  .comp { line-height: 1.5; }
  .score { color: var(--muted); white-space: nowrap; display: inline-flex; align-items: center; gap: 5px; }
  .score.champion {
    color: var(--warm);
    font-weight: 600;
    text-shadow: 0 0 16px color-mix(in srgb, var(--warm) 40%, transparent);
  }
  .t-ic { display: inline-flex; }

  @media (min-width: 1920px) {
    .timeline { max-width: 1160px; }
    .row { padding: 36px 60px 40px 0; }
    .row.right { padding: 36px 0 40px 60px; }
    .year { font-size: 32px; }
    .row li { font-size: 16.5px; }
  }

  @media (max-width: 768px) {
    .records { padding: 80px 0 40px; }
    .r-head { grid-template-columns: 1fr; justify-items: center; gap: 22px; margin-bottom: 44px; }
    .side:empty { display: none; }
    .globe-wrap { opacity: 0.22; }
    .axis { left: 11px; translate: 0; }
    .row, .row.right { width: 100%; margin-left: 0; padding: 24px 0 28px 44px; }
    .row .node, .row.right .node { left: 0; right: auto; top: 32px; }
    .divider, .row.right .divider { left: 24px; right: 0; top: 43px; background: linear-gradient(90deg, color-mix(in srgb, var(--cy) 70%, transparent), color-mix(in srgb, var(--cy) 12%, transparent) 62%, transparent); }
    .future .divider, .future.right .divider { background: linear-gradient(90deg, color-mix(in srgb, var(--ice) 70%, transparent), color-mix(in srgb, var(--ice) 12%, transparent) 62%, transparent); }
    .year, .row.right .year { text-align: left; margin: 0 0 18px; font-size: 24px; }
    .row ul { margin: 0; }
    .row:not(.right) li { flex-direction: row; text-align: left; }
    .row li { flex-wrap: wrap; }
  }
</style>