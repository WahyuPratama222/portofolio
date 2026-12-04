// Svelte action: fades an element in (and slides it up) the first time it scrolls into view.
// Usage: <section use:reveal> or <div use:reveal={{ delay: 120 }}>
export function reveal(node: HTMLElement, options: { delay?: number } = {}) {
	if (typeof IntersectionObserver === 'undefined') return;
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	// Already on screen at load: leave it alone, otherwise it would flash hidden then visible
	if (node.getBoundingClientRect().top < window.innerHeight * 0.9) return;

	node.classList.add('reveal');
	if (options.delay) node.style.transitionDelay = `${options.delay}ms`;

	const observer = new IntersectionObserver(
		([entry]) => {
			if (entry.isIntersecting) {
				node.classList.add('revealed');
				observer.disconnect();
			}
		},
		// Trigger once the element is 40px inside the viewport, no matter how tall it is.
		// A percentage threshold makes tall sections wait far too long on mobile.
		{ threshold: 0, rootMargin: '0px 0px -40px 0px' }
	);
	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
