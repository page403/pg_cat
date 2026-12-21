<script lang="ts">
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	const money = (value: number | string) => `$${Number(value).toFixed(2)}`;

	function confirmDelete(node: HTMLFormElement) {
		const onsubmit = (event: SubmitEvent) => {
			if (!window.confirm('Delete this product? This cannot be undone.')) {
				event.preventDefault();
			}
		};
		node.addEventListener('submit', onsubmit);
		return {
			destroy() {
				node.removeEventListener('submit', onsubmit);
			}
		};
	}
</script>

<svelte:head><title>Products · Admin</title></svelte:head>

<header class="head">
	<div>
		<h1>Products</h1>
		<p>Manage your store catalog</p>
	</div>
	<a class="cta" href="/admin/products/new">
		<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
		New product
	</a>
</header>

{#if form?.error}
	<p class="flash error">{form.error}</p>
{/if}
{#if form?.success}
	<p class="flash ok">Product deleted.</p>
{/if}

<section class="stats">
	<div class="stat">
		<span class="label">Total products</span>
		<strong>{data.count}</strong>
	</div>
	<div class="stat">
		<span class="label">Inventory value</span>
		<strong>{money(data.value)}</strong>
	</div>
</section>

<div class="panel">
	{#if data.products.length === 0}
		<p class="empty">No products yet. <a href="/admin/products/new">Add your first product</a>.</p>
	{:else}
		<table>
			<thead>
				<tr>
					<th>Product</th>
					<th>Category</th>
					<th>Price</th>
					<th>Stock</th>
					<th class="act-col"></th>
				</tr>
			</thead>
			<tbody>
				{#each data.products as p (p.id)}
					<tr>
						<td>
							<div class="prod">
								<img src={p.image} alt={p.name} />
								<span>{p.name}</span>
							</div>
						</td>
						<td>{p.category ?? '—'}</td>
						<td class="price">{money(p.price)}</td>
						<td>
							<span class="stock" class:low={p.stock <= 8}>{p.stock}</span>
						</td>
						<td class="act-col">
							<div class="act">
								<a href="/admin/products/{p.id}">Edit</a>
								<form method="POST" action="?/delete" use:confirmDelete>
									<input type="hidden" name="id" value={p.id} />
									<button type="submit">Delete</button>
								</form>
							</div>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	{/if}
</div>

<style>
	.head {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 16px;
		margin-bottom: 24px;
	}
	h1 { margin: 0; font-size: 26px; font-weight: 700; letter-spacing: -0.3px; }
	.head p { margin: 4px 0 0; color: #6b7186; font-size: 13.5px; }
	.cta {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		background: #141414;
		color: #fff;
		text-decoration: none;
		font-size: 13.5px;
		font-weight: 700;
		padding: 11px 16px;
		border-radius: 11px;
	}
	.cta:hover { background: #2a2a35; }
	.cta svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; }
	.flash { margin: 0 0 16px; padding: 11px 14px; border-radius: 11px; font-size: 13px; }
	.flash.error { background: #ffe6e6; color: #b3352f; }
	.flash.ok { background: #e2f6e8; color: #1f7a3d; }
	.stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-bottom: 24px; }
	.stat {
		background: #fff;
		border-radius: 16px;
		padding: 20px 22px;
		box-shadow: 0 1px 3px rgba(20, 20, 20, 0.06);
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.label { font-size: 12.5px; font-weight: 600; color: #6b7186; }
	.stat strong { font-size: 28px; font-weight: 800; letter-spacing: -0.5px; }
	.panel { background: #fff; border-radius: 16px; box-shadow: 0 1px 3px rgba(20, 20, 20, 0.06); overflow: hidden; }
	.empty { padding: 40px; text-align: center; color: #6b7186; font-size: 14px; }
	.empty a { color: #141414; font-weight: 700; }
	table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
	th {
		text-align: left;
		padding: 14px 18px;
		font-size: 11.5px;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		color: #9aa0b4;
		border-bottom: 1px solid #eceef5;
	}
	td { padding: 13px 18px; border-bottom: 1px solid #f3f4f9; vertical-align: middle; }
	tbody tr:last-child td { border-bottom: 0; }
	.prod { display: flex; align-items: center; gap: 12px; }
	.prod img { width: 46px; height: 46px; border-radius: 10px; object-fit: cover; background: #f0f1f6; }
	.prod span { font-weight: 600; }
	.price { font-weight: 700; }
	.stock { display: inline-block; min-width: 30px; text-align: center; padding: 3px 9px; border-radius: 999px; background: #eef1fb; font-weight: 700; font-size: 12.5px; }
	.stock.low { background: #ffe6e6; color: #b3352f; }
	.act-col { text-align: right; }
	.act { display: inline-flex; align-items: center; gap: 8px; justify-content: flex-end; }
	.act a, .act button {
		font: inherit;
		font-size: 12.5px;
		font-weight: 700;
		padding: 7px 13px;
		border-radius: 9px;
		border: 1px solid #d7dbe6;
		background: #fff;
		color: #141414;
		cursor: pointer;
		text-decoration: none;
	}
	.act a:hover { background: #f3f4f9; }
	.act button { color: #b3352f; border-color: #f2c6c3; }
	.act button:hover { background: #ffe6e6; }

	@media (max-width: 760px) {
		.head { flex-direction: column; align-items: stretch; }
		.stats { grid-template-columns: 1fr; }
		th:nth-child(2), td:nth-child(2) { display: none; }
	}
</style>
