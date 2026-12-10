<script lang="ts">
  import { getContext } from 'svelte';
  import Hero from '$lib/sections/Hero.svelte';
  import Intro from '$lib/sections/Intro.svelte';
  import Milestones from '$lib/sections/Milestones.svelte';
  import Records from '$lib/sections/Records.svelte';
  import MembersPreview from '$lib/sections/MembersPreview.svelte';
  import Games from '$lib/sections/Games.svelte';
  import Business from '$lib/sections/Business.svelte';

  const join = getContext<{ open: () => void }>('join');
</script>

<svelte:head>
  <title>Nu1L Team — 国内顶尖 CTF 联合战队</title>
  <meta name="description" content="Nu1L Team，成立于 2015 年的国内顶尖 CTF 联合战队。《从0到1：CTFer成长之路》、《内网渗透体系建设》作者团队，DEFCON CTF 决赛战队。" />
</svelte:head>

<Hero onJoin={join.open} />
<Intro />
<Milestones />
<Records />
<MembersPreview onJoin={join.open} />
<Games />
<Business />