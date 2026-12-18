<script>
	import '../app.css';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { initMotionPreference } from '$lib/motion.js';
	import BusinessMarkup from '$lib/components/BusinessMarkup.svelte';
	import GoogleAnalytics from '$lib/components/analytics/GoogleAnalytics.svelte';
	import SiteHeader from '$lib/components/layout/SiteHeader.svelte';
	import MobileMenu from '$lib/components/layout/MobileMenu.svelte';
	import SiteFooter from '$lib/components/layout/SiteFooter.svelte';
	import MobileCallBar from '$lib/components/layout/MobileCallBar.svelte';

	let { children } = $props();
	let menuOpen = $state(false);
	let scrollY = $state(0);
	let innerHeight = $state(800);
	const scrolled = $derived(scrollY > 24);
	// The brochure print route is captured by the PDF generator and must be a
	// bare document — nothing but the A4 pages.
	const isBare = $derived($page.url.pathname.startsWith('/brochure/print'));
	// The admin area keeps the site header and footer around it (same as
	// jewelbb.co.uk) but renders the header solid and in normal flow so the
	// admin bar nests underneath it, and skips the mobile call bar.
	const isAdmin = $derived($page.url.pathname.startsWith('/admin'));
	// The mobile call bar only appears once the hero (and its own CTA) has scrolled away.
	const showCallBar = $derived(!isAdmin && scrollY > innerHeight * 0.9 && $page.url.pathname !== '/contact');

	$effect(() => {
		$page.url.pathname;
		menuOpen = false;
	});

	$effect(() => {
		if (typeof document === 'undefined') return;
		document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
	});

	onMount(() => {
		initMotionPreference();
	});
</script>

<svelte:window bind:scrollY bind:innerHeight />

{#if !isAdmin}
	<BusinessMarkup />
{/if}

{#if isBare}
	{@render children()}
{:else}
<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-night">
	Skip to content
</a>

<SiteHeader {isAdmin} {scrolled} {menuOpen} ontogglemenu={() => (menuOpen = !menuOpen)} />

<MobileMenu {menuOpen} />

<main id="main" class="relative">
	{@render children()}
</main>

{#if !isAdmin}
	<GoogleAnalytics />
{/if}

<SiteFooter />

<!-- One action, only after the hero has gone -->
<MobileCallBar {showCallBar} />
{/if}
