<script lang="ts">
	import type { LayoutProps } from './$types';
	let { children, data }: LayoutProps = $props();
</script>

<svelte:head><title>Converse · Admin</title></svelte:head>

<div class="shell">
	<aside class="side">
		<a class="logo" href="/admin">
			<svg viewBox="0 0 24 24"><path d="M4 13l6 4-2-5 8 5-1.5-4H21l-9-3 4-6-6 4-2-4-2 9z" /></svg>
			<span>Converse<b>Admin</b></span>
		</a>

		<nav>
			<a href="/admin"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" /></svg>Products</a>
			<a href="/admin/products/new"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>New product</a>
			<a href="/"><svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-5h-4v5H5a1 1 0 0 1-1-1z" /></svg>View store</a>
		</nav>

		<div class="foot">
			<span class="who">{data.admin?.username}</span>
			<form method="POST" action="/admin/logout">
				<button type="submit">Logout</button>
			</form>
		</div>
	</aside>

	<main class="main">
		{@render children()}
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		font-family: 'Inter', system-ui, sans-serif;
		background: #eef1fb;
		color: #141414;
	}
	.shell { display: grid; grid-template-columns: 248px 1fr; min-height: 100vh; }
	.side {
		background: #141414;
		color: #fff;
		padding: 26px 18px;
		display: flex;
		flex-direction: column;
		gap: 30px;
		position: sticky;
		top: 0;
		height: 100vh;
		box-sizing: border-box;
	}
	.logo { display: flex; align-items: center; gap: 10px; color: #fff; text-decoration: none; font-size: 15px; font-weight: 500; }
	.logo svg { width: 26px; height: 26px; fill: #fff; }
	.logo b { font-weight: 800; }
	.logo span { display: flex; flex-direction: column; line-height: 1.15; }
	nav { display: flex; flex-direction: column; gap: 4px; flex: 1; }
	nav a {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 11px 12px;
		border-radius: 11px;
		color: #9aa0b4;
		text-decoration: none;
		font-size: 14px;
		font-weight: 600;
	}
	nav a svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
	nav a:hover { background: rgba(255, 255, 255, 0.07); color: #fff; }
	.foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 16px; }
	.who { font-size: 13px; color: #9aa0b4; font-weight: 600; }
	.foot button {
		border: 1px solid rgba(255, 255, 255, 0.16);
		background: none;
		color: #fff;
		border-radius: 9px;
		padding: 7px 12px;
		font-size: 12.5px;
		font-weight: 600;
		font-family: inherit;
		cursor: pointer;
	}
	.foot button:hover { background: rgba(255, 255, 255, 0.1); }
	.main { padding: 32px 40px 56px; max-width: 1100px; }

	@media (max-width: 760px) {
		.shell { grid-template-columns: 1fr; }
		.side { position: static; height: auto; }
		nav { flex-direction: row; }
		.main { padding: 22px 18px 48px; }
	}
</style>
