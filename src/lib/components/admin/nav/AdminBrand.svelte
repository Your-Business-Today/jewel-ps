<a href="/admin" class="admin__brand" aria-label="Admin dashboard">
	<span class="admin__brand-mark" aria-hidden="true"></span>
	<span class="admin__brand-text">Jewel <em>Admin</em></span>
</a>

<style>
	.admin__brand {
		display: inline-flex;
		align-items: center;
		gap: 0.7rem;
		color: #fff;
		text-decoration: none;
		margin-right: auto;
	}

	.admin__brand-mark {
		width: 11px;
		height: 11px;
		background: var(--gold-500);
		transform: rotate(45deg);
		border-radius: 2px;
		box-shadow: 0 0 0 3px rgba(192, 154, 81, 0.25);
	}

	.admin__brand-text {
		font-family: var(--font-display);
		font-weight: 600;
		font-size: 1.02rem;
		color: #fff;
	}

	.admin__brand-text em {
		font-style: normal;
		color: var(--gold-300);
		font-weight: 400;
	}
</style>
