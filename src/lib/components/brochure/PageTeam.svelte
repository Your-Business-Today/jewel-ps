<script>
	import BImg from './BImg.svelte';
	import TeamAccreditations from './team/TeamAccreditations.svelte';

	let { content } = $props();
	const c = $derived(content);
	const members = $derived(
		(Array.isArray(c.members) ? c.members : [])
	);
	const accreditations = $derived(
		(Array.isArray(c.accreditations) ? c.accreditations : [])
	);
</script>

<div class="team bpage__body">
	{#if c.kicker}<p class="b-kicker">{c.kicker}</p>{/if}
	<h2 class="b-title">{c.title}</h2>
	<hr class="b-rule" />

	<div class="team__grid" class:team__grid--compact={members.length > 6}>
		{#each members as m, i (i)}
			<figure class="team__card">
				<div class="team__photo">
					<BImg src={m.photo} alt={m.name} label="Photo" />
				</div>
				<figcaption>
					<div class="team__name">{m.name}</div>
					<div class="team__role">{m.role}</div>
				</figcaption>
			</figure>
		{/each}
	</div>

	{#if accreditations.length}
		<TeamAccreditations {accreditations} />
	{/if}
</div>

<style>
	.team {
		padding-bottom: 20mm;
	}

	.team__grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		column-gap: 9mm;
		row-gap: 7mm;
		justify-items: center;
		margin-top: 2mm;
	}

	.team__card {
		margin: 0;
		text-align: center;
		width: 100%;
	}

	.team__photo {
		width: 40mm;
		height: 40mm;
		margin: 0 auto;
	}

	.team__photo :global(img) {
		filter: grayscale(1);
	}

	.team__grid--compact .team__photo {
		width: 34mm;
		height: 34mm;
	}

	.team__name {
		font-size: 9pt;
		color: var(--b-ink);
		margin-top: 2.6mm;
	}

	.team__role {
		font-size: 6.4pt;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--b-accent);
		margin-top: 0.8mm;
	}

</style>
