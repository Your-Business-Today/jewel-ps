<script>
	import PhotoUploadButton from '../PhotoUploadButton.svelte';

	/** @type {{ canUpload: boolean, onuploaded: (url: string) => void, onfailed: (message: string) => void, onclose: () => void }} */
	let { canUpload, onuploaded, onfailed, onclose } = $props();
</script>

<div class="picker__head">
	<strong>Choose a photo</strong>
	<div class="picker__head-actions">
		{#if canUpload}
			<PhotoUploadButton class="picker__upload" {onuploaded} {onfailed} />
		{/if}
		<button class="picker__close" onclick={onclose} aria-label="Close">✕</button>
	</div>
</div>

<style>
	.picker__head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 0.6rem;
	}

	.picker__head-actions {
		display: flex;
		align-items: center;
		gap: 0.8rem;
	}

	.picker__head-actions :global(.picker__upload) {
		font-size: 0.86rem;
		padding: 0.45rem 1.1rem;
	}

	.picker__close {
		font: inherit;
		background: none;
		border: 1px solid var(--line);
		border-radius: 50%;
		width: 2rem;
		height: 2rem;
		cursor: pointer;
		color: var(--ink-600);
	}
</style>
