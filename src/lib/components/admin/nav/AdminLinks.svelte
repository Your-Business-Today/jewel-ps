<script>
	import { page } from '$app/stores';

	let { newEnquiries } = $props();

	const links = [
		{ label: 'Enquiries', href: '/admin/enquiries' },
		{ label: 'Media', href: '/admin/media' },
		{ label: 'Site photos', href: '/admin/photos' },
		{ label: 'Site text', href: '/admin/text' },
		{ label: 'Brochures', href: '/admin/brochure' },
		{ label: 'RTW checks', href: '/admin/rtw' },
		{ label: 'Reviews', href: '/admin/reviews' },
		{ label: 'Accreditations', href: '/admin/accreditations' },
		{ label: 'Projects', href: '/admin/projects' }
	];

	/** @param {string} href */
	function isActive(href) {
		return $page.url.pathname.startsWith(href);
	}
</script>

<ul class="admin__links">
	{#each links as link (link.href)}
		<li>
			<a href={link.href} aria-current={isActive(link.href) ? 'page' : undefined}>
				{link.label}
				{#if link.href === '/admin/enquiries' && newEnquiries > 0}
					<span class="admin__badge">{newEnquiries}</span>
				{/if}
			</a>
		</li>
	{/each}
</ul>

<style>
	.admin__links {
		display: flex;
		gap: 0.2rem;
		list-style: none;
		margin: 0;
		padding: 0;
		flex-wrap: wrap;
	}

	.admin__links a {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		color: #c7cdd6;
		text-decoration: none;
		font-family: var(--font-display);
		font-size: 0.93rem;
		font-weight: 500;
		padding: 0.42rem 0.85rem;
		border-radius: 999px;
		transition:
			background-color 0.15s ease,
			color 0.15s ease;
	}

	.admin__links a:hover {
		color: #fff;
		background: rgba(255, 255, 255, 0.09);
	}

	.admin__links a[aria-current='page'] {
		color: #fff;
		background: rgba(19, 94, 170, 0.35);
		box-shadow: inset 0 0 0 1px rgba(47, 127, 211, 0.6);
	}

	.admin__badge {
		background: var(--gold-500);
		color: #080c14;
		font-size: 0.7rem;
		font-weight: 600;
		border-radius: 999px;
		padding: 0.05rem 0.45rem;
		line-height: 1.5;
	}

	@media (max-width: 900px) {
		.admin__links {
			order: 3;
			width: 100%;
			padding-bottom: 0.3rem;
		}
	}
</style>
