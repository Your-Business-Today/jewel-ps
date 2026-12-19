<script>
	import { contact } from '$lib/site.js';
	import {
		handymanReasonsIntro,
		handymanReasons,
		handymanScopeIntro,
		handymanScope,
		handymanJobsIntro,
		handymanJobs,
		handymanProcessIntro,
		handymanProcess,
		handymanWalkRound
	} from '$lib/content/handyman.js';
	import Seo from '$lib/components/Seo.svelte';
	import PageHero from '$lib/components/PageHero.svelte';
	import SectionIntro from '$lib/components/SectionIntro.svelte';
	import IconCards from '$lib/components/IconCards.svelte';
	import NumberedList from '$lib/components/NumberedList.svelte';
	import StepCards from '$lib/components/StepCards.svelte';
	import HomeownersPanel from '$lib/components/handyman/HomeownersPanel.svelte';
	import Accreditations from '$lib/components/Accreditations.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';
</script>

<Seo
	title="Handyman service for managing agents"
	description="A dedicated handyman for managed buildings and portfolios across London: one named handyman on regular agreed days, backed by the full Jewel Property Serve team of trades."
/>

<PageHero
	kicker="Our services · Handyman"
	page="handyman"
	alt="Carpentry and joinery by a Jewel Property Serve handyman"
	cta={{ href: '/contact#request', label: 'Arrange a walk-round' }}
	secondary={{ href: contact.phoneHref, label: `Call ${contact.phone}` }}
/>

<section class="relative isolate overflow-hidden bg-night-2 py-24 sm:py-32">
	<div class="bg-grid absolute inset-0 -z-10"></div>
	<div class="container-site">
		<SectionIntro kicker={handymanReasonsIntro.kicker} title={handymanReasonsIntro.title} lede={handymanReasonsIntro.lede} />
		<IconCards items={handymanReasons} />
	</div>
</section>

<section class="bg-night py-24 sm:py-32">
	<div class="container-site">
		<SectionIntro kicker={handymanScopeIntro.kicker} title={handymanScopeIntro.title} lede={handymanScopeIntro.lede} />
		<NumberedList items={handymanScope} />
	</div>
</section>

<section class="bg-night-2 py-24 sm:py-32">
	<div class="container-site">
		<SectionIntro kicker={handymanJobsIntro.kicker} title={handymanJobsIntro.title} lede={handymanJobsIntro.lede} />
		<IconCards items={handymanJobs} across={2} />
	</div>
</section>

<section class="bg-night py-24 sm:py-32">
	<div class="container-site">
		<SectionIntro kicker={handymanProcessIntro.kicker} title={handymanProcessIntro.title} lede={handymanProcessIntro.lede} />
		<StepCards steps={handymanProcess} across={3} />
	</div>
</section>

<HomeownersPanel />
<Accreditations />
<CtaBand title={handymanWalkRound.title} text={handymanWalkRound.text} />
