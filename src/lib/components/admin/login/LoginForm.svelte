<script>
	import { enhance } from '$app/forms';

	let submitting = $state(false);
</script>

<form
	method="POST"
	use:enhance={() => {
		submitting = true;
		return async ({ result, update }) => {
			if (result.type === 'success' && /** @type {any} */ (result.data)?.success) {
				// Cookie is already set by the response; go straight to the dashboard.
				window.location.assign('/admin');
				return;
			}
			submitting = false;
			await update(); // renders the error message on failure
		};
	}}
>
	<label>
		Username
		<input name="username" autocomplete="username" required />
	</label>
	<label>
		Password
		<input name="password" type="password" autocomplete="current-password" required />
	</label>
	<button class="btn btn--primary" type="submit" disabled={submitting}>
		{submitting ? 'Logging in…' : 'Log in'}
	</button>
</form>

<style>
	form {
		display: grid;
		gap: 1rem;
	}

	label {
		display: grid;
		gap: 0.3rem;
		font-family: var(--font-display);
		font-size: 0.92rem;
		font-weight: 600;
	}

	input {
		font: inherit;
		font-family: var(--font-body);
		font-weight: 400;
		padding: 0.7rem 0.9rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: #fff;
	}

	input:focus {
		outline: 2px solid var(--accent-500);
		outline-offset: 1px;
	}

	button {
		justify-self: start;
	}
</style>
