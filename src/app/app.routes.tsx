import type { RouteObject } from 'react-router';
import { App } from './app';

/** What the pre-render step needs to know about a route. */
export interface RouteHandle {
	/** Source file of the lazy page, as in the Vite manifest, so its CSS and chunks are linked in the HTML. */
	module: string;
}

/** Every page loads lazily; `handle.module` must name the file the `lazy` function imports. */
export const routes: RouteObject[] = [
	{
		path: '/',
		Component: App,
		children: [
			{
				index: true,
				handle: { module: 'src/app/pages/landing/landing.page.tsx' } satisfies RouteHandle,
				lazy: async () => ({
					Component: (await import('./pages/landing/landing.page')).LandingPage,
				}),
			},
			{
				// Every unknown path, and /404, which the pre-render step writes as 404.html.
				path: '*',
				handle: {
					module: 'src/app/pages/not-found/not-found.page.tsx',
				} satisfies RouteHandle,
				lazy: async () => ({
					Component: (await import('./pages/not-found/not-found.page')).NotFoundPage,
				}),
			},
		],
	},
];

/** The indexed paths written as static HTML. Add the path of every new page here. */
export const prerenderPaths = ['/'];
