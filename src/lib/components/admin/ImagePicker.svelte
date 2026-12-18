<script>
	import PickerHead from './picker/PickerHead.svelte';
	import PickerImageGrid from './picker/PickerImageGrid.svelte';
	import PickerNotices from './picker/PickerNotices.svelte';

	/**
	 * Modal image picker for the brochure builder.
	 * Tabs: photos already uploaded through the builder, plus every image the
	 * site ships with (project galleries, team portraits, badges). Also
	 * handles direct-to-storage uploads via signed URLs, so full-resolution
	 * photos are preserved.
	 */
	/** @typedef {{ label: string, images: string[] }} Group */

	/** @type {{ open?: boolean, uploaded?: string[], groups?: Group[], canUpload?: boolean, onpick?: (url: string) => void }} */
	let {
		open = $bindable(false),
		uploaded = $bindable([]),
		groups = [],
		canUpload = false,
		onpick = () => {}
	} = $props();

	let uploadError = $state('');

	/** @param {string} url */
	function pick(url) {
		onpick(url);
		open = false;
	}
</script>

{#if open}
	<div
		class="picker__backdrop"
		role="presentation"
		onclick={(e) => {
			if (e.target === e.currentTarget) open = false;
		}}
	>
		<div class="picker card" role="dialog" aria-modal="true" aria-label="Choose a photo">
			<PickerHead
				{canUpload}
				onuploaded={(publicUrl) => (uploaded = [publicUrl, ...uploaded])}
				onfailed={(message) => (uploadError = message)}
				onclose={() => (open = false)}
			/>

			<PickerNotices {uploadError} {canUpload} />

			<div class="picker__scroll">
				{#if uploaded.length}
					<PickerImageGrid title="Uploaded photos" images={uploaded} onpick={pick} />
				{/if}

				{#each groups as group (group.label)}
					{#if group.images.length}
						<PickerImageGrid title={group.label} images={group.images} onpick={pick} />
					{/if}
				{/each}
			</div>
		</div>
	</div>
{/if}

<style>
	.picker__backdrop {
		position: fixed;
		inset: 0;
		background: rgba(35, 31, 32, 0.45);
		z-index: 100;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 2rem 1rem;
	}

	.picker {
		width: min(860px, 100%);
		max-height: 86vh;
		display: flex;
		flex-direction: column;
		padding: 1.1rem 1.3rem;
		background: #fff;
	}

	.picker__scroll {
		overflow-y: auto;
		min-height: 0;
	}
</style>
