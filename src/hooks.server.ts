import type { Handle } from '@sveltejs/kit/hooks';
import { verifySession } from '#lib/server/auth';

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.admin = await verifySession(event.cookies.get('admin_session'));
	return resolve(event);
};
