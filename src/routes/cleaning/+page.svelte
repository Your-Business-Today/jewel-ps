<script>
	import { contact } from '$lib/site.js';
	import Seo from '$lib/components/Seo.svelte';
	import PageHero from '$lib/components/PageHero.svelte';
	import SparklesIntro from '$lib/components/cleaning/SparklesIntro.svelte';
	import CleaningServices from '$lib/components/cleaning/CleaningServices.svelte';
	import Accreditations from '$lib/components/Accreditations.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';
</script>

<Seo
	title="Commercial cleaning by Jewel Sparkles"
	description="Contract office cleaning, communal areas in managed blocks, deep cleans and specialist exterior cleaning across London and the South East, from Jewel Sparkles, the cleaning side of Jewel Property Serve."
/>

<PageHero
	kicker="Our services · Cleaning"
	page="cleaning"
	alt="A clean, well-kept communal lobby"
	cta={{ href: '/contact#request', label: 'Ask about cleaning' }}
	secondary={{ href: contact.phoneHref, label: `Call ${contact.phone}` }}
/>

<SparklesIntro />
<CleaningServices />
<Accreditations />
<CtaBand title="A building that needs to shine?" text="Tell us about the building and how often it needs cleaning, and we’ll put a plan and a price together." />
