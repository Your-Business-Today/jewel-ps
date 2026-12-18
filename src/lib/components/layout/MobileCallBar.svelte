<script>
	import { contact } from '$lib/site.js';

	let { showCallBar } = $props();
</script>

<div
	class="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-night/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-500 lg:hidden {showCallBar ? 'translate-y-0' : 'translate-y-full'}"
	aria-hidden={!showCallBar}
>
	<div class="flex items-center justify-between gap-4">
		<a href="/contact" class="font-display text-sm font-semibold text-white/85" tabindex={showCallBar ? 0 : -1}>Request a free quote →</a>
		<a href={contact.phoneHref} class="btn-gold !px-5 !py-2.5" tabindex={showCallBar ? 0 : -1}>Call {contact.phone}</a>
	</div>
</div>
