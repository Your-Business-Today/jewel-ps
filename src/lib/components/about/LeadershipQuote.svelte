<script>
	import { textFor } from '$lib/site-text.js';
	import { leadership } from '$lib/site.js';
	import { reveal } from '$lib/motion.js';
</script>

<section class="bg-night py-20 sm:py-28">
	<div class="container-site">
		<figure class="relative mx-auto max-w-4xl text-center" use:reveal>
			<img src="/images/logos/jewel-diamond.svg" alt="" class="mx-auto h-10 w-auto opacity-80" />
			<blockquote class="mt-8 font-display text-2xl font-medium leading-snug text-white sm:text-3xl lg:text-4xl">
				“{textFor('about.leadership')}”
			</blockquote>
			<figcaption class="mt-8">
				<span class="block font-display font-semibold text-gold">{leadership.name}</span>
				<span class="block text-sm text-grey">{leadership.role}</span>
			</figcaption>
		</figure>
	</div>
</section>
