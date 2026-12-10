<script lang="ts">
  import { getContext } from 'svelte';
  import { members, memberMatches, TAG_FILTERS, TAG_LABELS, site } from '$lib/data';
  import { reveal } from '$lib/actions';
  import MemberCard from '$lib/components/MemberCard.svelte';
  import SpaceCanvas from '$lib/components/SpaceCanvas.svelte';

  const join = getContext<{ open: () => void }>('join');

  let filter = $state('全部');
  let query = $state('');

  const filtered = $derived(members.filter((m) => memberMatches(m, filter, query)));
  const counts = $derived.by(() => {
    const c: Record<string, number> = { 全部: members.length };
    for (const f of TAG_FILTERS.slice(1)) {
      c[f] = members.filter((m) => memberMatches(m, f, '')).length;
    }
    return c;
  });
</script>

<svelte:head>
  <title>战队队员 — Nu1L Team</title>
  <meta name="description" content="Nu1L Team 全部 {members.length} 位队员：Web、Pwn、逆向、密码学等方向的安全研究者。" />
</svelte:head>

<section class="banner">
  <div class="banner-globe" aria-hidden="true">
    <SpaceCanvas variant="globe" hue="--ice" />
  </div>
  <div class="veil"></div>
  <div class="container banner-inner" use:reveal>
    <span class="kicker">0x04 // team members</span>
    <h1>{site.titles.member.zh}</h1>
    <p class="en mono">{site.titles.member.en} · {members.length} PLAYERS</p>
    <button class="btn btn-primary btn-sm" onclick={join.open}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
      加入我们
    </button>
  </div>
</section>

<section class="container body">
  <div class="toolbar glass" use:reveal>
    <div class="search">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
      <input
        type="search"
        placeholder="搜索 ID / 简介 / 方向…"
        bind:value={query}
        aria-label="搜索队员"
      />
    </div>
    <div class="filters" role="tablist" aria-label="方向筛选">
      {#each TAG_FILTERS as f}
        <button
          class="fchip"
          class:on={filter === f}
          onclick={() => (filter = f)}
          role="tab"
          aria-selected={filter === f}
        >
          {TAG_LABELS[f]}<span class="n mono">{counts[f]}</span>
        </button>
      {/each}
    </div>
  </div>

  <p class="result-count mono" use:reveal>
    {filtered.length} / {members.length} members
  </p>

  {#if filtered.length}
    <ul class="grid">
      {#each filtered as m, i (m.nickname)}
        <div use:reveal={{ delay: (i % 8) * 70, threshold: 0.05 }}>
          <MemberCard member={m} />
        </div>
      {/each}
    </ul>
  {:else}
    <div class="empty glass" use:reveal>
      <p class="mono">*(null) — no member found</p>
      <p>没有匹配的队员，换个关键词试试？</p>
    </div>
  {/if}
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
    right: -60px;
    top: 50%;
    translate: 0 -50%;
    width: 440px;
    height: 440px;
    opacity: 0.5;
    mask-image: radial-gradient(ellipse 62% 62% at 50% 50%, black 35%, transparent 74%);
    -webkit-mask-image: radial-gradient(ellipse 62% 62% at 50% 50%, black 35%, transparent 74%);
  }
  .veil {
    position: absolute;
    inset: 0;
    background: linear-gradient(100deg, rgba(var(--veil), 0.9) 15%, rgba(var(--veil), 0.45) 65%, rgba(var(--veil), 0.75));
  }
  .banner-inner { position: relative; z-index: 2; padding: 64px 0; }
  .banner-inner h1 {
    font-size: clamp(36px, 5vw, 56px);
    margin: 12px 0 8px;
    letter-spacing: 0.06em;
  }
  .en { font-size: 12px; letter-spacing: 0.3em; color: var(--muted); margin-bottom: 26px; }

  .body { padding-top: 44px; }
  .toolbar {
    display: flex;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
    padding: 16px 20px;
    border-radius: 18px;
    position: sticky;
    top: var(--header-h);
    z-index: 20;
  }
  .toolbar::before {
    content: '';
    position: absolute;
    inset: -1px 0 auto 0;
    height: 1px;
    background: var(--bg-0);
  }
  .search {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 16px;
    border-radius: 999px;
    border: 1px solid var(--line);
    background: rgba(var(--veil), 0.5);
    color: var(--faint);
    min-width: 240px;
    flex: 1;
    max-width: 340px;
    transition: border-color 0.3s;
  }
  .search:focus-within { border-color: color-mix(in srgb, var(--ice) 50%, transparent); color: var(--ice); }
  .search input {
    flex: 1;
    background: none;
    border: none;
    outline: none;
    color: var(--ink);
    font-size: 14px;
    font-family: var(--font-body);
  }
  .search input::placeholder { color: var(--faint); }

  .filters { display: flex; gap: 8px; flex-wrap: wrap; }
  .fchip {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 14px;
    border-radius: 999px;
    border: 1px solid var(--line);
    background: transparent;
    color: var(--muted);
    font-size: 13.5px;
    transition: all 0.25s;
  }
  .fchip .n { font-size: 10.5px; opacity: 0.65; }
  .fchip:hover { color: var(--ink); border-color: var(--line-strong); }
  .fchip.on {
    color: #fff;
    background: linear-gradient(100deg, var(--blue), color-mix(in srgb, var(--blue) 62%, transparent));
    border-color: transparent;
    box-shadow: 0 6px 20px -8px color-mix(in srgb, var(--blue) 70%, transparent);
  }
  :global([data-theme='light']) .fchip.on { background: var(--blue); }

  .result-count { margin: 26px 4px 18px; font-size: 12px; letter-spacing: 0.14em; color: var(--faint); }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 22px;
  }
  @media (min-width: 1920px) {
    .grid { grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 28px; }
    .banner-inner h1 { font-size: 64px; }
  }
  .grid :global(.member-card) { width: 100%; }

  .empty {
    padding: 70px 30px;
    border-radius: 20px;
    text-align: center;
    color: var(--muted);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .empty .mono { color: var(--ice); letter-spacing: 0.08em; }

  @media (max-width: 640px) {
    .toolbar { position: static; }
    .grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 14px; }
  }
</style>