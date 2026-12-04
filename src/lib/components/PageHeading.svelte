<script lang="ts">
	import { fly } from 'svelte/transition';
	import { prefersReducedMotion } from 'svelte/motion';

	let { command }: { command: string } = $props();
</script>

<!-- Light one-time slide-in, only on client-side navigation -->
<h1
	class="text-text mb-8 text-xl font-bold sm:text-2xl"
	in:fly|global={{ y: 8, duration: prefersReducedMotion.current ? 0 : 300 }}
>
	<span class="text-matcha">$</span>
	{command}
</h1>
