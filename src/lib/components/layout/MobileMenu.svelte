<script>
	import { page } from '$app/stores';
	import { nav, contact } from '$lib/site.js';
	import { isCurrentSection } from '$lib/navigation.js';

	let { menuOpen } = $props();
</script>

<!-- A sibling of the header so it is truly viewport-fixed -->
<div
	id="mobile-menu"
	class="fixed inset-0 z-[60] flex flex-col bg-night transition-opacity duration-300 xl:hidden {menuOpen ? 'visible opacity-100' : 'invisible opacity-0'}"
	aria-hidden={!menuOpen}
>
	<nav class="container-site flex flex-1 flex-col justify-center overflow-y-auto pt-24" aria-label="Mobile">
		{#each nav as item, i}
			{@const active = isCurrentSection(item.href, $page.url.pathname)}
			<a
				href={item.href}
				class="border-b border-white/10 py-3.5 font-display text-[1.75rem] font-semibold leading-none transition-all duration-500 {active ? 'text-gold' : 'text-white'} {menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}"
				style="transition-delay: {menuOpen ? 60 + i * 40 : 0}ms"
				tabindex={menuOpen ? 0 : -1}
			>
				{item.label}
			</a>
		{/each}
	</nav>
	<div class="container-site pb-[max(2rem,env(safe-area-inset-bottom))]">
		<a href={contact.phoneHref} class="btn-gold w-full" tabindex={menuOpen ? 0 : -1}>Call {contact.phone}</a>
		<p class="mt-4 text-center text-xs text-grey">24-hour emergency callout · {contact.email}</p>
	</div>
</div>
