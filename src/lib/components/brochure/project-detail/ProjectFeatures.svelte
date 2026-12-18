<script>
	/** @type {{ features: string[] }} */
	let { features } = $props();
</script>

<div class="pd__features">
	<hr class="b-hairline" />
	<p class="b-field-label">KEY FEATURES</p>
	<ul>
		{#each features as feature (feature)}
			<li>— {feature}</li>
		{/each}
	</ul>
</div>

<style>
	.pd__features {
		margin-top: 4mm;
	}

	.pd__features ul {
		list-style: none;
		margin: 0;
		padding: 0 0 0 2mm;
	}

	.pd__features li {
		font-size: 8.4pt;
		line-height: 1.65;
		color: var(--b-ink-soft);
	}
</style>
