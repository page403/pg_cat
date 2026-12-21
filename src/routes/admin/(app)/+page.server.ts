import { fail } from '@sveltejs/kit';
import { sql } from '#lib/server/db';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const products = await sql`
		select id, name, price, image, category, stock
		from products
		order by id desc
	`;
	const [stats] = await sql`
		select count(*)::int as count, coalesce(sum(price * stock), 0)::float8 as value
		from products
	`;
	return { products, count: stats.count as number, value: stats.value as number };
};

export const actions: Actions = {
	delete: async ({ request }) => {
		const form = await request.formData();
		const id = Number(form.get('id'));
		if (!Number.isInteger(id)) return fail(400, { error: 'Invalid product id' });

		await sql`delete from products where id = ${id}`;
		return { success: true };
	}
};
