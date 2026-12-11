<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { achievementYears, futureEntry, site } from '$lib/data';
  import { reveal, sweep } from '$lib/actions';
  import { scrollToTarget } from '$lib/scroll';
  import SpaceCanvas from '$lib/components/SpaceCanvas.svelte';
  import Icon from '$lib/components/Icon.svelte';

  let section: HTMLElement;
  let railFill: HTMLElement;
  let statsEl: HTMLElement;
  let earthL: HTMLElement;
  let earthR: HTMLElement;
  let chapterEls: HTMLElement[] = [];
  let reduced = false;

  const chapters = [...achievementYears.slice(0, 3), futureEntry];
  let active = $state(0);

  const year = $derived(chapters[active].time);
  const digits = $derived(/^\d{4}$/.test(year) ? year.split('').map(Number) : null);
  const recs = $derived(chapters[active].records);
  const champs = $derived(recs.filter((r) => r.isChampion).length);

  function setYear(i: number) {
    if (i === active) return;
    active = i;
    if (!reduced && statsEl) {
      gsap.fromTo(statsEl, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' });
    }
  }

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
    reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    chapters.forEach((_, i) => {
      ScrollTrigger.create({
        trigger: chapterEls[i],
        start: 'top 55%',
        end: 'bottom 55%',
        onEnter: () => setYear(i),
        onEnterBack: () => setYear(i)
      });
    });

    ScrollTrigger.create({
      trigger: section,
      start: 'top 65%',
      end: 'bottom 75%',
      onUpdate: (self) => {
        railFill.style.transform = `scaleY(${self.progress})`;
      }
    });

    if (reduced) return;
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
      <div class="title">
        <span class="kicker">0x03 // excellent record</span>
        <h2 use:sweep={{ delay: 120 }}>{site.titles.excellentRecord.zh}</h2>
        <span class="en mono">{site.titles.excellentRecord.en}</span>
      </div>
      <a class="btn btn-primary btn-sm" href="/achievements">
        查看全部战绩
        <Icon name="arrow-right" size={14} strokeWidth={2} />
      </a>
    </div>

    <div class="layout">
      <!-- sticky scrollytelling column: odometer year + stats + progress rail -->
      <div class="left">
        <div class="year-box">
          {#if digits}
            <div class="odo" aria-label={year}>
              {#each digits as d, i}
                <span class="digit">
                  <span class="strip" style:transform="translateY(-{d * 10}%)">
                    {#each [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as n}<i>{n}</i>{/each}
                  </span>
                </span>
              {/each}
            </div>
          {:else}
            <span class="future-word">未来</span>
          {/if}
        </div>
        <p class="stats mono" bind:this={statsEl}>
          {#if digits}
            <b>{recs.length}</b> 条战绩 · <b class="warm">{champs}</b> 个冠军
          {:else}
            to be continued
          {/if}
        </p>
        <div class="rail">
          <i class="rail-fill" bind:this={railFill}></i>
          {#each chapters as c, i}
            <button
              class="tick"
              class:on={i === active}
              style:top="{(i / (chapters.length - 1)) * 100}%"
              onclick={() => scrollToTarget(chapterEls[i], -140)}
              aria-label="跳转到 {c.time}"
            >
              <span class="mono">{c.time}</span>
            </button>
          {/each}
        </div>
      </div>

      <!-- scrolling editorial ledger -->
      <div class="right">
        {#each chapters as c, i}
          <div class="chapter" bind:this={chapterEls[i]}>
            <header class="ch-head">
              <span class="ch-idx mono">{String(i + 1).padStart(2, '0')}</span>
              <span class="ch-year gradient-text">{c.time}</span>
              <span class="ch-n mono">{c.time === '未来' ? '∞' : `${c.records.length} records`}</span>
            </header>
            <ul>
              {#each c.records as r, j}
                <li class="entry" class:champ={r.isChampion} use:reveal={{ delay: j * 60 }}>
                  <span class="idx mono">{String(j + 1).padStart(2, '0')}</span>
                  <span class="comp">{r.competition}</span>
                  {#if r.score}
                    <span class="score" class:champion={r.isChampion}>
                      {#if r.isChampion}
                        <span class="t-ic"><Icon name="trophy" size={13} strokeWidth={2} /></span>
                      {/if}
                      {r.score}
                    </span>
                  {/if}
                </li>
              {/each}
              {#if c.time === '未来' && c.records.length === 0}
                <li class="entry tbd">
                  <span class="idx mono">∞</span>
                  <span class="comp">敬请期待<span class="cursor">▌</span></span>
                  <span class="score mono">TO BE CONTINUED</span>
                </li>
              {/if}
            </ul>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .records { position: relative; padding: 110px 0 90px; overflow: clip; }
  .globe-wrap {
    position: absolute;
    width: min(430px, 38vw);
    aspect-ratio: 1;
    opacity: 0.3;
    pointer-events: none;
    will-change: transform;
    mask-image: radial-gradient(ellipse 66% 66% at 50% 50%, black 32%, transparent 74%);
    -webkit-mask-image: radial-gradient(ellipse 66% 66% at 50% 50%, black 32%, transparent 74%);
  }
  .gw-l { left: -8%; bottom: 4%; }
  .gw-r { right: -8%; top: 10%; }

  .r-head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 26px;
    flex-wrap: wrap;
    margin-bottom: 74px;
  }
  .title h2 { font-size: clamp(30px, 4.4vw, 46px); letter-spacing: 0.06em; margin-top: 14px; }
  .title .en {
    display: block;
    margin-top: 10px;
    font-size: 13px;
    letter-spacing: 0.34em;
    color: var(--faint);
    text-transform: uppercase;
  }
  @media (min-width: 1920px) { .title h2 { font-size: 54px; } }

  .layout {
    display: grid;
    grid-template-columns: minmax(320px, 400px) 1fr;
    gap: clamp(48px, 6vw, 110px);
    align-items: start;
  }

  /* ---- sticky year column ---- */
  .left {
    position: sticky;
    top: calc(var(--header-h) + 48px);
    align-self: start;
  }
  .year-box { height: clamp(96px, 9vw, 150px); display: flex; align-items: center; }
  .odo {
    display: flex;
    font-family: var(--font-display);
    font-size: clamp(96px, 9vw, 150px);
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
    --gt: var(--ice);
    filter: drop-shadow(0 0 34px color-mix(in srgb, var(--ice) 28%, transparent));
  }
  .digit { height: 1em; overflow: hidden; }
  .strip {
    display: flex;
    flex-direction: column;
    transition: transform 0.85s var(--ease-out);
    will-change: transform;
  }
  /* gradient clip lives on the glyph itself: Chromium drops ancestor
     background-clip:text inside transformed descendants */
  .strip i {
    font-style: normal;
    height: 1em;
    line-height: 1;
    color: var(--gt);
    background: linear-gradient(180deg, var(--gt) 20%, color-mix(in srgb, var(--gt) 32%, transparent));
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .future-word {
    font-family: var(--font-display);
    font-size: clamp(72px, 7vw, 116px);
    font-weight: 700;
    line-height: 1;
    color: transparent;
    -webkit-text-stroke: 1.5px color-mix(in srgb, var(--muted) 60%, transparent);
    animation: year-in 0.6s var(--ease-out);
  }
  @keyframes year-in { from { opacity: 0; transform: translateY(18px); } }

  .stats { margin-top: 22px; font-size: 14px; letter-spacing: 0.08em; color: var(--muted); }
  .stats b { color: var(--ink); font-weight: 600; }
  .stats b.warm { color: var(--warm); }

  .rail {
    position: relative;
    margin-top: 36px;
    margin-left: 5px;
    width: 2px;
    height: 160px;
    background: var(--line);
  }
  .rail-fill {
    position: absolute;
    inset: 0;
    transform: scaleY(0);
    transform-origin: 50% 0;
    background: linear-gradient(180deg, var(--ice), color-mix(in srgb, var(--ice) 25%, transparent));
  }
  .tick {
    position: absolute;
    left: -5px;
    translate: 0 -50%;
    width: max-content;
    white-space: nowrap;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 6px 0;
    background: none;
    border: 0;
    color: var(--faint);
    font-size: 12px;
    letter-spacing: 0.18em;
    transition: color 0.3s;
  }
  .tick::before {
    content: '';
    width: 12px;
    height: 2px;
    background: currentColor;
    transition: width 0.3s var(--ease-out), box-shadow 0.3s;
  }
  .tick:hover { color: var(--muted); }
  .tick.on { color: var(--ice); }
  .tick.on::before {
    width: 22px;
    box-shadow: 0 0 12px color-mix(in srgb, var(--ice) 60%, transparent);
  }

  /* ---- editorial ledger ---- */
  .right { padding-bottom: 150px; } /* headroom so the sticky year stays pinned to the section end */
  .chapter + .chapter { margin-top: 74px; }
  .ch-head {
    display: flex;
    align-items: baseline;
    gap: 16px;
    padding-bottom: 14px;
    border-bottom: 1px solid var(--line-strong);
  }
  .ch-idx { font-size: 12px; letter-spacing: 0.24em; color: var(--faint); }
  .ch-year { display: none; }
  .ch-n { margin-left: auto; font-size: 12px; letter-spacing: 0.2em; color: var(--faint); text-transform: uppercase; }

  .chapter ul { display: flex; flex-direction: column; }
  .entry {
    position: relative;
    display: grid;
    grid-template-columns: 44px 1fr auto;
    align-items: center;
    gap: 18px;
    padding: 20px 10px;
    border-bottom: 1px solid var(--line);
    font-size: 16.5px;
    transition: background 0.35s;
  }
  .entry::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, color-mix(in srgb, var(--ice) 7%, transparent), transparent 70%);
    transform: scaleX(0);
    transform-origin: 0 50%;
    transition: transform 0.5s var(--ease-out);
    pointer-events: none;
  }
  .entry:hover::before { transform: scaleX(1); }
  .idx { font-size: 12px; letter-spacing: 0.16em; color: var(--faint); transition: color 0.3s; }
  .entry:hover .idx { color: var(--ice); }
  .champ .idx { color: color-mix(in srgb, var(--warm) 75%, transparent); }
  .comp {
    color: color-mix(in srgb, var(--ink) 90%, transparent);
    line-height: 1.5;
    transition: transform 0.4s var(--ease-out), color 0.3s;
  }
  .entry:hover .comp { transform: translateX(6px); color: var(--ink); }
  .score { color: var(--muted); white-space: nowrap; display: inline-flex; align-items: center; gap: 6px; font-size: 14.5px; }
  .score.champion {
    color: var(--warm);
    font-weight: 600;
    text-shadow: 0 0 16px color-mix(in srgb, var(--warm) 40%, transparent);
  }
  .t-ic { display: inline-flex; }
  .tbd .comp { color: var(--muted); letter-spacing: 0.1em; }
  .cursor { color: var(--teal); animation: blink 1.1s steps(2) infinite; margin-left: 4px; }
  @keyframes blink { 50% { opacity: 0; } }
  .tbd .score { font-size: 11px; letter-spacing: 0.3em; color: var(--faint); }

  @media (min-width: 1920px) {
    .layout { grid-template-columns: 480px 1fr; }
    .entry { font-size: 18px; padding: 24px 12px; }
    .rail { height: 230px; }
  }

  @media (max-width: 899px) {
    .records { padding: 80px 0 50px; }
    .r-head { margin-bottom: 44px; }
    .layout { grid-template-columns: 1fr; gap: 0; }
    .left { display: none; }
    .right { padding-bottom: 0; }
    .chapter + .chapter { margin-top: 44px; }
    .ch-head {
      position: sticky;
      top: var(--header-h);
      z-index: 5;
      background: rgba(var(--veil), 0.94);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      padding: 12px 4px;
    }
    .ch-year { display: block; font-size: 30px; font-weight: 700; }
    .ch-idx { display: none; }
    .entry { grid-template-columns: 34px 1fr auto; gap: 12px; font-size: 15px; padding: 16px 4px; }
    .entry:hover .comp { transform: none; }
    .globe-wrap { opacity: 0.2; }
  }

  @media (prefers-reduced-motion: reduce) {
    .strip { transition: none; }
  }
</style>