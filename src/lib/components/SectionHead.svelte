<script lang="ts">
  import { reveal, sweep } from '$lib/actions';
  import type { Snippet } from 'svelte';

  let {
    zh,
    en,
    actions
  }: { zh: string; en: string; actions?: Snippet } = $props();
</script>

<div class="sec-head" use:reveal>
  <div class="bars"><i></i><i></i></div>
  <h2 use:sweep={{ delay: 120 }}>{zh}</h2>
  <span class="en">{en}</span>
  {#if actions}
    <div class="actions">{@render actions()}</div>
  {/if}
</div>

<style>
  .sec-head { padding-top: 20px; margin-bottom: 54px; }
  .actions {
    margin-top: 26px;
    display: flex;
    gap: 14px;
    justify-content: center;
    flex-wrap: wrap;
  }
</style>