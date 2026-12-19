<script>
	import { reveal } from '$lib/motion.js';
	import Icon from '$lib/components/Icon.svelte';
	import { sectionTones } from '$lib/section-tones.js';

	const columnsAcross = { 2: '', 3: 'lg:grid-cols-3' };

	/** @type {{ items: { icon: string, title: string, text: string }[], tone?: keyof typeof sectionTones, across?: keyof typeof columnsAcross }} */
	let { items, tone = 'night', across = 3 } = $props();

	const look = $derived(sectionTones[tone]);
</script>

<ul class="mt-14 grid gap-5 sm:grid-cols-2 {columnsAcross[across]}" use:reveal={{ stagger: true }}>
	{#each items as item}
		<li class="{look.card} p-8">
			<span class="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 {look.icon}"><Icon name={item.icon} size={20} /></span>
			<h3 class="mt-6 font-display text-xl font-semibold {look.title}">{item.title}</h3>
			<p class="mt-3 text-sm leading-relaxed {look.text}">{item.text}</p>
		</li>
	{/each}
</ul>
