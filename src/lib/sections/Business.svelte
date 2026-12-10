<script lang="ts">
  import { site } from '$lib/data';
  import { reveal } from '$lib/actions';
  import SpaceCanvas from '$lib/components/SpaceCanvas.svelte';

  let btn: HTMLAnchorElement;
  function magnet(e: MouseEvent) {
    if (!btn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x * 0.22}px, ${y * 0.3}px)`;
  }
  function reset() {
    if (btn) btn.style.transform = '';
  }
</script>

<section class="business" id="business">
  <div class="container">
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="panel" use:reveal onmousemove={magnet} onmouseleave={reset}>
      <div class="bg" aria-hidden="true"><SpaceCanvas variant="nebula" density={0.6} /></div>
      <div class="tint" aria-hidden="true"></div>
      <div class="aurora biz-aurora" aria-hidden="true"></div>
      <div class="text">
        <span class="kicker">0x06 // contact</span>
        <h2>{site.business.title}</h2>
        <p>{site.business.desc}</p>
      </div>
      <a
        class="btn btn-primary"
        bind:this={btn}
        href={`mailto:${site.business.targetEmail}`}
      >
        发送邮件
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
      </a>
    </div>
  </div>
</section>

<style>
  .business { padding: 120px 0 20px; }
  .panel {
    position: relative;
    overflow: hidden;
    border-radius: 26px;
    border: 1px solid var(--line-strong);
    padding: clamp(40px, 6vw, 72px) clamp(28px, 6vw, 80px);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 36px;
    flex-wrap: wrap;
    box-shadow: 0 30px 90px -30px color-mix(in srgb, var(--blue) 30%, transparent);
  }
  .bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.5;
  }
  .tint {
    position: absolute;
    inset: 0;
    background: linear-gradient(100deg, rgba(var(--veil), 0.92) 20%, rgba(var(--veil), 0.65) 60%, color-mix(in srgb, var(--blue) 30%, transparent));
  }
  .biz-aurora {
    width: 420px; height: 420px;
    right: -100px; bottom: -200px;
    background: radial-gradient(circle, color-mix(in srgb, var(--teal) 30%, transparent), transparent 65%);
  }
  .text { position: relative; z-index: 2; max-width: 640px; }
  .text h2 {
    font-size: clamp(28px, 3.6vw, 42px);
    margin: 12px 0 10px;
    letter-spacing: 0.05em;
  }
  .text p { color: var(--muted); font-size: clamp(14.5px, 1.4vw, 17px); }
  .panel .btn { position: relative; z-index: 2; transition: transform 0.3s ease-out, box-shadow 0.35s; }
</style>