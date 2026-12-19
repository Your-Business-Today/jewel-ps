<script>
	import { cleaningOffer, cleaningServices } from '$lib/content/cleaning.js';
	import SectionIntro from '$lib/components/SectionIntro.svelte';
	import IconCards from '$lib/components/IconCards.svelte';
	import Icon from '$lib/components/Icon.svelte';
</script>

<section id="services" class="bg-pearl-2 py-24 sm:py-32">
	<div class="container-site">
		<SectionIntro kicker={cleaningOffer.kicker} title={cleaningOffer.title} lede={cleaningOffer.text} tone="pearl" />
		<IconCards items={cleaningServices} tone="pearl" />
		<a href="/contact#request" class="btn-gold mt-12">Ask about commercial cleaning <Icon name="arrow" size={18} /></a>
	</div>
</section>
