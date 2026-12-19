<script>
	import { restorationServices, contact, testimonials } from '$lib/site.js';
	import Seo from '$lib/components/Seo.svelte';
	import PageHero from '$lib/components/PageHero.svelte';
	import Testimonials from '$lib/components/Testimonials.svelte';
	import BrochureOffer from '$lib/components/BrochureOffer.svelte';
	import Accreditations from '$lib/components/Accreditations.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';
	import CompletedProjects from '$lib/components/projects/CompletedProjects.svelte';
	import SectionIntro from '$lib/components/SectionIntro.svelte';
	import NumberedList from '$lib/components/NumberedList.svelte';
	import StepCards from '$lib/components/StepCards.svelte';
	import RestorationIntro from '$lib/components/restoration/RestorationIntro.svelte';

	const steps = [
		{ step: '01', title: 'Emergency response', text: 'Make-safe, board-up and emergency drying, day or night. Call us and we’ll be on our way.' },
		{ step: '02', title: 'Assessment & scope', text: 'A detailed inspection and schedule of works, agreed with you and your insurer or loss adjuster.' },
		{ step: '03', title: 'Restoration works', text: 'Strip-out, drying, structural repairs and full reinstatement by our in-house trades, with a dedicated project manager.' },
		{ step: '04', title: 'Handover', text: 'Final walk-through, completion report and a 12-month guarantee — your property back to its pre-loss condition.' }
	];
</script>

<Seo
	title="Fire & flood damage restoration"
	description="A nominated main contractor for UK insurers, Jewel Property Serve restores fire and flood damaged properties to their pre-loss condition — quickly, carefully and with 24/7 emergency response."
/>

<PageHero
	kicker="Our services · Fire & flood restoration"
	page="fire-flood-restoration"
	alt="Fire and flood damage restoration works"
	cta={{ href: contact.phoneHref, label: `24/7 emergency: ${contact.phone}` }}
	secondary={{ href: '/contact', label: 'Request a free quote' }}
/>

<RestorationIntro />

<section class="relative isolate overflow-hidden bg-night-2 py-24 sm:py-32">
	<div class="bg-grid absolute inset-0 -z-10"></div>
	<div class="container-site">
		<SectionIntro kicker="What we do" title="Complete restoration & repair." />
		<NumberedList items={restorationServices} />
	</div>
</section>

<section class="bg-night py-24 sm:py-32">
	<div class="container-site">
		<SectionIntro kicker="What happens next" title="From first call to final sign-off." />
		<StepCards {steps} />
		<a href="/insurance-claims" class="btn-ghost mt-10">For insurers &amp; loss adjusters</a>
	</div>
</section>

<Testimonials items={[testimonials[1], testimonials[0]]} title="Trusted when it matters most." parallaxColumns={false} />
<BrochureOffer title="Everything your insurer needs to see." text="Our brochure sets out who we are, the schemes we are accredited by and how we take a claim from first call to sign-off, ready to share with your insurer or loss adjuster." />
<CompletedProjects service="fire-flood" />
<Accreditations />
<CtaBand title="Fire or flood damage? We’re here." text="Emergency response around the clock, 365 days a year. Call now and we’ll get your property secured." />
