<div class="admin__side">
	<a class="admin__view" href="/" target="_blank" rel="noopener">View site ↗</a>
	<form method="POST" action="/admin/logout">
		<button class="admin__logout">Log out</button>
	</form>
</div>

<style>
	.admin__side {
		display: flex;
		align-items: center;
		gap: 0.9rem;
	}

	.admin__view {
		color: #c7cdd6;
		text-decoration: none;
		font-size: 0.88rem;
	}

	.admin__view:hover {
		color: var(--gold-300);
	}

	.admin__logout {
		font: inherit;
		font-family: var(--font-display);
		font-size: 0.85rem;
		background: none;
		border: 1px solid rgba(255, 255, 255, 0.35);
		color: #fff;
		border-radius: 999px;
		padding: 0.32rem 0.95rem;
		cursor: pointer;
		transition:
			background-color 0.15s ease,
			border-color 0.15s ease;
	}

	.admin__logout:hover {
		background: rgba(255, 255, 255, 0.12);
		border-color: rgba(255, 255, 255, 0.6);
	}
</style>
