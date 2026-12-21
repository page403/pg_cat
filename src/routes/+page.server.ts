import { sql } from '#lib/server/db';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const products = await sql`
		select id, name, price, image
		from products
		order by id asc
	`;
	return { products };
};
