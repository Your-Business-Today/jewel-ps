<script>
	import BackCoverContact from './back-cover/BackCoverContact.svelte';
	import BackCoverFoot from './back-cover/BackCoverFoot.svelte';

	let { content } = $props();
	const c = $derived(content);
</script>

<div class="bc">
	<hr class="bc__topline" />

	<div class="bc__mid">
		<div class="b-wordmark">
			<div class="b-wordmark__jewel">JEWEL</div>
			<div class="b-wordmark__sub bc__sub">PROPERTY SERVE LTD</div>
		</div>
		<hr class="bc__rule" />

		<div class="bc__title">{c.title || 'Here When You Need Us'}</div>

		<BackCoverContact phone={c.phone} email={c.email} web={c.web} address={c.address} />
	</div>

	<BackCoverFoot servicesLine={c.services_line} accreditationsLine={c.accreditations_line} />
</div>

<style>
	.bc {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 26mm 24mm 16mm;
	}

	.bc__topline {
		width: 100%;
		border: 0;
		height: 0.35mm;
		background: color-mix(in srgb, var(--b-gold) 75%, transparent);
		margin: 0 0 4mm;
	}

	.bc__mid {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
	}

	.bc__sub {
		color: var(--b-gold);
	}

	.bc__rule {
		width: 20mm;
		height: 0.35mm;
		background: var(--b-gold);
		border: 0;
		margin: 8mm 0 14mm;
	}

	.bc__title {
		font-family: var(--b-serif);
		font-weight: 400;
		font-size: 26pt;
		line-height: 1.4;
		color: #e9edf3;
		max-width: 120mm;
		margin-bottom: 18mm;
	}
</style>
