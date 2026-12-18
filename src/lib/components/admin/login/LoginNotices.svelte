<script>
	/** @type {{ isConfigured: boolean, form: { error?: string, success?: boolean } | null | undefined }} */
	let { isConfigured, form } = $props();
</script>

{#if !isConfigured}
	<p class="login__warn">
		Admin credentials are not configured. Set <code>ADMIN_USERNAME</code> and
		<code>ADMIN_PASSWORD</code> environment variables, then redeploy.
	</p>
{/if}
{#if form?.error}
	<p class="login__error" role="alert">{form.error}</p>
{/if}
{#if form?.success}
	<p class="login__success" role="status">
		Logged in — taking you to the dashboard… <a href="/admin">Continue</a>
	</p>
{/if}

<style>
	.login__error {
		color: #a33a2a;
		background: #fdf1ee;
		border: 1px solid #f0cfc7;
		border-radius: var(--radius);
		padding: 0.7rem 0.9rem;
		margin: 0 0 1rem;
		font-size: 0.92rem;
	}

	.login__success {
		background: #eef7ee;
		border: 1px solid #cfe6cf;
		border-radius: var(--radius);
		padding: 0.7rem 0.9rem;
		margin: 0 0 1rem;
		font-size: 0.92rem;
	}

	.login__warn {
		color: var(--ink-600);
		background: var(--tint);
		border: 1px solid var(--line);
		border-radius: var(--radius);
		padding: 0.7rem 0.9rem;
		font-size: 0.9rem;
		margin: 0 0 1rem;
	}
</style>
