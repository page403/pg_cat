import { SESSION_SECRET } from '$app/env/private';

const encoder = new TextEncoder();

function toHex(buffer: ArrayBuffer): string {
	return [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function hashPassword(password: string): Promise<string> {
	return toHex(await crypto.subtle.digest('SHA-256', encoder.encode(password)));
}

async function sign(payload: string): Promise<string> {
	const key = await crypto.subtle.importKey(
		'raw',
		encoder.encode(SESSION_SECRET),
		{ name: 'HMAC', hash: 'SHA-256' },
		false,
		['sign']
	);
	return toHex(await crypto.subtle.sign('HMAC', key, encoder.encode(payload)));
}

function toBase64Url(value: string): string {
	return btoa(value).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(value: string): string {
	return atob(value.replace(/-/g, '+').replace(/_/g, '/'));
}

export async function createSession(username: string): Promise<string> {
	const payload = toBase64Url(username);
	return `${payload}.${await sign(payload)}`;
}

export async function verifySession(
	token: string | undefined
): Promise<{ username: string } | null> {
	if (!token) return null;

	const [payload, signature] = token.split('.');
	if (!payload || !signature) return null;
	if (signature !== (await sign(payload))) return null;

	const username = fromBase64Url(payload);
	return username ? { username } : null;
}
