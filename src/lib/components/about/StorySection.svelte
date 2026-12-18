<script>
	import { photoFor } from '$lib/site-photos.js';
	import { clients } from '$lib/site.js';
	import { reveal, parallax } from '$lib/motion.js';
</script>

<section class="bg-night py-24 sm:py-32">
	<div class="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
		<div class="lg:col-span-6" use:reveal={{ stagger: true }}>
			<p class="kicker">Our story</p>
			<h2 class="h-section mt-5 text-white">Welcome to Jewel Property Serve.</h2>
			<p class="mt-7 text-lg leading-relaxed text-grey">
				We are a premier UK provider of top-quality refurbishment, restoration and maintenance services for residential and commercial property. Our client-focused approach and decades of experience make us the preferred choice of development managers, private homeowners, insurers, managing agents, architects and interior designers alike.
			</p>
			<p class="mt-4 leading-relaxed text-grey">
				We take pride in delivering exceptional results on every project, with minimal disruption to you and your occupants. Our long-standing collaborations with high-end developments and repeat private clients are a testament to our commitment to service.
			</p>
			<div class="mt-8 flex flex-wrap gap-2">
				{#each clients as client}
					<span class="rounded-full border border-white/10 px-3.5 py-1.5 text-xs text-white/70">{client}</span>
				{/each}
			</div>
		</div>
		<div class="relative overflow-hidden rounded-[2rem] shadow-card lg:col-span-6" use:reveal>
			<div class="aspect-[4/3]">
				<img src={photoFor('about.office')} alt="The Jewel Property Serve office" class="h-[125%] w-full object-cover" loading="lazy" use:parallax={{ speed: 0.25 }} />
			</div>
		</div>
	</div>
</section>
