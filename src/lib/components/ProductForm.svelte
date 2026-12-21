<script lang="ts">
	interface Values {
		name: string;
		price: string;
		image: string;
		category: string;
		stock: string;
	}

	let {
		action = '',
		submitLabel = 'Save product',
		values = {},
		error = null
	}: {
		action?: string;
		submitLabel?: string;
		values?: Partial<Values>;
		error?: string | null;
	} = $props();

	let image = $state(values.image ?? '');
</script>

<form method="POST" {action} class="card">
	{#if error}
		<p class="error">{error}</p>
	{/if}

	<label>
		Product name
		<input name="name" value={values.name ?? ''} placeholder="Chuck 70" required />
	</label>

	<div class="row">
		<label>
			Price (USD)
			<input name="price" type="number" step="0.01" min="0" value={values.price ?? ''} placeholder="65.57" required />
		</label>
		<label>
			Stock
			<input name="stock" type="number" min="0" value={values.stock ?? ''} placeholder="24" />
		</label>
	</div>

	<label>
		Category
		<input name="category" value={values.category ?? ''} placeholder="High Top, Low Top, Platform" />
	</label>

	<label>
		Image URL
		<input name="image" type="url" bind:value={image} placeholder="https://images.unsplash.com/..." />
	</label>

	{#if image}
		<div class="preview"><img src={image} alt="Preview" /></div>
	{/if}

	<div class="actions">
		<a class="cancel" href="/admin">Cancel</a>
		<button type="submit">{submitLabel}</button>
	</div>
</form>

<style>
	.card {
		background: #fff;
		border-radius: 16px;
		padding: 26px 26px 22px;
		box-shadow: 0 1px 3px rgba(20, 20, 20, 0.06);
		max-width: 620px;
		display: flex;
		flex-direction: column;
	}
	.error {
		margin: 0 0 16px;
		padding: 10px 13px;
		background: #ffe6e6;
		color: #b3352f;
		border-radius: 10px;
		font-size: 13px;
	}
	label {
		display: flex;
		flex-direction: column;
		gap: 6px;
		font-size: 12.5px;
		font-weight: 600;
		color: #55596b;
		margin-bottom: 16px;
	}
	input {
		border: 1px solid #d7dbe6;
		background: #fff;
		border-radius: 11px;
		padding: 11px 13px;
		font-size: 14px;
		font-family: inherit;
		color: #141414;
		outline: none;
	}
	input:focus { border-color: #141414; }
	.row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
	.preview { margin: -6px 0 16px; }
	.preview img { width: 96px; height: 96px; border-radius: 12px; object-fit: cover; background: #f0f1f6; border: 1px solid #eceef5; }
	.actions { display: flex; justify-content: flex-end; align-items: center; gap: 12px; border-top: 1px solid #f3f4f9; padding-top: 18px; }
	.cancel { color: #6b7186; text-decoration: none; font-size: 13.5px; font-weight: 700; padding: 11px 12px; }
	.cancel:hover { color: #141414; }
	button {
		border: 0;
		background: #141414;
		color: #fff;
		border-radius: 11px;
		padding: 12px 22px;
		font-size: 13.5px;
		font-weight: 700;
		font-family: inherit;
		cursor: pointer;
	}
	button:hover { background: #2a2a35; }

	@media (max-width: 520px) {
		.row { grid-template-columns: 1fr; gap: 0; }
	}
</style>
