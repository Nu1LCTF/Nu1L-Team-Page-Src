<script lang="ts">
  import { reveal } from '$lib/actions';

  /** Stroke-only ring gauge (line-art data viz). */
  let {
    value,
    total,
    label,
    hue = '--warm'
  }: { value: number; total: number; label: string; hue?: string } = $props();

  const R = 52;
  const C = 2 * Math.PI * R;
  const pct = total > 0 ? value / total : 0;
</script>

<div class="gauge" use:reveal style:--gh={`var(${hue})`} style:--c={C}>
  <svg viewBox="0 0 128 128" role="img" aria-label={`${label} ${value}/${total}`}>
    <circle class="track" cx="64" cy="64" r={R} />
    <circle
      class="val"
      cx="64"
      cy="64"
      r={R}
      stroke-dasharray={C}
      stroke-dashoffset={C * (1 - pct)}
      transform="rotate(-90 64 64)"
    />
    <circle class="tick" cx="64" cy="12" r="2" />
  </svg>
  <div class="mid mono">
    <b>{Math.round(pct * 100)}%</b>
    <span>{value}/{total}</span>
  </div>
  <span class="lb">{label}</span>
</div>

<style>
  .gauge { position: relative; width: 132px; text-align: center; }
  svg { width: 100%; height: auto; display: block; }
  .track { fill: none; stroke: var(--line); stroke-width: 2; }
  .val {
    fill: none;
    stroke: var(--gh);
    stroke-width: 3;
    stroke-linecap: round;
    transition: stroke-dashoffset 1.6s var(--ease-out) 0.2s;
    filter: drop-shadow(0 0 6px color-mix(in srgb, var(--gh) 55%, transparent));
  }
  .gauge:not(:global(.rv-in)) .val { stroke-dashoffset: var(--c, 326.7) !important; }
  .tick { fill: var(--gh); opacity: 0.7; }
  .mid {
    position: absolute; inset: 0 0 auto 0; top: 34px;
    display: flex; flex-direction: column; line-height: 1.3;
  }
  .mid b { font-size: 24px; font-weight: 600; color: var(--gh); }
  .mid span { font-size: 11px; color: var(--faint); letter-spacing: 0.1em; }
  .lb { display: block; margin-top: 8px; font-size: 13px; color: var(--muted); letter-spacing: 0.08em; }
</style>