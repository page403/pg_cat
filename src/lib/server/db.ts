import { setDefaultAutoSelectFamily } from 'node:net';
import { neon } from '@neondatabase/serverless';
import { DATABASE_URL } from '$app/env/private';

// Some container/sandbox networks break undici's Happy Eyeballs
// (autoSelectFamily), causing "fetch failed" when reaching Neon.
// Connecting to a single resolved address avoids that.
setDefaultAutoSelectFamily(false);

export const sql = neon(DATABASE_URL);
