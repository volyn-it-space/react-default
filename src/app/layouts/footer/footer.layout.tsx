import { useTranslate } from '@wawjs/react-translate';
import { Link } from 'react-router';
import { useCompany } from '../../feature/company/company.store';

const pageLinks = [{ label: 'Home', path: '/' }];

/** About the company, page links and the copyright line. */
export function FooterLayout() {
	const { t } = useTranslate();
	const { profile, text } = useCompany();

	return (
		<footer className="border-t border-(--c-border) bg-(--c-bg-secondary) pb-[env(safe-area-inset-bottom)]">
			<div className="mx-auto grid max-w-(--container) gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(14rem,0.8fr)] lg:gap-16">
				<div className="grid grid-cols-[4rem_minmax(0,1fr)] gap-5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:items-start">
					<div className="self-start overflow-hidden rounded-[calc(var(--radius-card)*1.8)] border border-(--c-border) bg-(--c-bg-primary) p-3 shadow-(--shadow-sm)">
						<img
							src={profile.logo}
							alt={profile.name}
							width="256"
							height="256"
							loading="lazy"
							decoding="async"
							className="h-auto w-full rounded-[calc(var(--radius-card)*1.1)] object-cover"
						/>
					</div>
					<div>
						<p className="m-0 text-sm font-semibold tracking-[0.2em] text-(--c-text-muted) uppercase">
							{t('About company')}
						</p>
						<p className="mt-3 mb-0 text-xl font-semibold text-(--c-text-strong)">
							{profile.name}
						</p>
						<p className="mt-3 mb-0 max-w-2xl text-sm leading-7 text-(--c-text)">
							{text.description}
						</p>
					</div>
				</div>

				<div className="flex flex-col gap-4">
					<p className="m-0 text-sm font-semibold tracking-[0.2em] text-(--c-text-muted) uppercase">
						{t('Pages')}
					</p>
					<nav aria-label={t('Footer page navigation')}>
						<ul className="m-0 list-none space-y-3 p-0">
							{pageLinks.map(page => (
								<li key={page.path}>
									<Link
										to={page.path}
										className="theme-focus inline-flex min-h-11 items-center rounded-md text-base font-medium text-(--c-text-strong) no-underline underline-offset-4 hover:underline"
									>
										{t(page.label)}
									</Link>
								</li>
							))}
						</ul>
					</nav>
				</div>
			</div>

			<div className="border-t border-(--c-border)">
				<div className="mx-auto flex max-w-(--container) px-4 py-4 text-sm text-(--c-text-muted) sm:px-6">
					{/* The year can differ between the build and the visit, so React may keep the newer one. */}
					<p className="m-0" suppressHydrationWarning>
						&copy; {new Date().getFullYear()} {profile.name}.{' '}
						{t('All rights reserved.')}
					</p>
				</div>
			</div>
		</footer>
	);
}
