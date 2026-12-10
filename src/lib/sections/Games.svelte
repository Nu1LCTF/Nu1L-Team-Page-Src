<script lang="ts">
  import { site } from '$lib/data';
  import { reveal } from '$lib/actions';
  import SectionHead from '$lib/components/SectionHead.svelte';

  const games = [...site.games, ...site.games];
</script>

<section class="games" id="games">
  <div class="container">
    <SectionHead zh={site.titles.historyGame.zh} en={site.titles.historyGame.en} />
  </div>
  <div class="mq" style:--mq-dur="46s" style:--mq-gap="26px" use:reveal>
    <div class="mq-track">
      {#each games as g}
        <div class="game card">
          <img src={g.logo} alt={g.title} loading="lazy" decoding="async" />
          <span>{g.title}</span>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .games { padding: 110px 0 30px; }
  .game {
    flex-shrink: 0;
    width: 250px;
    height: 150px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    padding: 22px;
  }
  .game img {
    max-height: 64px;
    max-width: 170px;
    width: auto;
    object-fit: contain;
    filter: grayscale(0.35) brightness(0.95);
    transition: filter 0.4s, transform 0.4s var(--ease-out);
  }
  .game:hover img { filter: none; transform: scale(1.06); }
  .game span {
    font-size: 14px;
    letter-spacing: 0.08em;
    color: var(--muted);
    transition: color 0.3s;
  }
  .game:hover span { color: var(--ink); }
</style>