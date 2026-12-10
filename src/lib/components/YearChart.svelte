<script lang="ts">
  import { reveal } from '$lib/actions';

  /** Stroke-only line chart: records & champions per year. Single-hue strokes. */
  let { data }: { data: { year: string; total: number; champions: number }[] } = $props();

  const W = 760, H = 240, PL = 40, PR = 16, PT = 18, PB = 34;
  const max = Math.max(...data.map((d) => d.total), 1);
  const x = (i: number) => PL + (i / Math.max(1, data.length - 1)) * (W - PL - PR);
  const y = (v: number) => PT + (1 - v / max) * (H - PT - PB);
  const line = (key: 'total' | 'champions') =>
    data.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(d[key]).toFixed(1)}`).join(' ');
  const area = `${line('total')} L${x(data.length - 1).toFixed(1)},${H - PB} L${x(0).toFixed(1)},${H - PB} Z`;
  const ticks = [0, Math.round(max / 2), max];
</script>

<figure class="chart card" use:reveal>
  <figcaption>
    <span class="t mono">RECORDS / YEAR</span>
    <span class="legend mono">
      <i class="l1"></i>全部战绩
      <i class="l2"></i>冠军
    </span>
  </figcaption>
  <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="历年战绩数量折线图">
    <defs>
      <linearGradient id="yc-area" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--ice)" stop-opacity="0.22" />
        <stop offset="100%" stop-color="var(--ice)" stop-opacity="0" />
      </linearGradient>
    </defs>
    {#each ticks as t}
      <line class="grid" x1={PL} x2={W - PR} y1={y(t)} y2={y(t)} />
      <text class="tick mono" x={PL - 8} y={y(t) + 4} text-anchor="end">{t}</text>
    {/each}
    <path class="area" d={area} fill="url(#yc-area)" />
    <path class="ln l1" d={line('total')} pathLength="1" />
    <path class="ln l2" d={line('champions')} pathLength="1" />
    {#each data as d, i}
      <circle class="dot d1" cx={x(i)} cy={y(d.total)} r="3" />
      <circle class="dot d2" cx={x(i)} cy={y(d.champions)} r="2.4" />
      <text class="xl mono" x={x(i)} y={H - 12} text-anchor="middle">{d.year}</text>
    {/each}
  </svg>
</figure>

<style>
  .chart { padding: 22px 24px 12px; margin: 0 0 46px; }
  figcaption {
    display: flex; align-items: center; justify-content: space-between;
    gap: 16px; flex-wrap: wrap; margin-bottom: 10px;
  }
  .t { font-size: 12px; letter-spacing: 0.24em; color: var(--faint); }
  .legend { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; color: var(--muted); }
  .legend i { width: 22px; height: 0; border-top: 2px solid; display: inline-block; margin-left: 10px; }
  .legend .l1 { border-color: var(--ice); }
  .legend .l2 { border-color: var(--warm); }
  svg { width: 100%; height: auto; display: block; overflow: visible; }
  .grid { stroke: var(--line); stroke-dasharray: 2 6; stroke-width: 1; }
  .tick, .xl { fill: var(--faint); font-size: 11px; letter-spacing: 0.08em; }
  .ln { fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .ln.l1 { stroke: var(--ice); }
  .ln.l2 { stroke: var(--warm); }
  .ln {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    transition: stroke-dashoffset 1.8s var(--ease-out) 0.2s;
  }
  .chart:global(.rv-in) .ln { stroke-dashoffset: 0; }
  .area { opacity: 0; transition: opacity 1.2s ease 0.9s; }
  .chart:global(.rv-in) .area { opacity: 1; }
  .dot { fill: var(--bg-0); stroke-width: 1.6; opacity: 0; transition: opacity 0.6s ease 1.4s; }
  .d1 { stroke: var(--ice); }
  .d2 { stroke: var(--warm); }
  .chart:global(.rv-in) .dot { opacity: 1; }
  @media (min-width: 1920px) { .chart { padding: 28px 32px 16px; } }
</style>