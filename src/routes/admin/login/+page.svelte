<script>
	import { site } from '$lib/site.js';
	import LoginNotices from '$lib/components/admin/login/LoginNotices.svelte';
	import LoginForm from '$lib/components/admin/login/LoginForm.svelte';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Admin login | Jewel Property Serve</title>
</svelte:head>

<div class="login">
	<div class="card login__card">
		<div class="login__logo">
			<img src={site.logo} alt="Jewel Property Serve" width="290" height="94" />
		</div>
		<h1>Admin login</h1>
		<p class="login__sub">Enquiries, media, brochures and RTW checks.</p>

		<LoginNotices isConfigured={data.configured} {form} />

		<LoginForm />

		<a class="login__back" href="/">← Back to the website</a>
	</div>
</div>

<style>
	.login {
		display: grid;
		place-items: center;
		min-height: 80vh;
		padding: 2rem 0;
	}

	.login__card {
		width: min(410px, 100%);
		padding: 2.2rem 2.2rem 2.4rem;
	}

	.login__logo {
		display: inline-flex;
		background: #101826;
		border-radius: 12px;
		padding: 0.7rem 1rem;
		margin-bottom: 1.4rem;
	}

	.login__logo img {
		height: 2.1rem;
		width: auto;
		display: block;
	}

	.login__card h1 {
		font-size: 1.5rem;
		margin-bottom: 0.2rem;
	}

	.login__sub {
		color: var(--ink-400);
		font-size: 0.92rem;
		margin-bottom: 1.4rem;
	}


	.login__back {
		display: block;
		margin-top: 1.5rem;
		text-align: center;
		font-size: 0.85rem;
		color: var(--ink-400);
		text-decoration: none;
	}

	.login__back:hover {
		color: var(--accent-500);
	}
</style>
