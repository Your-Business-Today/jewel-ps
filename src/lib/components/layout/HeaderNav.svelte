<script>
	import { page } from '$app/stores';
	import { nav } from '$lib/site.js';
	import { isCurrentSection } from '$lib/navigation.js';
</script>

<nav class="hidden items-center gap-5 xl:flex 2xl:gap-8" aria-label="Primary">
	{#each nav as item}
		{@const active = isCurrentSection(item.href, $page.url.pathname)}
		<a
			href={item.href}
			class="relative whitespace-nowrap font-display text-[14px] font-medium 2xl:text-[15px] tracking-wide transition hover:text-gold {active ? 'text-gold' : 'text-white/85'}"
			aria-current={active ? 'page' : undefined}
		>
			{item.label}
			<span class="absolute -bottom-2 left-0 h-px bg-gold transition-all duration-300 {active ? 'w-full' : 'w-0'}"></span>
		</a>
	{/each}
</nav>
