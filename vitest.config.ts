import { existsSync } from 'node:fs';
import { defineConfig } from 'vitest/config';

// The package project exists only in the source repository: update-orgs.yml removes projects/ from the org
// copies, so their tests run the app project alone.
const withPackage = existsSync('projects/react-default');

export default defineConfig({
	test: {
		projects: [
			{
				extends: './vite.config.ts',
				test: {
					name: 'app',
					environment: 'jsdom',
					include: ['src/**/*.spec.{ts,tsx}'],
					setupFiles: ['src/test-setup.ts'],
				},
			},
			...(withPackage
				? [
						{
							test: {
								name: 'react-default',
								environment: 'node',
								include: ['projects/react-default/src/**/*.spec.ts'],
							},
						},
					]
				: []),
		],
	},
});
