<script>
	import Seo from '$lib/components/Seo.svelte';
	import PageHero from '$lib/components/PageHero.svelte';
	import Testimonials from '$lib/components/Testimonials.svelte';
	import Accreditations from '$lib/components/Accreditations.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';
	import ServiceLines from '$lib/components/about/ServiceLines.svelte';
	import StorySection from '$lib/components/about/StorySection.svelte';
	import MissionSection from '$lib/components/about/MissionSection.svelte';
	import LeadershipQuote from '$lib/components/about/LeadershipQuote.svelte';
	import ValuesSection from '$lib/components/about/ValuesSection.svelte';
	import EcologiSection from '$lib/components/about/EcologiSection.svelte';
</script>

<Seo
	title="About us"
	description="Jewel Property Serve is a family business covering maintenance, commercial cleaning, handyman work, high-end refurbishment, fire and flood insurance works and Building Safety Regulator support across London and the South East for more than 20 years."
/>

<PageHero
	kicker="About us"
	page="about"
	alt="A prime London lobby maintained by Jewel Property Serve"
	cta={{ href: '/contact', label: 'Get in touch' }}
/>

<ServiceLines />

<StorySection />
<MissionSection />
<LeadershipQuote />
<ValuesSection />

<EcologiSection />

<Testimonials title="Trusted for over twenty years." parallaxColumns={false} />
<Accreditations />
<CtaBand title="Experience the Jewel difference." text="Talk to our service desk about your property — we’ll advise on the best course of action, free of charge." />
