<script>
	import { footerServices, contact, social, site } from '$lib/site.js';
	import AnalyticsChoiceLink from '$lib/components/analytics/AnalyticsChoiceLink.svelte';
</script>

<footer class="relative border-t border-white/[0.06] bg-night text-grey">
	<div class="container-site py-16 sm:py-20">
		<div class="grid gap-12 lg:grid-cols-12">
			<div class="lg:col-span-5">
				<img src={site.logo} alt="Jewel Property Serve" class="h-12 w-auto" loading="lazy" />
				<p class="mt-6 max-w-sm leading-relaxed">
					Your responsive partner for high-end property and estate maintenance across London and the South East. A family business, trusted for over twenty years.
				</p>
				<div class="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm">
					<a href={social.instagram} target="_blank" rel="noopener" class="transition hover:text-gold">Instagram</a>
					<a href={social.linkedin} target="_blank" rel="noopener" class="transition hover:text-gold">LinkedIn</a>
					<a href={social.facebook} target="_blank" rel="noopener" class="transition hover:text-gold">Facebook</a>
				</div>
			</div>

			<div class="grid gap-10 sm:grid-cols-3 lg:col-span-7">
				<div>
					<h3 class="font-display text-[11px] font-semibold uppercase tracking-kicker text-gold">Services</h3>
					<ul class="mt-5 space-y-3 text-sm">
						{#each footerServices as link}
							<li><a href={link.href} class="transition hover:text-gold">{link.label}</a></li>
						{/each}
					</ul>
				</div>
				<div>
					<h3 class="font-display text-[11px] font-semibold uppercase tracking-kicker text-gold">Company</h3>
					<ul class="mt-5 space-y-3 text-sm">
						<li><a href="/about" class="transition hover:text-gold">About us</a></li>
						<li><a href="/about#values" class="transition hover:text-gold">Our values</a></li>
						<li><a href="/brochure" class="transition hover:text-gold">Our brochure</a></li>
						<li><a href="/about#ecologi" class="transition hover:text-gold">Sustainability</a></li>
						<li><a href="/contact#faqs" class="transition hover:text-gold">FAQs</a></li>
						<li><a href="/contact#careers" class="transition hover:text-gold">Careers</a></li>
					</ul>
				</div>
				<div>
					<h3 class="font-display text-[11px] font-semibold uppercase tracking-kicker text-gold">Contact</h3>
					<ul class="mt-5 space-y-3 text-sm">
						<li><a href={contact.phoneHref} class="font-display text-base font-semibold text-white transition hover:text-gold">{contact.phone}</a></li>
						<li><a href="mailto:{contact.email}" class="transition hover:text-gold">{contact.email}</a></li>
						<li class="leading-relaxed">
							{#each contact.addressLines as line, i}{line}{#if i < contact.addressLines.length - 1}<br />{/if}{/each}
						</li>
						<li class="text-xs text-grey/70">Emergency callout 24/7, 365 days</li>
					</ul>
				</div>
			</div>
		</div>

		<div class="mt-16 flex flex-col gap-3 border-t border-white/[0.06] pt-8 text-xs text-grey/60 sm:flex-row sm:items-center sm:justify-between">
			<span>© {new Date().getFullYear()} Jewel Property Serve Ltd. All rights reserved.</span>
			<div class="flex gap-5">
				<a href="/terms" class="transition hover:text-gold">Private client terms</a>
				<a href="/business-terms" class="transition hover:text-gold">Business terms</a>
				<a href="/privacy" class="transition hover:text-gold">Privacy</a>
				<AnalyticsChoiceLink />
			</div>
		</div>
	</div>
	<!-- spacer so the mobile call bar never covers the footer -->
	<div class="h-20 lg:hidden"></div>
</footer>
