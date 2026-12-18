<script>
	import AdminBrand from './AdminBrand.svelte';
	import AdminLinks from './AdminLinks.svelte';
	import AdminSessionLinks from './AdminSessionLinks.svelte';

	let { newEnquiries } = $props();
</script>

<nav class="admin__nav" aria-label="Admin">
	<div class="container admin__nav-inner">
		<AdminBrand />
		<AdminLinks {newEnquiries} />
		<AdminSessionLinks />
	</div>
</nav>

<style>
	.admin__nav {
		background: linear-gradient(180deg, #101826, #080c14);
		color: #fff;
		border-bottom: 3px solid var(--accent-500);
		position: sticky;
		top: 0;
		z-index: 50;
		box-shadow: 0 4px 18px rgba(8, 12, 20, 0.25);
	}

	.admin__nav-inner {
		display: flex;
		align-items: center;
		gap: 1.8rem;
		padding-block: 0.7rem;
		flex-wrap: wrap;
	}

	@media (max-width: 900px) {
		.admin__nav-inner {
			gap: 0.8rem;
		}
	}
</style>
