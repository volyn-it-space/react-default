import { PageMeta } from '@wawjs/react-core';
import { useTranslate } from '@wawjs/react-translate';
import { Link } from 'react-router';

/** Every unknown path. Not indexed, so it has no canonical link and stays out of the sitemap. */
export function NotFoundPage() {
	const { t } = useTranslate();

	return (
		<section className="mx-auto flex min-h-[60dvh] max-w-(--container) items-center px-4 py-16 sm:px-6">
			<PageMeta title={t('Page not found')} robots="noindex, nofollow" />
			<div className="max-w-xl">
				<p className="m-0 text-sm font-semibold tracking-[0.2em] text-(--c-text-muted) uppercase">
					404
				</p>
				<h1 className="mt-3 mb-0 text-3xl font-semibold tracking-[-0.03em] text-(--c-text-strong) sm:text-4xl">
					{t('Page not found')}
				</h1>
				<p className="mt-4 mb-0 text-base leading-7 text-(--c-text)">
					{t('This page does not exist or has been moved.')}
				</p>
				<Link
					to="/"
					className="theme-interactive theme-focus mt-8 inline-flex min-h-12 items-center rounded-full bg-(--c-primary) px-5 py-3 text-sm font-semibold text-(--c-on-primary) no-underline"
				>
					{t('Back to home page')}
				</Link>
			</div>
		</section>
	);
}
