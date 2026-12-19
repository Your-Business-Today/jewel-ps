<script>
	import { photoFor } from '$lib/site-photos.js';
	import { reveal, parallax } from '$lib/motion.js';

	const audiences = ['Insurance companies', 'Loss adjusters', 'Managing agents', 'Homeowners', 'Landlords'];
</script>

<section class="bg-night py-24 sm:py-32">
	<div class="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
		<div class="lg:col-span-6" use:reveal={{ stagger: true }}>
			<p class="kicker">Restoration specialists</p>
			<h2 class="h-section mt-5 text-white">Restored to pre-loss condition. Fast.</h2>
			<p class="mt-7 text-lg leading-relaxed text-grey">
				We specialise in repairing fire and flood damaged properties and restoring them to their pre-loss condition as quickly as possible. Every property is unique, so we tailor our services to your specific needs — using state-of-the-art equipment and techniques to make sure the job is done right, first time.
			</p>
			<p class="mt-4 leading-relaxed text-grey">
				We keep you informed at every stage, from initial inspection to final walk-through, and work closely with your insurance company to ensure you receive the coverage you deserve.
			</p>
			<div class="mt-8 flex flex-wrap gap-2">
				{#each audiences as audience}
					<span class="rounded-full border border-white/10 px-3.5 py-1.5 text-xs text-white/70">{audience}</span>
				{/each}
			</div>
		</div>
		<div class="relative overflow-hidden rounded-[2rem] shadow-card lg:col-span-6" use:reveal>
			<div class="aspect-[4/3]">
				<img src={photoFor('fire-flood-restoration.works')} alt="Restoration works in progress" class="h-[125%] w-full object-cover" loading="lazy" use:parallax={{ speed: 0.25 }} />
			</div>
			<div class="absolute bottom-6 left-6 flex items-center gap-3 rounded-full bg-night/70 px-4 py-2 text-sm text-white backdrop-blur">
				<span class="relative flex h-2.5 w-2.5"><span class="absolute inline-flex h-full w-full animate-pulseRing rounded-full bg-gold/70"></span><span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold"></span></span>
				Emergency team on standby 24/7
			</div>
		</div>
	</div>
</section>
