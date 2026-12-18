const homePath = '/';

/**
 * @param {string} href
 * @param {string} pathname
 */
export function isCurrentSection(href, pathname) {
	if (href === homePath) return pathname === homePath;
	return pathname.startsWith(href);
}
