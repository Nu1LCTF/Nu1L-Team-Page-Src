<script lang="ts">
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>{page.status} — Nu1L Team</title>
</svelte:head>

<section class="err">
  <div class="aurora e1"></div>
  <div class="aurora e2"></div>
  <div class="inner">
    <p class="mono seg">segmentation fault (core dumped)</p>
    <h1 class="gradient-text">{page.status}</h1>
    <p class="mono ptr">*(0x0000000000000000) → page not found</p>
    <p class="msg">{page.status === 404 ? '这个指针没有指向任何页面。' : page.error?.message ?? '出了点问题。'}</p>
    <a class="btn btn-primary" href="/">
      返回首页
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12l9-9 9 9M5 10v10h14V10"/></svg>
    </a>
  </div>
</section>

<style>
  .err {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    text-align: center;
    padding: 100px 24px 60px;
  }
  .e1 { width: 500px; height: 500px; left: -140px; top: 10%; background: radial-gradient(circle, color-mix(in srgb, var(--blue) 25%, transparent), transparent 65%); }
  .e2 { width: 500px; height: 500px; right: -140px; bottom: 5%; background: radial-gradient(circle, color-mix(in srgb, var(--violet) 20%, transparent), transparent 65%); }
  .inner { position: relative; z-index: 2; }
  .seg { color: var(--danger); font-size: 13px; letter-spacing: 0.14em; margin-bottom: 18px; }
  h1 {
    font-size: clamp(110px, 20vw, 220px);
    font-weight: 700;
    line-height: 1;
    filter: drop-shadow(0 0 50px color-mix(in srgb, var(--blue) 40%, transparent));
  }
  .ptr { color: var(--faint); font-size: 13px; letter-spacing: 0.1em; margin: 20px 0 10px; }
  .msg { color: var(--muted); margin-bottom: 36px; }
</style>