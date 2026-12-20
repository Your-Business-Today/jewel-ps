<script>
	import { reveal } from '$lib/motion.js';
	import { sectionTones } from '$lib/section-tones.js';

	/** @type {{ kicker: string, title: string, lede?: string, tone?: keyof typeof sectionTones }} */
	let { kicker, title, lede = '', tone = 'night' } = $props();

	const look = $derived(sectionTones[tone]);
</script>

<div class="max-w-2xl" use:reveal>
	<p class="kicker {look.kicker}">{kicker}</p>
	<h2 class="h-section mt-5 {look.title}">{title}</h2>
	{#if lede}
		<p class="mt-6 text-lg leading-relaxed {look.text}">{lede}</p>
	{/if}
</div>
