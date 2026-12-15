// Writes the static site after `vite build` and `vite build --ssr`: dist/client/<path>/index.html, 404.html,
// sitemap.xml, robots.txt and llms.txt. How it works: node_modules/@wawjs/react-default/AI.md.
import { join } from 'node:path';
import { prerenderSite } from '@wawjs/react-default/prerender';

const root = join(import.meta.dirname, '..');

await prerenderSite({
	clientDir: join(root, 'dist', 'client'),
	serverEntry: join(root, 'dist', 'server', 'main.server.js'),
});
