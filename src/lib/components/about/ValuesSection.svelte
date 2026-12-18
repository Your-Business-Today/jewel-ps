<script>
	import { listTextFor } from '$lib/site-text.js';
	import { values } from '$lib/site.js';
	import { reveal } from '$lib/motion.js';
</script>

<section id="values" class="bg-night-2 py-24 sm:py-32">
	<div class="container-site">
		<div class="max-w-2xl" use:reveal>
			<p class="kicker">Our values</p>
			<h2 class="h-section mt-5 text-white">The values that drive everything we do.</h2>
		</div>
		<div class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" use:reveal={{ stagger: true }}>
			{#each values as v, i}
				<div class="card group p-8 transition hover:border-gold/40">
					<span class="font-display text-4xl font-semibold text-gold/40 transition group-hover:text-gold">{String(i + 1).padStart(2, '0')}</span>
					<h3 class="mt-6 font-display text-2xl font-semibold text-white">{v.title}</h3>
					<p class="mt-3 text-sm leading-relaxed text-grey">{listTextFor('about.value', v.title)}</p>
				</div>
			{/each}
		</div>
	</div>
</section>
