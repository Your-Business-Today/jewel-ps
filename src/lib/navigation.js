/**
 * @param {string} href
 * @param {string} pathname
 */
export function isCurrentSection(href, pathname) {
	if (href === '/') return pathname === '/';
	return pathname.startsWith(href);
}
