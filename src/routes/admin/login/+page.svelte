<script lang="ts">
	import type { PageProps } from './$types';
	let { form }: PageProps = $props();
</script>

<svelte:head><title>Admin · Sign in</title></svelte:head>

<div class="wrap">
	<form method="POST" class="card">
		<h1>Converse <span>Admin</span></h1>
		<p class="sub">Sign in to manage products</p>

		{#if form?.error}
			<p class="error">{form.error}</p>
		{/if}

		<label>
			Username
			<input name="username" value={form?.username ?? ''} autocomplete="username" required />
		</label>
		<label>
			Password
			<input name="password" type="password" autocomplete="current-password" required />
		</label>

		<button type="submit">Sign in</button>
		<p class="hint">Demo credentials: <b>wahid</b> / <b>zzZ</b></p>
	</form>
</div>

<style>
	:global(body) {
		margin: 0;
		font-family: 'Inter', system-ui, sans-serif;
		background: #141414;
		color: #141414;
	}
	.wrap {
		min-height: 100vh;
		display: grid;
		place-items: center;
		padding: 24px;
		box-sizing: border-box;
		background: radial-gradient(1200px 600px at 50% -10%, #2a2a35, #141414);
	}
	.card {
		width: 100%;
		max-width: 380px;
		background: #f6f6fa;
		border-radius: 20px;
		padding: 32px 28px;
		box-sizing: border-box;
		box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
		display: flex;
		flex-direction: column;
	}
	h1 { font-size: 24px; font-weight: 500; margin: 0; letter-spacing: 0.4px; }
	h1 span { font-weight: 800; display: block; }
	.sub { margin: 6px 0 22px; color: #6b7186; font-size: 13px; }
	.error {
		margin: 0 0 16px;
		padding: 10px 12px;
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
	button {
		margin-top: 4px;
		border: 0;
		background: #141414;
		color: #fff;
		border-radius: 11px;
		padding: 13px;
		font-size: 14px;
		font-weight: 700;
		font-family: inherit;
		cursor: pointer;
	}
	button:hover { background: #2a2a35; }
	.hint { margin: 18px 0 0; text-align: center; font-size: 12px; color: #9aa0b4; }
</style>
