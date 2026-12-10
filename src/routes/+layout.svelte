<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import '@fontsource-variable/inter';
  import '@fontsource-variable/jetbrains-mono';
  import '../app.css';

  import { onMount, setContext } from 'svelte';
  import { afterNavigate } from '$app/navigation';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import Lenis from 'lenis';

  import Nav from '$lib/components/Nav.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import BackToTop from '$lib/components/BackToTop.svelte';
  import JoinModal from '$lib/components/JoinModal.svelte';
  import { setLenis, scrollToTarget } from '$lib/scroll';

  let { children } = $props();
  let joinOpen = $state(false);

  setContext('join', { open: () => (joinOpen = true) });

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis: Lenis | null = null;
    const raf = (time: number) => lenis?.raf(time * 1000);

    if (!reduced) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      setLenis(lenis);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    // refresh once fonts settle (layout shifts)
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      window.removeEventListener('load', onLoad);
      gsap.ticker.remove(raf);
      lenis?.destroy();
      setLenis(null);
    };
  });

  afterNavigate(({ to }) => {
    if (to?.url.hash) {
      setTimeout(() => scrollToTarget(to.url.hash), 60);
    } else {
      window.scrollTo(0, 0);
      ScrollTrigger.refresh();
    }
  });
</script>

<Nav />
<main>
  {@render children()}
</main>
<Footer />
<BackToTop />
<JoinModal bind:open={joinOpen} />
<div class="grain" aria-hidden="true"></div>