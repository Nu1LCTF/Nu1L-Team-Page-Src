<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { achievementYears, futureEntry, site } from '$lib/data';
  import { reveal } from '$lib/actions';
  import SectionHead from '$lib/components/SectionHead.svelte';

  let section: HTMLElement;
  let earthL: HTMLImageElement;
  let earthR: HTMLImageElement;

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
  <img class="earth earth-l" bind:this={earthL} src="/images/bg/left_earth_1.png" alt="" aria-hidden="true" loading="lazy" />
  <img class="earth earth-r" bind:this={earthR} src="/images/bg/right_earth_2.png" alt="" aria-hidden="true" loading="lazy" />

  <div class="container">
    <SectionHead zh={site.titles.excellentRecord.zh} en={site.titles.excellentRecord.en}>
      {#snippet actions()}
        <a class="btn btn-ghost btn-sm" href="/achievements">
          查看全部战绩
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14m-6-6l6 6-6 6"/></svg>
        </a>
      {/snippet}
    </SectionHead>

    <div class="timeline">
      <div class="axis" aria-hidden="true"><i class="flow"></i></div>

      {#each years as y, i}
        <div class="row" class:right={i % 2 === 1} class:future={y.time === '未来'} use:reveal={{ delay: 60 }}>
          <div class="node" aria-hidden="true"><i></i></div>
          <div class="block card">
            <span class="year mono">{y.time}</span>
            <ul>
              {#each y.records as r}
                <li>
                  <svg class="arr" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14m-6-6l6 6-6 6"/></svg>
                  <span class="comp">{r.competition}</span>
                  {#if r.score}
                    <span class="score" class:champion={r.isChampion}>
                      {#if r.isChampion}
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3h14v2h3v4a5 5 0 01-5 5h-.4A6 6 0 0113 17.9V20h4v2H7v-2h4v-2.1A6 6 0 017.4 14H7a5 5 0 01-5-5V5h3V3zm0 4H4v2a3 3 0 003 3V7zm14 0v5a3 3 0 003-3V7h-3z"/></svg>
                      {/if}
                      {r.score}
                    </span>
                  {/if}
                </li>
              {/each}
            </ul>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .records { position: relative; padding: 110px 0 30px; overflow: hidden; }
  .earth {
    position: absolute;
    width: min(430px, 38vw);
    opacity: 0.4;
    mix-blend-mode: screen;
    pointer-events: none;
    will-change: transform;
    mask-image: radial-gradient(ellipse 66% 66% at 50% 50%, black 32%, transparent 74%);
    -webkit-mask-image: radial-gradient(ellipse 66% 66% at 50% 50%, black 32%, transparent 74%);
  }
  .earth-l { left: -8%; bottom: 4%; }
  .earth-r { right: -8%; top: 10%; }

  .timeline { position: relative; max-width: 980px; margin: 0 auto; padding: 20px 0 10px; }
  .axis {
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 2px;
    translate: -50% 0;
    background: linear-gradient(180deg, transparent, rgba(46, 123, 255, 0.5) 8%, rgba(191, 133, 255, 0.45) 88%, transparent);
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

  .row {
    position: relative;
    width: 50%;
    padding: 26px 52px 26px 0;
  }
  .row.right { margin-left: 50%; padding: 26px 0 26px 52px; }
  .node {
    position: absolute;
    top: 52px;
    right: -9px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: rgba(46, 123, 255, 0.25);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
  }
  .row.right .node { right: auto; left: -9px; }
  .node i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 0 12px 2px rgba(71, 191, 246, 0.9);
  }
  .future .node { background: rgba(191, 133, 255, 0.25); }
  .future .node i { box-shadow: 0 0 12px 2px rgba(191, 133, 255, 0.9); }

  .block { padding: 26px 30px; }
  .row:not(.right) .block { text-align: right; }
  .row:not(.right) .block li { flex-direction: row-reverse; }
  .year {
    display: block;
    font-size: 30px;
    font-weight: 600;
    letter-spacing: 0.06em;
    background: linear-gradient(100deg, #9cc4ff, var(--violet));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    margin-bottom: 16px;
  }
  .future .year { background: linear-gradient(100deg, var(--violet), var(--warm)); -webkit-background-clip: text; background-clip: text; }
  .block ul { display: flex; flex-direction: column; gap: 11px; }
  .block li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 15px;
    color: rgba(220, 230, 245, 0.85);
  }
  .arr { color: var(--violet); flex-shrink: 0; opacity: 0.8; }
  .comp { line-height: 1.5; }
  .score { color: var(--muted); white-space: nowrap; display: inline-flex; align-items: center; gap: 5px; }
  .score.champion {
    color: var(--warm);
    font-weight: 600;
    padding: 2px 12px;
    border-radius: 999px;
    background: rgba(255, 194, 147, 0.08);
    border: 1px solid rgba(255, 194, 147, 0.25);
    text-shadow: 0 0 16px rgba(255, 194, 147, 0.45);
  }

  @media (max-width: 768px) {
    .earth { opacity: 0.22; }
    .axis { left: 9px; translate: 0; }
    .row, .row.right { width: 100%; margin-left: 0; padding: 18px 0 18px 40px; }
    .row .node, .row.right .node { left: 0; right: auto; top: 44px; }
    .row:not(.right) .block { text-align: left; }
    .row:not(.right) .block li { flex-direction: row; }
    .block { padding: 22px 22px; }
    .block li { flex-wrap: wrap; }
  }
</style>