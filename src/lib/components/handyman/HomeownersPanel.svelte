<script>
	import { handymanForHomeowners } from '$lib/content/handyman.js';
	import { reveal } from '$lib/motion.js';
	import Icon from '$lib/components/Icon.svelte';
</script>

<section class="bg-night py-24 sm:py-32">
	<div class="container-site">
		<div class="card grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:p-16" use:reveal={{ stagger: true }}>
			<div class="lg:col-span-8">
				<p class="kicker">{handymanForHomeowners.kicker}</p>
				<h2 class="h-section mt-5 text-white">{handymanForHomeowners.title}</h2>
				<p class="mt-6 text-lg text-grey">{handymanForHomeowners.text}</p>
			</div>
			<div class="lg:col-span-4 lg:justify-self-end">
				<a href="/contact#request" class="btn-gold">Book a handyman <Icon name="arrow" size={18} /></a>
			</div>
		</div>
	</div>
</section>
