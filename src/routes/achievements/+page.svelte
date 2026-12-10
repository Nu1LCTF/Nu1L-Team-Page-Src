<script lang="ts">
  import { achievementYears, championCount, totalRecords, site } from '$lib/data';
  import { reveal } from '$lib/actions';
  import SpaceCanvas from '$lib/components/SpaceCanvas.svelte';
  import Icon from '$lib/components/Icon.svelte';

  let tab = $state<'all' | 'champion'>('all');
  let current = $state(achievementYears[0].time);

  const years = $derived(
    achievementYears.map((y) => ({
      ...y,
      records: tab === 'champion' ? y.records.filter((r) => r.isChampion) : y.records
    }))
  );
  const active = $derived(years.find((y) => y.time === current) ?? years[0]);
  const shownTotal = $derived(
    tab === 'champion' ? championCount : totalRecords
  );
</script>

<svelte:head>
  <title>优异战绩 — Nu1L Team</title>
  <meta name="description" content="Nu1L Team 历年 CTF 战绩：{totalRecords} 条记录，{championCount} 个冠军，DEFCON CTF 决赛全球第四。" />
</svelte:head>

<section class="banner">
  <div class="banner-globe" aria-hidden="true">
    <SpaceCanvas variant="globe" hue="--ice" />
  </div>
  <div class="veil"></div>
  <div class="container banner-inner" use:reveal>
    <span class="kicker">0x03 // excellent record</span>
    <h1>{site.titles.excellentRecord.zh}</h1>
    <p class="en mono">{site.titles.excellentRecord.en}</p>
    <div class="summary">
      <span class="chip">{totalRecords} 条战绩</span>
      <span class="chip warm">{championCount} 个冠军</span>
      <span class="chip violet">2016 — 2025</span>
    </div>
  </div>
</section>

<section class="container body">
  <div class="tabs" role="tablist" aria-label="战绩筛选" use:reveal>
    <button class="tab" class:on={tab === 'all'} onclick={() => (tab = 'all')} role="tab" aria-selected={tab === 'all'}>全部战绩</button>
    <button class="tab" class:on={tab === 'champion'} onclick={() => (tab = 'champion')} role="tab" aria-selected={tab === 'champion'}>冠军战绩</button>
    <span class="shown mono">{shownTotal} records</span>
  </div>

  <div class="layout">
    <aside class="rail glass" use:reveal>
      <div class="rail-line" aria-hidden="true"></div>
      {#each years as y}
        <button
          class="year-btn"
          class:on={current === y.time}
          class:empty={y.records.length === 0}
          onclick={() => (current = y.time)}
          aria-current={current === y.time}
        >
          <span class="dot" aria-hidden="true"><i></i></span>
          <span class="t mono">{y.time}</span>
          <span class="n mono">{y.records.length}</span>
        </button>
      {/each}
    </aside>

    <div class="panel card" use:reveal={{ delay: 100 }}>
      {#key active.time + tab}
        <div class="panel-inner">
          <div class="big-year gradient-text mono">{active.time}</div>
          {#if active.records.length}
            <ul>
              {#each active.records as r, i}
                <li style:animation-delay={`${i * 55}ms`}>
                  <svg class="arr" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14m-6-6l6 6-6 6"/></svg>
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
            </ul>
          {:else}
            <p class="none mono">*(null) — 该年份暂无冠军记录</p>
          {/if}
        </div>
      {/key}
    </div>
  </div>
</section>

<style>
  .banner {
    position: relative;
    margin-top: var(--header-h);
    border-radius: 0 0 28px 28px;
    overflow: hidden;
    min-height: 300px;
    display: flex;
    align-items: center;
  }
  .banner-globe {
    position: absolute;
    right: -40px;
    top: 50%;
    translate: 0 -50%;
    width: 460px;
    height: 460px;
    opacity: 0.55;
    mask-image: radial-gradient(ellipse 62% 62% at 50% 50%, black 35%, transparent 74%);
    -webkit-mask-image: radial-gradient(ellipse 62% 62% at 50% 50%, black 35%, transparent 74%);
  }
  .veil { position: absolute; inset: 0; background: linear-gradient(100deg, rgba(var(--veil), 0.92) 15%, rgba(var(--veil), 0.5) 65%, rgba(var(--veil), 0.78)); }
  .banner-inner { position: relative; z-index: 2; padding: 64px 0; }
  .banner-inner h1 { font-size: clamp(36px, 5vw, 56px); margin: 12px 0 8px; letter-spacing: 0.06em; }
  .en { font-size: 12px; letter-spacing: 0.3em; color: var(--muted); margin-bottom: 24px; }
  .summary { display: flex; gap: 10px; flex-wrap: wrap; }
  .chip.warm { color: var(--warm); border-color: color-mix(in srgb, var(--warm) 30%, transparent); background: color-mix(in srgb, var(--warm) 7%, transparent); }
  .chip.violet { color: var(--violet); border-color: color-mix(in srgb, var(--violet) 30%, transparent); background: color-mix(in srgb, var(--violet) 7%, transparent); }

  .body { padding-top: 44px; }
  .tabs { display: flex; align-items: center; gap: 10px; margin-bottom: 30px; }
  .tab {
    padding: 10px 26px;
    border-radius: 999px;
    border: 1px solid var(--line);
    background: transparent;
    color: var(--muted);
    font-size: 14.5px;
    transition: all 0.3s;
  }
  .tab:hover { color: var(--ink); border-color: var(--line-strong); }
  .tab.on {
    color: #fff;
    background: linear-gradient(100deg, var(--blue), color-mix(in srgb, var(--blue) 60%, transparent));
    border-color: transparent;
    box-shadow: 0 8px 24px -10px color-mix(in srgb, var(--blue) 80%, transparent);
  }
  :global([data-theme='light']) .tab.on { background: var(--blue); }
  .t-ic { display: inline-flex; }
  .shown { margin-left: auto; font-size: 12px; letter-spacing: 0.14em; color: var(--faint); }

  .layout { display: grid; grid-template-columns: 200px 1fr; gap: 26px; align-items: start; }
  .rail {
    position: sticky;
    top: calc(var(--header-h) + 20px);
    border-radius: 18px;
    padding: 22px 16px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: calc(100vh - 140px);
    overflow-y: auto;
  }
  .rail-line {
    position: absolute;
    left: 27px;
    top: 34px;
    bottom: 34px;
    width: 1px;
    background: linear-gradient(180deg, transparent, var(--line-strong) 10%, var(--line-strong) 90%, transparent);
  }
  .year-btn {
    position: relative;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 9px 10px;
    border-radius: 11px;
    background: none;
    border: none;
    color: var(--muted);
    transition: all 0.25s;
    text-align: left;
  }
  .year-btn:hover { background: color-mix(in srgb, var(--muted) 6%, transparent); color: var(--ink); }
  .year-btn .dot {
    width: 14px; height: 14px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    background: color-mix(in srgb, var(--blue) 18%, transparent);
    flex-shrink: 0;
    transition: all 0.3s;
  }
  .year-btn .dot i { width: 5px; height: 5px; border-radius: 50%; background: var(--faint); transition: all 0.3s; }
  .year-btn .t { font-size: 15.5px; font-weight: 500; }
  .year-btn .n { margin-left: auto; font-size: 11px; opacity: 0.6; }
  .year-btn.on { color: var(--ink); background: color-mix(in srgb, var(--blue) 10%, transparent); }
  .year-btn.on .dot { background: color-mix(in srgb, var(--blue) 40%, transparent); box-shadow: 0 0 14px color-mix(in srgb, var(--ice) 60%, transparent); }
  .year-btn.on .dot i { background: #fff; }
  .year-btn.on .t { color: var(--ice); }
  .year-btn.empty { opacity: 0.45; }

  .panel { padding: clamp(28px, 4vw, 52px); min-height: 480px; overflow: hidden; }
  .panel-inner { animation: panel-in 0.5s var(--ease-out); }
  @keyframes panel-in { from { opacity: 0; transform: translateY(16px); } }
  .big-year {
    font-size: clamp(48px, 6vw, 76px);
    font-weight: 700;
    line-height: 1;
    margin-bottom: 34px;
  }
  .panel ul { display: flex; flex-direction: column; gap: 4px; }
  .panel li {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 12px;
    font-size: 15.5px;
    color: color-mix(in srgb, var(--ink) 88%, transparent);
    animation: row-in 0.5s var(--ease-out) backwards;
    transition: background 0.25s;
    flex-wrap: wrap;
  }
  .panel li:hover { background: color-mix(in srgb, var(--muted) 5%, transparent); }
  @keyframes row-in { from { opacity: 0; transform: translateX(-16px); } }
  .arr { color: var(--violet); flex-shrink: 0; }
  .comp { line-height: 1.5; }
  .score { margin-left: auto; color: var(--muted); white-space: nowrap; display: inline-flex; align-items: center; gap: 6px; }
  .score.champion {
    color: var(--warm);
    font-weight: 600;
    padding: 3px 14px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--warm) 8%, transparent);
    border: 1px solid color-mix(in srgb, var(--warm) 28%, transparent);
    text-shadow: 0 0 18px color-mix(in srgb, var(--warm) 50%, transparent);
  }
  .none { color: var(--faint); padding: 30px 0; letter-spacing: 0.06em; }

  @media (min-width: 1920px) {
    .layout { grid-template-columns: 250px 1fr; gap: 34px; }
    .panel li { font-size: 17px; padding: 14px 18px; }
    .big-year { font-size: 96px; }
    .banner-inner h1 { font-size: 64px; }
    .year-btn .t { font-size: 17px; }
  }

  @media (max-width: 860px) {
    .layout { grid-template-columns: 1fr; }
    .rail {
      position: static;
      flex-direction: row;
      overflow-x: auto;
      max-height: none;
      padding: 12px;
    }
    .rail-line { display: none; }
    .year-btn { flex-shrink: 0; }
    .year-btn .n { display: none; }
    .shown { display: none; }
  }
</style>