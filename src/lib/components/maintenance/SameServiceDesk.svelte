<script>
	import { serviceLines } from '$lib/content/service-lines.js';
	import { reveal } from '$lib/motion.js';
	import SectionIntro from '$lib/components/SectionIntro.svelte';
	import ServiceLineCard from '$lib/components/about/ServiceLineCard.svelte';

	const sameDeskHrefs = ['/cleaning', '/handyman'];
	const sameDeskLines = serviceLines.filter((serviceLine) => sameDeskHrefs.includes(serviceLine.href));
</script>

<section class="bg-night py-24 sm:py-32">
	<div class="container-site">
		<SectionIntro kicker="Through the same service desk" title="Cleaning and the small jobs too." />
		<ul class="mt-14 grid gap-5 sm:grid-cols-2" use:reveal={{ stagger: true }}>
			{#each sameDeskLines as serviceLine}
				<li><ServiceLineCard {serviceLine} /></li>
			{/each}
		</ul>
	</div>
</section>
