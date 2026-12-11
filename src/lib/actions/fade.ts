export function fade(node: HTMLElement) {
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	// Content already on screen (or above it) stays visible
	if (node.getBoundingClientRect().top < innerHeight) return;

	node.style.opacity = '0';

	const observer = new IntersectionObserver(([entry]) => {
		if (!entry.isIntersecting) return;
		node.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' });
		node.style.opacity = '';
		observer.disconnect();
	});
	observer.observe(node);

	return { destroy: () => observer.disconnect() };
}
