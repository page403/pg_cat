import { setDefaultAutoSelectFamily } from 'node:net';
import { neon } from '@neondatabase/serverless';
import { createHash } from 'node:crypto';

// Some container/sandbox networks break undici's Happy Eyeballs
// (autoSelectFamily), causing "fetch failed" when reaching Neon.
setDefaultAutoSelectFamily(false);

const url = process.env.DATABASE_URL;
if (!url) {
	console.error('DATABASE_URL missing (check your .env)');
	process.exit(1);
}

const sql = neon(url);
const hash = (pw) => createHash('sha256').update(pw).digest('hex');

await sql`
	create table if not exists admin (
		id serial primary key,
		username text unique not null,
		password text not null,
		created_at timestamptz not null default now()
	)
`;

await sql`
	create table if not exists products (
		id serial primary key,
		name text not null,
		price numeric(10,2) not null default 0,
		image text,
		category text,
		stock integer not null default 0,
		created_at timestamptz not null default now()
	)
`;

// Colors are no longer used by the store.
await sql`alter table products drop column if exists colors`;

await sql`
	insert into admin (username, password)
	values ('wahid', ${hash('zzZ')})
	on conflict (username) do update set password = excluded.password
`;

const [{ count }] = await sql`select count(*)::int as count from products`;

if (count === 0) {
	const items = [
		{ name: 'Chuck 70', price: 65.57, image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=700', category: 'High Top', stock: 24 },
		{ name: 'Run Star Hike Canvas Platform', price: 78.7, image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=500', category: 'Platform', stock: 12 },
		{ name: 'Chuck Taylor All Star Move Platform', price: 65.57, image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500', category: 'Platform', stock: 8 },
		{ name: 'Chuck 70 Pastel Low Top', price: 72.0, image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500', category: 'Low Top', stock: 30 },
		{ name: 'Run Star Legacy CX', price: 88.44, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500', category: 'Platform', stock: 5 },
		{ name: 'Chuck Taylor All Star High Top', price: 59.99, image: 'https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=500', category: 'High Top', stock: 40 }
	];

	for (const p of items) {
		await sql`
			insert into products (name, price, image, category, stock)
			values (${p.name}, ${p.price}, ${p.image}, ${p.category}, ${p.stock})
		`;
	}
	console.log(`Seeded ${items.length} products.`);
} else {
	console.log(`Products already present (${count}); skipped seeding.`);
}

console.log("Admin user 'wahid' is ready.");
