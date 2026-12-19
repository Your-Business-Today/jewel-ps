<script>
	/** @type {{ accreditations: string[] }} */
	let { accreditations } = $props();
</script>

<div class="team__accr">
	<hr class="team__accr-rule" />
	<p class="b-kicker team__accr-kicker">OUR ACCREDITATIONS</p>
	<div class="team__accr-row">
		{#each accreditations as logo (logo)}
			<img src={logo} alt="" />
		{/each}
	</div>
</div>

<style>
	.team__accr {
		margin-top: auto;
		padding-top: 4mm;
	}

	.team__accr-rule {
		border: 0;
		height: 0.3mm;
		background: color-mix(in srgb, var(--b-accent) 50%, transparent);
		margin: 0 0 3.5mm;
	}

	.team__accr-kicker {
		text-align: center;
		font-size: 7pt;
		margin-bottom: 3mm;
	}

	.team__accr-row {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 9mm;
	}

	.team__accr-row img {
		height: 11mm;
		width: auto;
		max-width: 24mm;
		object-fit: contain;
	}
</style>
