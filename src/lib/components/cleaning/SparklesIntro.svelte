<script>
	import { jewelSparkles, cleaningPromises } from '$lib/content/cleaning.js';
	import { reveal } from '$lib/motion.js';
	import IconCards from '$lib/components/IconCards.svelte';
</script>

<section class="bg-pearl py-24 text-night sm:py-32">
	<div class="container-site">
		<div class="grid items-center gap-12 lg:grid-cols-12" use:reveal={{ stagger: true }}>
			<div class="lg:col-span-5">
				<img src={jewelSparkles.logo} alt="Jewel Sparkles" class="w-full max-w-md" width="1000" height="245" loading="lazy" />
			</div>
			<div class="lg:col-span-6 lg:col-start-7">
				<p class="kicker text-gold-dark before:bg-gold-dark">{jewelSparkles.kicker}</p>
				<h2 class="h-section mt-5 text-night">{jewelSparkles.title}</h2>
				<p class="mt-6 text-lg leading-relaxed text-night/70">{jewelSparkles.text}</p>
			</div>
		</div>
		<IconCards items={cleaningPromises} tone="pearl" />
	</div>
</section>
