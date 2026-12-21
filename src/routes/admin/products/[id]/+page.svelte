<script lang="ts">
	import ProductForm from '#lib/components/ProductForm.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	const values = $derived(form?.values ?? data.product);
</script>

<svelte:head><title>Edit product · Admin</title></svelte:head>

<header class="head">
	<a class="back" href="/admin">
		<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg>
		Products
	</a>
	<h1>Edit product</h1>
	<p>Update <b>{data.product.name}</b></p>
</header>

<ProductForm submitLabel="Save changes" {values} error={form?.error} />

<style>
	.head { margin-bottom: 22px; }
	.back {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		color: #6b7186;
		text-decoration: none;
		font-size: 13px;
		font-weight: 700;
		margin-bottom: 10px;
	}
	.back:hover { color: #141414; }
	.back svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
	h1 { margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.3px; }
	.head p { margin: 4px 0 0; color: #6b7186; font-size: 13.5px; }
	.head b { color: #141414; }
</style>
