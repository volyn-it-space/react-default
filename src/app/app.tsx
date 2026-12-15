import { MetaProvider, releaseStartup, useThemeMode } from '@wawjs/react-core';
import { buildOrganizationJsonLd, buildSeoTitleSuffix } from '@wawjs/react-default';
import { TranslateProvider, useTranslate } from '@wawjs/react-translate';
import { useEffect, useMemo } from 'react';
import { Outlet, ScrollRestoration } from 'react-router';
import { translateConfig } from './app.config';
import { useCompany } from './feature/company/company.store';
import { toOrganizationInfo } from './feature/company/company.utils';
import { FooterLayout } from './layouts/footer/footer.layout';
import { TopbarLayout } from './layouts/topbar/topbar.layout';
import { SiteHead } from './shared/site-head/site-head';

/** Site-wide effects: the startup screen and the browser chrome color. */
function useSiteEffects() {
	const { ready } = useTranslate();
	const [mode] = useThemeMode();

	// Hide the startup screen once the saved language is applied, so the text never changes in view.
	useEffect(() => {
		if (ready) releaseStartup();
	}, [ready]);

	// The browser chrome follows the active mode (not the OS), using the page background.
	useEffect(() => {
		const color = getComputedStyle(document.documentElement)
			.getPropertyValue('--c-bg-primary')
			.trim();
		const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

		if (color && meta) meta.content = color;
	}, [mode]);
}

function Site() {
	const { profile, text } = useCompany();
	const meta = useMemo(
		() => ({
			siteUrl: profile.siteUrl,
			titleSuffix: buildSeoTitleSuffix(profile),
			description: text.description,
			image: profile.image,
			robots: profile.robots,
			twitterCard: profile.twitterCard,
		}),
		[profile, text],
	);

	useSiteEffects();

	return (
		<MetaProvider value={meta}>
			<SiteHead
				name={profile.name}
				locale={text.locale}
				jsonLd={buildOrganizationJsonLd(toOrganizationInfo(profile, text))}
			/>
			<div className="flex min-h-dvh flex-col">
				<TopbarLayout />
				<main className="flex-1">
					<Outlet />
				</main>
				<FooterLayout />
			</div>
			<ScrollRestoration />
		</MetaProvider>
	);
}

/** The root of every route: translations, site head, top bar, page and footer. */
export function App() {
	return (
		<TranslateProvider config={translateConfig}>
			<Site />
		</TranslateProvider>
	);
}
