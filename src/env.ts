import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	DATABASE_URL: {
		description: 'Neon Postgres connection string (pooled).'
	},
	SESSION_SECRET: {
		description: 'Secret used to sign admin session cookies.',
		schema: (value) => value ?? 'dev-insecure-secret-change-me'
	}
});
