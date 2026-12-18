<script>
	import BImg from './BImg.svelte';
	import ProjectFeatures from './project-detail/ProjectFeatures.svelte';
	import ProjectStats from './project-detail/ProjectStats.svelte';

	let { content } = $props();
	const c = $derived(content);
	const paragraphs = $derived(
		String(c.body ?? '')
			.split(/\n\s*\n/)
			.map((p) => p.trim())
			.filter(Boolean)
	);
	const features = $derived((Array.isArray(c.features) ? c.features : []));
</script>

<div class="pd">
	<div class="pd__photo">
		<BImg src={String(c.image ?? '')} alt={String(c.title ?? '')} label="Tall photo" />
	</div>

	<div class="pd__col">
		{#if c.kicker}<p class="b-kicker pd__kicker">{String(c.kicker)}</p>{/if}
		<h2 class="pd__title">{String(c.title ?? '')}</h2>
		<hr class="pd__rule" />

		<div class="pd__body">
			{#each paragraphs as p (p)}
				<p>{p}</p>
			{/each}
		</div>

		{#if features.length}
			<ProjectFeatures {features} />
		{/if}

		{#if c.value || c.duration}
			<ProjectStats value={String(c.value ?? '')} duration={String(c.duration ?? '')} />
		{/if}
	</div>
</div>

<style>
	.pd {
		flex: 1;
		display: grid;
		grid-template-columns: 96mm 1fr;
		min-height: 0;
	}

	.pd__photo {
		margin: 21mm 0 12mm;
		min-height: 0;
	}

	.pd__col {
		padding: 30mm 20mm 20mm 14mm;
		display: flex;
		flex-direction: column;
		min-height: 0;
	}

	.pd__kicker {
		margin-bottom: 6mm;
	}

	.pd__title {
		font-family: var(--b-serif);
		font-weight: 400;
		font-size: 18.5pt;
		line-height: 1.2;
		color: var(--b-ink);
		margin: 0 0 4mm;
	}

	.pd__rule {
		width: 30mm;
		height: 0.35mm;
		background: var(--b-accent);
		border: 0;
		margin: 0 0 7mm;
	}

	.pd__body {
		font-size: 8.6pt;
		line-height: 1.6;
		color: var(--b-ink-soft);
	}

	.pd__body p {
		margin: 0 0 3.4mm;
	}
</style>
