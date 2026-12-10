/** IntersectionObserver-based scroll reveal action (Svelte use:reveal) */
export function reveal(
  node: HTMLElement,
  opts: { delay?: number; y?: number; once?: boolean; threshold?: number } = {}
) {
  const { delay = 0, once = true, threshold = 0.15 } = opts;
  node.classList.add('rv');
  node.style.setProperty('--rv-delay', `${delay}ms`);

  if (typeof window === 'undefined') return {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    node.classList.add('rv-in');
    return {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          node.classList.add('rv-in');
          if (once) io.unobserve(node);
        } else if (!once) {
          node.classList.remove('rv-in');
        }
      }
    },
    { threshold, rootMargin: '0px 0px -8% 0px' }
  );
  io.observe(node);
  return {
    destroy() {
      io.disconnect();
    }
  };
}

/** dynamic mask sweep action (use:sweep) — scroll-triggered mask reveal */
export function sweep(node: HTMLElement, opts: { delay?: number } = {}) {
  node.classList.add('mk');
  node.style.setProperty('--mk-delay', `${opts.delay ?? 0}ms`);
  if (typeof window === 'undefined') return {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    node.classList.add('mk-in');
    return {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          node.classList.add('mk-in');
          io.unobserve(node);
        }
      }
    },
    { threshold: 0.2 }
  );
  io.observe(node);
  return { destroy: () => io.disconnect() };
}

/** animated number counter action */
export function counter(node: HTMLElement, opts: { to: number; duration?: number; suffix?: string }) {
  const { to, duration = 1600, suffix = '' } = opts;
  if (typeof window === 'undefined') return {};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0;
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      if (reduced) {
        node.textContent = to + suffix;
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 4);
        node.textContent = Math.round(to * eased) + suffix;
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    },
    { threshold: 0.4 }
  );
  io.observe(node);
  return {
    destroy() {
      io.disconnect();
      cancelAnimationFrame(raf);
    }
  };
}