<script lang="ts">
  import { site, championCount } from '$lib/data';
  import { reveal, counter, sweep } from '$lib/actions';

  const KEYWORDS = [
    '2015年', 'NULL', '《从0到1：CTFer成长之路》', '《内网渗透体系建设》', '100余人',
    'DEFCON CTF决赛', '全球第七名', 'N1CTF', '空指针挑战赛', '“巅峰极客”', '“广诚市”',
    'Pwn2own', 'Geekpwn', '天府杯', 'HITCON', 'KCON', 'Blackhat'
  ];

  function highlight(text: string): string {
    const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    let out = esc(text);
    for (const kw of KEYWORDS) {
      out = out.split(esc(kw)).join(`<span class="hl">${esc(kw)}</span>`);
    }
    return out;
  }

  const stats = [
    { value: 2015, suffix: '', label: '战队成立', sub: 'EST. SINCE' },
    { value: 100, suffix: '+', label: '现役成员', sub: 'MEMBERS' },
    { value: championCount, suffix: '', label: '冠军头衔', sub: 'CHAMPIONS' },
    { value: 4, suffix: 'th', label: 'DEFCON CTF 全球', sub: 'BEST FINISH · 2025' }
  ];
</script>

<section id="intro" class="intro">
  <div class="aurora intro-aurora"></div>
  <div class="container grid">
    <div class="left">
      <div class="sticky" use:reveal>
        <span class="kicker">0x01 // about</span>
        <h2 use:sweep={{ delay: 100 }}>{site.titles.introduction.zh}</h2>
        <span class="en mono">{site.titles.introduction.en}</span>

        <div class="terminal glass">
          <div class="t-bar"><i></i><i></i><i></i><span class="mono">nu1l@team: ~</span></div>
          <div class="t-body mono">
            <p><span class="prompt">$</span> whoami</p>
            <p class="out">nu1l — from NULL to one</p>
            <p><span class="prompt">$</span> cat /proc/team</p>
            <p class="out">since&nbsp;&nbsp;: 2015</p>
            <p class="out">members: 100+</p>
            <p class="out">status : <span class="ok">pwnning…</span><span class="cursor">▌</span></p>
          </div>
        </div>

        <div class="books">
          {#each site.books as book, i}
            <a class="book glass" href={book.href} target="_blank" rel="noopener" use:reveal={{ delay: 150 + i * 100 }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
              <span>{book.title}</span>
              <svg class="arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
            </a>
          {/each}
        </div>
      </div>
    </div>

    <div class="right">
      {#each site.intro as para, i}
        <p class="para" use:reveal={{ delay: i * 140 }}>{@html highlight(para)}</p>
      {/each}

      <div class="stats">
        {#each stats as s, i}
          <div class="stat card" use:reveal={{ delay: i * 110 }}>
            <span class="num gradient-text" use:counter={{ to: s.value, suffix: s.suffix }}>{s.value}{s.suffix}</span>
            <span class="label">{s.label}</span>
            <span class="sub mono">{s.sub}</span>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .intro { position: relative; padding: 130px 0 40px; }
  .intro-aurora {
    width: 700px; height: 700px;
    right: -260px; top: -120px;
    background: radial-gradient(circle, color-mix(in srgb, var(--blue) 14%, transparent), transparent 65%);
  }
  .grid {
    display: grid;
    grid-template-columns: 380px 1fr;
    gap: clamp(40px, 6vw, 96px);
    align-items: start;
  }
  .sticky { position: sticky; top: 110px; }
  .left h2 { font-size: clamp(32px, 3.6vw, 44px); margin-top: 14px; letter-spacing: 0.05em; }
  .en { display: block; margin-top: 8px; font-size: 12px; letter-spacing: 0.3em; color: var(--faint); text-transform: uppercase; }

  .terminal {
    margin-top: 34px;
    border-radius: 14px;
    overflow: hidden;
    font-size: 13px;
  }
  .t-bar {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 10px 14px;
    border-bottom: 1px solid var(--line);
    background: color-mix(in srgb, var(--muted) 4%, transparent);
  }
  .t-bar i { width: 9px; height: 9px; border-radius: 50%; background: color-mix(in srgb, var(--muted) 25%, transparent); }
  .t-bar i:first-child { background: rgba(255, 120, 120, 0.55); }
  .t-bar i:nth-child(2) { background: rgba(255, 200, 100, 0.55); }
  .t-bar i:nth-child(3) { background: rgba(100, 220, 150, 0.55); }
  .t-bar span { margin-left: 8px; font-size: 11px; color: var(--faint); }
  .t-body { padding: 16px 18px 18px; line-height: 1.9; color: var(--muted); }
  .prompt { color: var(--teal); margin-right: 8px; }
  .out { padding-left: 20px; }
  .ok { color: var(--ice); }
  .cursor { color: var(--teal); animation: blink 1.1s steps(2) infinite; }
  @keyframes blink { 50% { opacity: 0; } }

  .books { margin-top: 22px; display: flex; flex-direction: column; gap: 10px; }
  .book {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 13px 16px;
    border-radius: 13px;
    font-size: 14px;
    color: var(--muted);
    transition: all 0.3s var(--ease-out);
  }
  .book:hover { color: var(--ink); border-color: color-mix(in srgb, var(--ice) 40%, transparent); transform: translateX(4px); }
  .book svg:first-child { color: var(--ice); flex-shrink: 0; }
  .book .arrow { margin-left: auto; color: var(--faint); transition: color 0.3s; flex-shrink: 0; }
  .book:hover .arrow { color: var(--teal); }

  .right { padding-top: 8px; }
  .para {
    font-size: clamp(15.5px, 1.4vw, 17.5px);
    line-height: 2.15;
    color: color-mix(in srgb, var(--ink) 82%, transparent);
    text-align: justify;
  }
  .para + .para { margin-top: 30px; }
  .para :global(.hl) {
    color: var(--ink);
    font-weight: 600;
    background: linear-gradient(transparent 62%, color-mix(in srgb, var(--blue) 28%, transparent) 62%);
    padding: 0 2px;
    border-radius: 2px;
  }

  .stats {
    margin-top: 56px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
  .stat {
    padding: 24px 18px 20px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    text-align: center;
  }
  .num {
    font-family: var(--font-display);
    font-size: clamp(30px, 3vw, 42px);
    font-weight: 700;
    letter-spacing: -0.01em;
    line-height: 1.1;
  }
  .label { font-size: 14px; color: var(--ink); margin-top: 6px; }
  .sub { font-size: 9.5px; letter-spacing: 0.18em; color: var(--faint); }

  @media (max-width: 1024px) {
    .grid { grid-template-columns: 1fr; }
    .sticky { position: static; }
    .terminal { max-width: 420px; }
    .books { flex-direction: row; flex-wrap: wrap; }
    .book { flex: 1; min-width: 240px; }
  }
  @media (max-width: 640px) {
    .intro { padding-top: 90px; }
    .stats { grid-template-columns: repeat(2, 1fr); }
  }
</style>