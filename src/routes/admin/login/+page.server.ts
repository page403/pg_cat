import { fail, redirect } from '@sveltejs/kit';
import { dev } from '$app/env';
import { sql } from '#lib/server/db';
import { createSession, hashPassword } from '#lib/server/auth';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const form = await request.formData();
		const username = String(form.get('username') ?? '').trim();
		const password = String(form.get('password') ?? '');

		const rows = await sql`
			select id, username, password from admin where username = ${username} limit 1
		`;
		const user = rows[0];

		if (!user || user.password !== (await hashPassword(password))) {
			return fail(400, { error: 'Invalid username or password', username });
		}

		cookies.set('admin_session', await createSession(user.username), {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: !dev,
			maxAge: 60 * 60 * 8
		});

		throw redirect(303, '/admin');
	}
};
