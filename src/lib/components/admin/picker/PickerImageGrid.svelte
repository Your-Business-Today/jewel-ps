<script>
	/** @type {{ title: string, images: string[], onpick: (url: string) => void }} */
	let { title, images, onpick } = $props();
</script>

<h4 class="picker__group-title">{title}</h4>
<div class="picker__grid">
	{#each images as url (url)}
		<button class="picker__cell" onclick={() => onpick(url)}>
			<img src={url} alt="" loading="lazy" />
		</button>
	{/each}
</div>

<style>
	.picker__group-title {
		font-size: 0.82rem;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		color: var(--ink-600);
		margin: 1rem 0 0.5rem;
	}

	.picker__grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
		gap: 0.5rem;
	}

	.picker__cell {
		padding: 0;
		border: 2px solid transparent;
		border-radius: 8px;
		overflow: hidden;
		cursor: pointer;
		background: var(--tint);
		aspect-ratio: 4 / 3;
	}

	.picker__cell:hover {
		border-color: var(--orange-500);
	}

	.picker__cell img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
</style>
