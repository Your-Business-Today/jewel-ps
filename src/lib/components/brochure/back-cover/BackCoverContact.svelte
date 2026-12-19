<script>
	/** @type {{ phone?: string, email?: string, web?: string, address?: string }} */
	let { phone, email, web, address } = $props();
</script>

<dl class="bc__contact">
	{#if phone}
		<dt>TELEPHONE</dt>
		<dd>{phone}</dd>
	{/if}
	{#if email}
		<dt>EMAIL</dt>
		<dd>{email}</dd>
	{/if}
	{#if web}
		<dt>WEB</dt>
		<dd>{web}</dd>
	{/if}
	{#if address}
		<dt>ADDRESS</dt>
		<dd>{address}</dd>
	{/if}
</dl>

<style>
	.bc__contact {
		margin: 0;
	}

	.bc__contact dt {
		font-size: 7pt;
		font-weight: 600;
		letter-spacing: 0.3em;
		color: var(--b-gold);
		margin-bottom: 1.4mm;
	}

	.bc__contact dd {
		margin: 0 0 4.5mm;
		font-size: 10.5pt;
		color: #dfe5ec;
	}
</style>
