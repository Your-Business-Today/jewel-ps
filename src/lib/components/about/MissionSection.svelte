<script>
	import { photoFor } from '$lib/site-photos.js';
	import { groupValues } from '$lib/site.js';
	import { reveal, parallax } from '$lib/motion.js';
	import Icon from '$lib/components/Icon.svelte';
</script>

<section class="relative isolate overflow-hidden bg-night-2 py-24 sm:py-32">
	<div class="bg-grid absolute inset-0 -z-10"></div>
	<div class="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
		<div class="relative order-2 overflow-hidden rounded-[2rem] lg:order-1 lg:col-span-6" use:reveal>
			<div class="aspect-[4/3]">
				<img src={photoFor('about.engineers')} alt="Jewel engineers reviewing works on site" class="h-[125%] w-full object-cover" loading="lazy" use:parallax={{ speed: 0.25 }} />
			</div>
		</div>
		<div class="order-1 lg:order-2 lg:col-span-6" use:reveal={{ stagger: true }}>
			<p class="kicker">Our mission</p>
			<h2 class="h-section mt-5 text-white">Supporting our clients with the highest level of care.</h2>
			<p class="mt-7 text-lg leading-relaxed text-grey">
				Jewel Property Serve is a nominated main contractor for insurance companies across the UK. With a proven track record across major and minor loss, flood and fire reinstatement claims, we lead the way in restoring properties to their former glory.
			</p>
			<p class="mt-4 leading-relaxed text-grey">
				We take a proactive approach and apply innovative thinking to every project, with a dedication to health &amp; safety that ensures unparalleled results — and a contractor that truly cares about your satisfaction.
			</p>
			<ul class="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
				{#each groupValues as v}
					<li class="flex items-center gap-2 text-sm text-white/80"><Icon name="check" size={16} class="shrink-0 text-gold" />{v}</li>
				{/each}
			</ul>
		</div>
	</div>
</section>
