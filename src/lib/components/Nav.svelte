<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { site } from '$lib/data';
  import { scrollToTarget } from '$lib/scroll';
  import Icon from '$lib/components/Icon.svelte';

  let scrolled = $state(false);
  let progress = $state(0);
  let menuOpen = $state(false);
  let dropdownOpen = $state(false);
  let theme = $state<'dark' | 'light'>('dark');

  onMount(() => {
    theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  });

  function toggleTheme() {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('nu1l-theme', theme);
    } catch {
      /* private mode */
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'light' ? '#f5f7f6' : '#04070a');
  }

  $effect(() => {
    // close mobile menu on navigation
    page.url.pathname;
    menuOpen = false;
    dropdownOpen = false;
  });

  function onScroll() {
    const y = window.scrollY;
    scrolled = y > 40;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress = max > 0 ? y / max : 0;
  }

  $effect(() => {
    if (typeof window === 'undefined') return;
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });

  $effect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  });

  function handleAnchor(e: MouseEvent, href: string) {
    if (href.startsWith('/#')) {
      const hash = href.slice(1);
      if (page.url.pathname === '/') {
        e.preventDefault();
        scrollToTarget(hash);
      }
    }
  }

  const isExternal = (href?: string) => !!href && !href.startsWith('/');
  const isActive = (href?: string) => {
    if (!href) return false;
    if (href.startsWith('/#')) return page.url.pathname === '/' && page.url.hash === href.slice(1);
    if (href === '/') return page.url.pathname === '/';
    return page.url.pathname.startsWith(href);
  };
</script>

<header class:scrolled>
  <div class="progress" style:transform={`scaleX(${progress})`}></div>
  <nav class="container">
    <a href="/" class="logo" aria-label="Nu1L Team 首页">
      <img src="/images/logo.png" alt="Nu1L Team" width="240" height="80" />
    </a>

    <ul class="links">
      {#each site.nav as item}
        <li
          class:has-children={item.children}
          onmouseenter={() => item.children && (dropdownOpen = true)}
          onmouseleave={() => item.children && (dropdownOpen = false)}
        >
          {#if item.children}
            <button
              class="nav-link"
              class:active={dropdownOpen}
              onclick={() => (dropdownOpen = !dropdownOpen)}
              aria-expanded={dropdownOpen}
            >
              {item.title}
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path d="M1 3l4 4 4-4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
              </svg>
            </button>
            <div class="dropdown" class:open={dropdownOpen}>
              {#each item.children as child}
                <a href={child.href} target="_blank" rel="noopener">{child.title}</a>
              {/each}
            </div>
          {:else}
            <a
              class="nav-link"
              class:active={isActive(item.href)}
              href={item.href}
              target={isExternal(item.href) ? '_blank' : '_self'}
              rel={isExternal(item.href) ? 'noopener' : undefined}
              onclick={(e) => item.href && handleAnchor(e, item.href)}
            >
              {item.title}
            </a>
          {/if}
        </li>
      {/each}
    </ul>

    <button
      class="theme-toggle"
      onclick={toggleTheme}
      aria-label={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
    </button>

    <button
      class="burger"
      class:open={menuOpen}
      onclick={() => (menuOpen = !menuOpen)}
      aria-label="菜单"
      aria-expanded={menuOpen}
    >
      <span></span><span></span><span></span>
    </button>
  </nav>
</header>

<div class="mobile-menu" class:open={menuOpen}>
  <ul>
    {#each site.nav as item, i}
      <li style:transition-delay={`${80 + i * 50}ms`}>
        {#if item.children}
          <span class="m-group">{item.title}</span>
          {#each item.children as child}
            <a href={child.href} target="_blank" rel="noopener" onclick={() => (menuOpen = false)}>
              {child.title} ↗
            </a>
          {/each}
        {:else}
          <a
            href={item.href}
            target={isExternal(item.href) ? '_blank' : '_self'}
            rel={isExternal(item.href) ? 'noopener' : undefined}
            onclick={(e) => {
              if (item.href) handleAnchor(e, item.href);
              menuOpen = false;
            }}
          >
            {item.title}{isExternal(item.href) ? ' ↗' : ''}
          </a>
        {/if}
      </li>
    {/each}
  </ul>
</div>

<style>
  header {
    position: fixed;
    inset: 0 0 auto 0;
    z-index: 100;
    height: var(--header-h);
    transition: background 0.4s, border-color 0.4s, backdrop-filter 0.4s;
    border-bottom: 1px solid transparent;
  }
  header.scrolled {
    background: rgba(var(--veil), 0.72);
    backdrop-filter: blur(20px) saturate(1.5);
    -webkit-backdrop-filter: blur(20px) saturate(1.5);
    border-bottom-color: var(--line);
  }
  .progress {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, color-mix(in srgb, var(--ice) 20%, transparent), var(--ice));
    transform-origin: 0 50%;
    transform: scaleX(0);
  }
  nav {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .logo img {
    height: 52px;
    width: auto;
    object-fit: contain;
    filter: drop-shadow(0 0 18px color-mix(in srgb, var(--blue) 25%, transparent));
    transition: filter 0.3s;
  }
  .logo:hover img { filter: drop-shadow(0 0 24px color-mix(in srgb, var(--ice) 50%, transparent)); }
  :global([data-theme='light']) .logo img, :global([data-theme='light']) .logo:hover img { filter: invert(0.92); }

  .links { display: flex; gap: 6px; align-items: center; }
  .links li { position: relative; }
  .nav-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    border-radius: 999px;
    font-size: 15px;
    color: var(--muted);
    background: none;
    border: none;
    transition: color 0.25s, background 0.25s;
  }
  .nav-link:hover, .nav-link.active { color: var(--ink); background: color-mix(in srgb, var(--muted) 8%, transparent); }
  .nav-link.active { color: var(--ice); }
  .nav-link svg { transition: transform 0.3s; }
  li.has-children:hover .nav-link svg { transform: rotate(180deg); }

  .dropdown {
    position: absolute;
    top: calc(100% + 10px);
    left: 50%;
    translate: -50% 0;
    min-width: 170px;
    padding: 8px;
    border-radius: 14px;
    background: rgba(var(--veil), 0.92);
    border: 1px solid var(--line);
    backdrop-filter: blur(20px);
    box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.8);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-6px);
    transition: all 0.3s var(--ease-out);
  }
  .dropdown.open { opacity: 1; visibility: visible; transform: none; }
  .dropdown a {
    display: block;
    padding: 10px 14px;
    border-radius: 9px;
    font-size: 14px;
    color: var(--muted);
    transition: all 0.2s;
    white-space: nowrap;
  }
  .dropdown a:hover { color: var(--ice); background: color-mix(in srgb, var(--ice) 8%, transparent); }

  .burger {
    display: none;
    flex-direction: column;
    gap: 5px;
    padding: 10px;
    background: none;
    border: none;
  }
  .theme-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 9px;
    margin-left: 10px;
    border-radius: 999px;
    background: none;
    border: 1px solid var(--line);
    color: var(--muted);
    transition: color 0.25s, border-color 0.25s, transform 0.25s;
  }
  .theme-toggle:hover {
    color: var(--ice);
    border-color: var(--line-strong);
    transform: rotate(18deg);
  }
  .burger span {
    width: 22px;
    height: 2px;
    border-radius: 2px;
    background: var(--ink);
    transition: transform 0.35s var(--ease-out), opacity 0.25s;
  }
  .burger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .burger.open span:nth-child(2) { opacity: 0; }
  .burger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

  .mobile-menu {
    position: fixed;
    inset: 0;
    z-index: 99;
    background: rgba(var(--veil), 0.9);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.4s, visibility 0.4s;
  }
  .mobile-menu.open { opacity: 1; visibility: visible; }
  .mobile-menu ul { text-align: center; }
  .mobile-menu li {
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 0.5s var(--ease-out), transform 0.5s var(--ease-out);
  }
  .mobile-menu.open li { opacity: 1; transform: none; }
  .mobile-menu a, .m-group {
    display: block;
    padding: 14px 30px;
    font-size: 22px;
    font-family: var(--font-display);
    color: var(--ink);
  }
  .m-group { color: var(--faint); font-size: 16px; padding-bottom: 0; }
  .mobile-menu a:hover { color: var(--ice); }

  @media (max-width: 900px) {
    .links { display: none; }
    .burger { display: flex; }
    .logo img { height: 44px; }
  }
</style>