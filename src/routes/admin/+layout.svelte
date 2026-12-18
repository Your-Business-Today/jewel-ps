<script>
	import './admin.css';
	import { page } from '$app/stores';
	import AdminNav from '$lib/components/admin/nav/AdminNav.svelte';

	let { data, children } = $props();

	const onLogin = $derived($page.url.pathname === '/admin/login');
</script>

<svelte:head>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="admin" class:admin--login={onLogin}>
	{#if !onLogin}
		<AdminNav newEnquiries={data.newEnquiries} />
	{/if}
	<div class="container admin__body">
		{@render children()}
	</div>
</div>

<style>
	.admin__body {
		padding-block: 2.2rem 3.5rem;
	}
</style>
