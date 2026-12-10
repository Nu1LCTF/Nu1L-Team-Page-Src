<script lang="ts">
  import { site } from '$lib/data';

  let { open = $bindable(false) }: { open: boolean } = $props();

  function close() {
    open = false;
  }
  function confirm() {
    window.location.href = `mailto:${site.join.email}`;
    close();
  }
  function onKey(e: KeyboardEvent) {
    if (e.key === 'Escape') close();
  }

  $effect(() => {
    if (typeof document === 'undefined') return;
    if (open) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  });
</script>

<svelte:window onkeydown={onKey} />

{#if open}
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div class="overlay" onclick={close} role="presentation">
    <div
      class="modal glass"
      role="dialog"
      aria-modal="true"
      aria-label={site.join.title}
      onclick={(e) => e.stopPropagation()}
      onkeydown={() => {}}
    >
      <div class="head">
        <div>
          <span class="kicker">join us</span>
          <h3>{site.join.title}</h3>
        </div>
        <button class="x" onclick={close} aria-label="关闭">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="body">
        <p class="lead">{site.join.lead}</p>
        <p class="sub">{site.join.sub}</p>
        <ul>
          {#each site.join.items as item, i}
            <li style:animation-delay={`${120 + i * 90}ms`}>
              <span class="label">{item.label}</span>
              <span class="hint">{item.hint}</span>
            </li>
          {/each}
        </ul>
        <p class="ps">{site.join.ps}</p>
      </div>
      <div class="foot">
        <button class="btn btn-ghost btn-sm" onclick={close}>取消</button>
        <button class="btn btn-primary btn-sm" onclick={confirm}>
          {site.join.confirmText}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14m-6-6l6 6-6 6"/></svg>
        </button>
      </div>
    </div>
  </div>
{/if}

<style>
  .overlay {
    position: fixed;
    inset: 0;
    z-index: 200;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background: rgba(2, 4, 12, 0.72);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    animation: fade 0.3s var(--ease-out);
  }
  .modal {
    width: min(520px, 100%);
    max-height: 86vh;
    overflow-y: auto;
    border-radius: 22px;
    background: linear-gradient(165deg, var(--card-a), var(--card-b));
    border: 1px solid var(--line-strong);
    box-shadow: 0 40px 120px -30px rgba(0, 0, 0, 0.9), 0 0 60px -20px color-mix(in srgb, var(--blue) 25%, transparent);
    animation: pop 0.45s var(--ease-out);
  }
  @keyframes fade { from { opacity: 0; } }
  @keyframes pop { from { opacity: 0; transform: translateY(26px) scale(0.97); } }

  .head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 26px 28px 18px;
    border-bottom: 1px solid var(--line);
  }
  .head h3 { font-size: 24px; margin-top: 6px; }
  .x {
    padding: 8px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--muted) 6%, transparent);
    border: 1px solid var(--line);
    color: var(--muted);
    transition: all 0.25s;
    display: flex;
  }
  .x:hover { color: var(--ink); border-color: var(--line-strong); transform: rotate(90deg); }

  .body { padding: 22px 28px; }
  .lead { font-size: 17px; font-weight: 600; }
  .sub { color: var(--muted); font-size: 14px; margin-top: 6px; }
  .body ul { margin: 26px 0 18px; display: flex; flex-direction: column; gap: 14px; }
  .body li {
    display: flex;
    align-items: baseline;
    gap: 12px;
    padding: 13px 16px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--blue) 6%, transparent);
    border: 1px solid var(--line);
    animation: slide 0.5s var(--ease-out) backwards;
  }
  @keyframes slide { from { opacity: 0; transform: translateX(-14px); } }
  .label { font-weight: 600; font-size: 15px; white-space: nowrap; }
  .hint { color: var(--faint); font-size: 13px; }
  .ps { color: var(--muted); font-size: 13.5px; }

  .foot {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    padding: 18px 28px 26px;
  }
</style>