<script lang="ts">
  import type { Member } from '$lib/data';
  import { tagColor } from '$lib/data';

  let { member, compact = false }: { member: Member; compact?: boolean } = $props();

  let el: HTMLElement;
  function onMove(e: MouseEvent) {
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${-py * 7}deg`);
    el.style.setProperty('--ry', `${px * 9}deg`);
    el.style.setProperty('--gx', `${(px + 0.5) * 100}%`);
    el.style.setProperty('--gy', `${(py + 0.5) * 100}%`);
  }
  function onLeave() {
    el?.style.setProperty('--rx', '0deg');
    el?.style.setProperty('--ry', '0deg');
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<li
  class="member-card"
  class:compact
  bind:this={el}
  onmousemove={onMove}
  onmouseleave={onLeave}
>
  <a
    class="inner"
    href={member.site || undefined}
    target={member.site ? '_blank' : undefined}
    rel={member.site ? 'noopener' : undefined}
    aria-label={member.nickname}
  >
    <div class="glow" aria-hidden="true"></div>
    <div class="avatar-ring">
      <img src={member.avatar} alt={member.nickname} loading="lazy" decoding="async" width="180" height="180" />
    </div>
    <div class="meta">
      <p class="nick">{member.nickname}</p>
      <p class="desc" title={member.description}>{member.description}</p>
    </div>
    <div class="foot">
      <span class="chip" style:color={tagColor(member.tag)} style:border-color={`color-mix(in srgb, ${tagColor(member.tag)} 30%, transparent)`}>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20.6 13.4L12 22l-9-9V3h10l7.6 7.6a2 2 0 010 2.8z"/><circle cx="7.5" cy="7.5" r="1.5" fill="currentColor"/></svg>
        {member.tag}
      </span>
      {#if member.site}
        <span class="site" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M10 14a5 5 0 007.07 0l3-3a5 5 0 00-7.07-7.07l-1.5 1.5"/><path d="M14 10a5 5 0 00-7.07 0l-3 3a5 5 0 007.07 7.07l1.5-1.5"/></svg>
        </span>
      {/if}
    </div>
  </a>
</li>

<style>
  .member-card {
    perspective: 900px;
    flex-shrink: 0;
    width: 240px;
  }
  .inner {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    height: 330px;
    padding: 30px 22px 22px;
    border-radius: 20px;
    background: linear-gradient(165deg, var(--card-a), var(--card-b));
    border: 1px solid var(--line);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
    transform-style: preserve-3d;
    transition: transform 0.25s ease-out, border-color 0.35s, box-shadow 0.35s;
    overflow: hidden;
  }
  .inner:hover {
    border-color: color-mix(in srgb, var(--ice) 40%, transparent);
    box-shadow: 0 24px 60px -22px color-mix(in srgb, var(--blue) 45%, transparent);
  }
  .glow {
    position: absolute;
    inset: 0;
    background: radial-gradient(240px circle at var(--gx, 50%) var(--gy, 50%), color-mix(in srgb, var(--ice) 12%, transparent), transparent 65%);
    opacity: 0;
    transition: opacity 0.35s;
    pointer-events: none;
  }
  .inner:hover .glow { opacity: 1; }

  .avatar-ring {
    position: relative;
    width: 128px;
    height: 128px;
    border-radius: 50%;
    padding: 3px;
    background: conic-gradient(from 210deg, color-mix(in srgb, var(--ice) 70%, transparent), color-mix(in srgb, var(--ice) 12%, transparent) 50%, color-mix(in srgb, var(--ice) 70%, transparent));
    transition: transform 0.4s var(--ease-out);
  }
  .inner:hover .avatar-ring { transform: scale(1.05) translateZ(24px); }
  .avatar-ring img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid var(--bg-1);
    background: var(--bg-2);
  }

  .meta { text-align: center; width: 100%; }
  .nick {
    font-family: var(--font-display);
    font-size: 19px;
    font-weight: 600;
    letter-spacing: 0.01em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: color 0.3s;
  }
  .inner:hover .nick { color: var(--ice); }
  .desc {
    margin-top: 4px;
    color: var(--muted);
    font-size: 13.5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .foot {
    margin-top: auto;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .site {
    display: flex;
    padding: 7px;
    border-radius: 9px;
    color: var(--faint);
    border: 1px solid transparent;
    transition: all 0.3s;
  }
  .inner:hover .site { color: var(--teal); border-color: var(--line); background: color-mix(in srgb, var(--teal) 6%, transparent); }

  .compact .inner { height: 300px; padding: 24px 18px 18px; }
  .compact .avatar-ring { width: 108px; height: 108px; }

  @media (max-width: 640px) {
    .member-card { width: 200px; }
    .inner { height: 290px; }
    .avatar-ring { width: 104px; height: 104px; }
  }
</style>