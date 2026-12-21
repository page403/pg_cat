import { fail, redirect } from '@sveltejs/kit';
import { sql } from '#lib/server/db';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request }) => {
		const form = await request.formData();

		const values = {
			name: String(form.get('name') ?? '').trim(),
			price: String(form.get('price') ?? '').trim(),
			image: String(form.get('image') ?? '').trim(),
			category: String(form.get('category') ?? '').trim(),
			stock: String(form.get('stock') ?? '').trim()
		};

		const price = Number(values.price);
		const stock = values.stock === '' ? 0 : Number(values.stock);

		if (!values.name) return fail(400, { error: 'Product name is required.', values });
		if (!Number.isFinite(price) || price < 0)
			return fail(400, { error: 'Enter a valid price.', values });
		if (!Number.isInteger(stock) || stock < 0)
			return fail(400, { error: 'Enter a valid stock quantity.', values });

		await sql`
			insert into products (name, price, image, category, stock)
			values (
				${values.name},
				${price},
				${values.image || null},
				${values.category || null},
				${stock}
			)
		`;

		throw redirect(303, '/admin');
	}
};
