import { error, fail, redirect } from '@sveltejs/kit';
import { sql } from '#lib/server/db';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const id = Number(params.id);
	if (!Number.isInteger(id)) throw error(404, 'Product not found');

	const rows = await sql`
		select id, name, price, image, category, stock
		from products
		where id = ${id}
		limit 1
	`;
	const product = rows[0];
	if (!product) throw error(404, 'Product not found');

	return {
		product: {
			name: product.name as string,
			price: String(product.price),
			image: (product.image as string) ?? '',
			category: (product.category as string) ?? '',
			stock: String(product.stock)
		}
	};
};

export const actions: Actions = {
	default: async ({ request, params }) => {
		const form = await request.formData();

		const values = {
			name: String(form.get('name') ?? '').trim(),
			price: String(form.get('price') ?? '').trim(),
			image: String(form.get('image') ?? '').trim(),
			category: String(form.get('category') ?? '').trim(),
			stock: String(form.get('stock') ?? '').trim()
		};

		const id = Number(params.id);
		if (!Number.isInteger(id)) return fail(400, { error: 'Invalid product id', values });

		const price = Number(values.price);
		const stock = values.stock === '' ? 0 : Number(values.stock);

		if (!values.name) return fail(400, { error: 'Product name is required.', values });
		if (!Number.isFinite(price) || price < 0)
			return fail(400, { error: 'Enter a valid price.', values });
		if (!Number.isInteger(stock) || stock < 0)
			return fail(400, { error: 'Enter a valid stock quantity.', values });

		await sql`
			update products set
				name = ${values.name},
				price = ${price},
				image = ${values.image || null},
				category = ${values.category || null},
				stock = ${stock}
			where id = ${id}
		`;

		throw redirect(303, '/admin');
	}
};
