<script>
	/** @type {{ uploadError: string, canUpload: boolean }} */
	let { uploadError, canUpload } = $props();
</script>

{#if uploadError}
	<p class="picker__error">{uploadError}</p>
{/if}
{#if !canUpload}
	<p class="picker__note">
		Connect Supabase to upload new photos — until then you can use any of the site's
		existing images below.
	</p>
{/if}

<style>
	.picker__error {
		color: #a33a2a;
		font-size: 0.85rem;
		margin: 0 0 0.5rem;
	}

	.picker__note {
		color: var(--ink-600);
		font-size: 0.88rem;
		margin: 0 0 0.5rem;
	}
</style>
