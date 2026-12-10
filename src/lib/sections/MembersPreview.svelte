<script lang="ts">
  import { members, site } from '$lib/data';
  import { reveal } from '$lib/actions';
  import SectionHead from '$lib/components/SectionHead.svelte';
  import MemberCard from '$lib/components/MemberCard.svelte';

  let { onJoin }: { onJoin: () => void } = $props();

  const half = Math.ceil(members.length / 2);
  const rowA = members.slice(0, half);
  const rowB = members.slice(half);
</script>

<section class="members-sec" id="members">
  <div class="container">
    <SectionHead zh={site.titles.member.zh} en={site.titles.member.en}>
      {#snippet actions()}
        <button class="btn btn-ghost btn-sm" onclick={onJoin}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
          加入我们
        </button>
        <a class="btn btn-primary btn-sm" href="/members">
          查看所有 {members.length} 位队员
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14m-6-6l6 6-6 6"/></svg>
        </a>
      {/snippet}
    </SectionHead>
  </div>

  <div class="rows" use:reveal>
    <div class="mq" style:--mq-dur="120s" style:--mq-gap="22px">
      <div class="mq-track">
        {#each [...rowA, ...rowA] as m, i}
          <MemberCard member={m} compact />
        {/each}
      </div>
    </div>
    <div class="mq mq-reverse" style:--mq-dur="150s" style:--mq-gap="22px">
      <div class="mq-track">
        {#each [...rowB, ...rowB] as m, i}
          <MemberCard member={m} compact />
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .members-sec { padding: 120px 0 40px; position: relative; }
  .rows { display: flex; flex-direction: column; gap: 22px; }
  .rows :global(.member-card) { width: 220px; }
  .rows :global(.inner) { height: 285px; }
  .rows :global(.avatar-ring) { width: 100px; height: 100px; }
</style>