<script>
	import { contact, site } from '$lib/site.js';
	import HeaderNav from './HeaderNav.svelte';
	import MenuButton from './MenuButton.svelte';

	let { isAdmin, scrolled, menuOpen, ontogglemenu } = $props();
</script>

<!-- No backdrop-filter here: it would become the containing block for the fixed menu -->
<header class="{isAdmin ? 'relative z-50 bg-night' : `fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled && !menuOpen ? 'bg-night/95 shadow-[0_1px_0_0_rgba(255,255,255,0.06)]' : 'bg-transparent'}`}">
	<div class="container-site flex items-center justify-between transition-[padding] duration-500 {scrolled || isAdmin ? 'py-3.5' : 'py-5 lg:py-7'}">
		<a href="/" class="relative z-[70] flex items-center" aria-label="Jewel Property Serve — home">
			<img src={site.logo} alt="Jewel Property Serve" class="h-9 w-auto sm:h-10 lg:h-12" width="290" height="94" />
		</a>

		<HeaderNav />

		<div class="hidden items-center gap-7 xl:flex">
			<a href={contact.phoneHref} class="hidden whitespace-nowrap font-display text-[15px] font-semibold text-white transition hover:text-gold min-[1700px]:inline">{contact.phone}</a>
			<a href="/contact" class="btn-gold whitespace-nowrap !px-6 !py-3">Free quote</a>
		</div>

		<MenuButton {menuOpen} ontoggle={ontogglemenu} />
	</div>
</header>
