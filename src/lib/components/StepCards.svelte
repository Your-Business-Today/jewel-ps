<script>
	import { reveal } from '$lib/motion.js';

	const columnsAcross = { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' };

	/** @type {{ steps: { step: string, title: string, text: string }[], across?: keyof typeof columnsAcross }} */
	let { steps, across = 4 } = $props();
</script>

<ol class="mt-14 grid gap-5 md:grid-cols-2 {columnsAcross[across]}" use:reveal={{ stagger: true }}>
	{#each steps as step}
		<li class="card relative p-8">
			<span class="font-display text-4xl font-semibold text-gold/50">{step.step}</span>
			<h3 class="mt-5 font-display text-xl font-semibold text-white">{step.title}</h3>
			<p class="mt-3 text-sm leading-relaxed text-grey">{step.text}</p>
		</li>
	{/each}
</ol>
