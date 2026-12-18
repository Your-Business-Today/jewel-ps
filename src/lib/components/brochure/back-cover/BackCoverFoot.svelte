<script>
	/** @type {{ servicesLine?: string, accreditationsLine?: string }} */
	let { servicesLine, accreditationsLine } = $props();
</script>

<div class="bc__foot">
	{#if servicesLine}
		<div class="bc__services">{servicesLine}</div>
	{/if}
	<hr class="bc__hair" />
	{#if accreditationsLine}
		<div class="bc__accr">{accreditationsLine}</div>
	{/if}
</div>

<style>
	.bc__foot {
		width: 100%;
		text-align: center;
	}

	.bc__services {
		font-size: 8pt;
		color: #8b94a1;
		letter-spacing: 0.04em;
		margin-bottom: 4mm;
	}

	.bc__hair {
		width: 100%;
		border: 0;
		height: 0.3mm;
		background: color-mix(in srgb, var(--b-gold) 55%, transparent);
		margin: 0 0 4mm;
	}

	.bc__accr {
		font-size: 6.4pt;
		color: #7d8794;
		letter-spacing: 0.05em;
	}
</style>
