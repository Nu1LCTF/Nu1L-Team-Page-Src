<script lang="ts">
  /** Stroke-only line-art icon set (no emoji, no fills). */
  let {
    name,
    size = 18,
    strokeWidth = 1.6
  }: { name: string; size?: number; strokeWidth?: number } = $props();

  const paths: Record<string, string> = {
    trophy:
      'M8 21h8m-4-4v4m-6-17h12v5a6 6 0 01-12 0V4zm0 2H4a1 1 0 00-1 1v1a4 4 0 004 4h1m10-6h2a1 1 0 011 1v1a4 4 0 01-4 4h-1',
    medal:
      'M12 15a5 5 0 100-10 5 5 0 000 10zm0 0v0m-3.5-9L6 2m12 4l-2.5 4M9 14.5L7.5 22l4.5-2.5L16.5 22 15 14.5',
    flag: 'M5 21V4m0 1h13l-2.5 4L18 13H5',
    sun: 'M12 17a5 5 0 100-10 5 5 0 000 10zm0-15v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4',
    moon: 'M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z',
    mail: 'M3 5h18v14H3zm0 1l9 7 9-7',
    'arrow-right': 'M5 12h14m-6-6l6 6-6 6',
    'arrow-up-right': 'M7 17L17 7M9 7h8v8',
    'arrow-down': 'M12 5v14m-7-7l7 7 7-7',
    plus: 'M12 5v14M5 12h14',
    search: 'M11 18a7 7 0 100-14 7 7 0 000 14zm5-2l5 5',
    link: 'M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1.2 1.2m-2.8 2.5a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1.2-1.2',
    tag: 'M3 3h8l10 10-8 8L3 11zm5 5v.01',
    'chevron-down': 'M2 4l4 4 4-4',
    book: 'M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z',
    users: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2m9-11a4 4 0 100-8 4 4 0 000 8zm11 11v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
    target: 'M12 21a9 9 0 100-18 9 9 0 000 18zm0-5a4 4 0 100-8 4 4 0 000 8zm0-3v.01',
    pulse: 'M2 12h4l3-8 4 16 3-8h6',
    globe: 'M12 21a9 9 0 100-18 9 9 0 000 18zm-9-9h18M12 3a13.5 13.5 0 010 18 13.5 13.5 0 010-18z',
    terminal: 'M4 17l6-5-6-5m8 10h8',
    shield: 'M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z',
    spark: 'M12 2v5m0 10v5M2 12h5m10 0h5M5 5l3.5 3.5m7 7L19 19M19 5l-3.5 3.5m-7 7L5 19'
  };
</script>

<svg
  class="ic"
  width={size}
  height={size}
  viewBox="0 0 24 24"
  stroke-width={strokeWidth}
  aria-hidden="true"
><path d={paths[name] ?? paths.spark} /></svg>