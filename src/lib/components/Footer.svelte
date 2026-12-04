<script lang="ts">
	const currentYear = new Date().getFullYear();
</script>

<footer class="border-border/50 bg-bg-nav/95 mt-auto flex w-full justify-center border-t px-6 py-6">
	<a
		href="/#home"
		class="text-text-muted hover:text-matcha flex items-center gap-2 font-mono text-xs transition-colors sm:text-sm"
	>
		&copy; {currentYear} Wahyu Pratama
		<span class="bg-matcha inline-block h-3.5 w-1.5 motion-safe:animate-pulse" aria-hidden="true"
		></span>
	</a>
</footer>
