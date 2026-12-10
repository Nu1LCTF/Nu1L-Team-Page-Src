<script lang="ts">
  import { scrollToTarget } from '$lib/scroll';
  let show = $state(false);

  $effect(() => {
    if (typeof window === 'undefined') return;
    const onScroll = () => (show = window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });
</script>

<button
  class="back-top glass"
  class:show
  onclick={() => scrollToTarget(0, 0)}
  aria-label="回到顶部"
>
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5m-7 7l7-7 7 7"/></svg>
</button>

<style>
  .back-top {
    position: fixed;
    right: 28px;
    bottom: 28px;
    z-index: 90;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--ice);
    opacity: 0;
    visibility: hidden;
    transform: translateY(14px);
    transition: all 0.4s var(--ease-out);
  }
  .back-top.show { opacity: 1; visibility: visible; transform: none; }
  .back-top:hover {
    border-color: color-mix(in srgb, var(--ice) 50%, transparent);
    box-shadow: 0 10px 30px -10px color-mix(in srgb, var(--ice) 50%, transparent);
    transform: translateY(-3px);
  }
</style>