<script lang="ts">
  import { site } from '$lib/data';
  import { reveal } from '$lib/actions';
</script>

<footer>
  <div class="divider-glow"></div>
  <div class="container inner" use:reveal>
    <img class="fd-logo" src="/images/fd-logo.png" alt="Nu1L" width="120" height="40" loading="lazy" />
    <p class="copy">{site.copyright}</p>
    <a class="icp" href={site.icp.href} target="_blank" rel="noopener">{site.icp.text}</a>
    <p class="mono null-line">*(null) = 0x0000000000000000</p>
  </div>
</footer>

<style>
  footer { margin-top: 120px; position: relative; }
  .inner {
    padding: 52px 0 44px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    text-align: center;
  }
  .fd-logo { width: 110px; height: auto; opacity: 0.9; margin-bottom: 8px; }
  :global([data-theme='light']) .fd-logo { filter: invert(0.92); }
  .copy { color: var(--muted); font-size: 14px; }
  .icp { color: var(--faint); font-size: 13px; transition: color 0.25s; }
  .icp:hover { color: var(--ice); }
  .null-line {
    margin-top: 14px;
    font-size: 11px;
    letter-spacing: 0.18em;
    color: color-mix(in srgb, var(--faint) 55%, transparent);
  }
</style>