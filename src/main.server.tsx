import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import type { PrerenderRenderResult, PrerenderSite } from '@wawjs/react-default/prerender';
import { prerenderPaths, routes, type RouteHandle } from './app/app.routes';
import { companyProfile } from './app/feature/company/company.data';
import { companyText } from './app/feature/company/company.utils';
import { environment } from './environments/environment';

export { prerenderPaths };

const language = environment.defaultLanguage;
const text = companyText(companyProfile, language, language);

/** The site as the pre-render step sees it: `<html lang>`, robots.txt, sitemap.xml and llms.txt. */
export const site: PrerenderSite = {
	url: companyProfile.siteUrl,
	name: companyProfile.name,
	description: text.description,
	language,
	htmlLang: environment.languages.find(item => item.code === language)?.htmlLang ?? language,
};

/** Renders one URL to HTML; used only by tools/prerender.mjs, never shipped to the browser. */
export async function render(url: string): Promise<PrerenderRenderResult> {
	const { query, dataRoutes } = createStaticHandler(routes);
	const context = await query(new Request(new URL(url, 'http://localhost')));

	if (context instanceof Response)
		throw new Error(`${url} answered ${context.status}, not a page`);

	const router = createStaticRouter(dataRoutes, context);
	const html = renderToString(
		<StrictMode>
			<StaticRouterProvider router={router} context={context} hydrate={false} />
		</StrictMode>,
	);

	return {
		html,
		status: context.statusCode,
		hydrationData: {
			loaderData: context.loaderData,
			actionData: context.actionData,
			errors: context.errors,
		},
		modules: context.matches
			.map(match => (match.route.handle as RouteHandle | undefined)?.module)
			.filter((module): module is string => !!module),
	};
}
