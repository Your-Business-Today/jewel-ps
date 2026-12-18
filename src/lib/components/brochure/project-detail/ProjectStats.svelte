<script>
	/** @type {{ value: string, duration: string }} */
	let { value, duration } = $props();
</script>

<hr class="b-hairline" />
<div class="pd__stats">
	<div>
		<p class="b-field-label">PROJECT VALUE</p>
		<div class="pd__statbox">{value}</div>
	</div>
	<div>
		<p class="b-field-label">PROJECT DURATION</p>
		<div class="pd__statbox">{duration}</div>
	</div>
</div>

<style>
	.pd__stats {
		display: grid;
		grid-template-columns: 1fr 1fr;
		column-gap: 6mm;
	}

	.pd__statbox {
		background: #e9eef6;
		border: 0.25mm solid #d3deec;
		padding: 3.4mm 3mm;
		font-size: 8.4pt;
		font-weight: 600;
		color: var(--b-ink);
	}
</style>
