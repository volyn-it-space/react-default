import { JsonLd } from '@wawjs/react-core';

/**
 * The head tags that are the same on every page: author, site name, locale and the schema.org block. React 19
 * moves the meta tags into `<head>`; the JSON-LD script stays at the top of the page body, where search engines
 * read it too.
 */
export function SiteHead({
	name,
	locale,
	jsonLd,
}: {
	name: string;
	locale: string;
	jsonLd: Record<string, unknown>;
}) {
	return (
		<>
			<meta name="author" content={name} />
			<meta property="og:site_name" content={name} />
			<meta property="og:locale" content={locale} />
			<JsonLd id="company-structured-data" data={jsonLd} />
		</>
	);
}
