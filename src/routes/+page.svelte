<script lang="ts">
	type P = { name: string; price: string; img: string; colors: string[]; sel: number; liked?: boolean };
	const featured: P = { name: 'Chuck 70', price: '65.57', img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=700', colors: ['#1a1a1a', '#d9d9d9'], sel: 0 };
	const trending: P[] = [
		{ name: 'Run Star Hike Canvas Platform', price: '78.70', img: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=500', colors: ['#1a1a1a', '#ffffff'], sel: 0 },
		{ name: 'Chuck Taylor All Star Move Platform', price: '65.57', img: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500', colors: ['#ffffff', '#1a1a1a'], sel: 1 },
		{ name: 'Chuck 70 Pastel Low Top', price: '72.00', img: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500', colors: ['#cfe0ff', '#1a1a1a'], sel: 0, liked: true },
		{ name: 'Run Star Legacy CX', price: '88.44', img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500', colors: ['#ffffff', '#1a1a1a'], sel: 0 }
	];
	let nav = $state('home');
</script>

<div class="app">
	<aside class="sidebar">
		<span class="brand"><svg viewBox="0 0 24 24"><path d="M4 13l6 4-2-5 8 5-1.5-4H21l-9-3 4-6-6 4-2-4-2 9z"/></svg></span>
		<nav class="side-nav">
			<button class="snav {nav === 'home' ? 'active' : ''}" onclick={() => (nav = 'home')}><svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-5h-4v5H5a1 1 0 0 1-1-1z"/></svg>Home</button>
			<button class="snav {nav === 'search' ? 'active' : ''}" onclick={() => (nav = 'search')}><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4-4"/></svg>Search</button>
			<button class="snav {nav === 'wishlist' ? 'active' : ''}" onclick={() => (nav = 'wishlist')}><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9z"/></svg>Wishlist</button>
			<button class="snav {nav === 'account' ? 'active' : ''}" onclick={() => (nav = 'account')}><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>Account</button>
		</nav>
	</aside>

	<main class="content">
		<header class="top">
			<button class="icon menu" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" /></svg></button>
			<span class="brand inline"><svg viewBox="0 0 24 24"><path d="M4 13l6 4-2-5 8 5-1.5-4H21l-9-3 4-6-6 4-2-4-2 9z"/></svg></span>
			<div class="desk-search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4-4"/></svg><input type="text" placeholder="Search sneakers, styles…" /></div>
			<button class="icon cart" aria-label="Cart"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11.2A2 2 0 0 0 9.4 17H18l2-8H6"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg><span class="badge">2</span></button>
		</header>

		<h1 class="title"><span>CONVERSE</span> Collection</h1>

		<div class="slider">
			<article class="card featured">
				<span class="tag"><svg viewBox="0 0 24 24"><path d="M4 13l6 4-2-5 8 5-1.5-4H21l-9-3 4-6-6 4-2-4-2 9z"/></svg></span>
				<button class="heart" aria-label="Wishlist"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9z"/></svg></button>
				<img src={featured.img} alt={featured.name} />
				<div class="f-body">
					<div class="meta"><h2>{featured.name}</h2></div>
					<div class="f-row">
						<p class="price"><i>$</i> {featured.price}</p>
						<div class="f-right">
							<div class="colors">{#each featured.colors as c, i}<span class="dot {i === featured.sel ? 'on' : ''}" style="--c:{c}"></span>{/each}</div>
							<div class="ship"><svg viewBox="0 0 24 24"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg><span>FREE</span></div>
						</div>
					</div>
				</div>
			</article>
		</div>

		<div class="head"><h2>Trending Styles</h2><span class="chev">›</span></div>

		<section class="grid">
			{#each trending as p}
				<article class="card small">
					<button class="heart {p.liked ? 'liked' : ''}" aria-label="Wishlist"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9z"/></svg></button>
					<img src={p.img} alt={p.name} />
					<h3>{p.name}</h3>
					<p class="price"><i>$</i> {p.price}</p>
					<div class="colors">{#each p.colors as c, i}<span class="dot {i === p.sel ? 'on' : ''}" style="--c:{c}"></span>{/each}</div>
				</article>
			{/each}
		</section>
	</main>

	<nav class="tabbar">
		<button class="tab {nav === 'home' ? 'active' : ''}" onclick={() => (nav = 'home')}><svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-5h-4v5H5a1 1 0 0 1-1-1z"/></svg><span>Home</span></button>
		<button class="tab search {nav === 'search' ? 'active' : ''}" onclick={() => (nav = 'search')} aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4-4"/></svg></button>
		<button class="tab {nav === 'wishlist' ? 'active' : ''}" onclick={() => (nav = 'wishlist')}><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9z"/></svg><span>Wishlist</span></button>
		<button class="tab {nav === 'account' ? 'active' : ''}" onclick={() => (nav = 'account')}><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg><span>Account</span></button>
	</nav>
</div>

<style>
	:global(body) { margin: 0; font-family: 'Inter', system-ui, sans-serif; background: #c9d3f5; color: #141414; }
	.app { max-width: 420px; margin: 0 auto; min-height: 100vh; background: #d3daf6; box-sizing: border-box; }
	.content { padding: 18px 18px 96px; }

	/* header */
	.top { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding-top: 6px; }
	.icon { width: 30px; height: 30px; border: 0; background: none; padding: 0; color: #141414; cursor: pointer; position: relative; flex: none; }
	.icon svg { width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
	.brand svg { width: 34px; height: 34px; fill: #141414; }
	.cart .badge { position: absolute; top: -4px; right: -8px; background: #ff5a5f; color: #fff; font-size: 10px; font-weight: 700; border-radius: 8px; padding: 0 5px; }
	.desk-search { display: none; }

	/* title */
	.title { font-size: 26px; font-weight: 500; margin: 22px 0 16px; letter-spacing: .5px; }
	.title span { display: block; font-weight: 800; }

	/* featured card */
	.slider { display: flex; gap: 14px; }
	.card { background: #f6f6fa; border-radius: 18px; position: relative; box-shadow: 0 10px 24px rgba(40,50,90,.08); }
	.featured { flex: 1; padding: 16px; }
	.featured img { width: 100%; height: 150px; object-fit: contain; display: block; margin: 6px 0; }
	.tag { position: absolute; top: 14px; left: 14px; width: 30px; height: 30px; background: #141414; border-radius: 9px; display: grid; place-items: center; }
	.tag svg { width: 18px; height: 18px; fill: #fff; }
	.heart { position: absolute; top: 14px; right: 14px; border: 0; background: none; cursor: pointer; padding: 0; width: 26px; height: 26px; }
	.heart svg { width: 100%; height: 100%; fill: none; stroke: #b7bccb; stroke-width: 1.8; }
	.heart.liked svg { fill: #f5b301; stroke: #f5b301; }
	.meta h2 { font-size: 17px; margin: 4px 0; }
	.f-row { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; }
	.f-right { display: flex; flex-direction: column; align-items: flex-end; gap: 8px; }
	.price { font-size: 16px; font-weight: 700; margin: 0; }
	.price i { color: #f5a623; font-style: normal; }
	.colors { display: flex; gap: 6px; }
	.dot { width: 15px; height: 15px; border-radius: 50%; background: var(--c); border: 1px solid #c8ccd8; }
	.dot.on { box-shadow: 0 0 0 2px #f6f6fa, 0 0 0 3.5px #141414; }
	.ship { display: flex; align-items: center; gap: 4px; font-size: 9px; font-weight: 700; color: #9aa0b4; }
	.ship svg { width: 20px; height: 20px; fill: none; stroke: #9aa0b4; stroke-width: 1.5; }

	/* trending */
	.head { display: flex; align-items: center; justify-content: space-between; margin: 26px 0 12px; }
	.head h2 { font-size: 20px; margin: 0; }
	.chev { font-size: 24px; color: #141414; }
	.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
	.small { padding: 12px 12px 14px; }
	.small img { width: 100%; height: 92px; object-fit: contain; margin: 4px 0 8px; }
	.small h3 { font-size: 12.5px; margin: 0 0 4px; line-height: 1.25; min-height: 31px; }
	.small .price { font-size: 14px; }
	.small .colors { display: flex; justify-content: flex-end; gap: 6px; margin-top: 6px; }
	.small .dot { width: 13px; height: 13px; }

	/* sidebar (desktop only) */
	.sidebar { display: none; }

	/* bottom tab bar (mobile only) */
	.tabbar { position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); width: 100%; max-width: 420px; background: #d3daf6; display: flex; align-items: center; justify-content: space-around; padding: 12px 18px 16px; box-sizing: border-box; }
	.tab { border: 0; background: none; display: flex; flex-direction: column; align-items: center; gap: 3px; color: #9aa0b4; font-size: 10px; font-weight: 600; cursor: pointer; padding: 0; }
	.tab svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
	.tab.active { color: #141414; }
	.tab.search { width: 48px; height: 48px; border-radius: 14px; background: #141414; color: #fff; justify-content: center; gap: 0; transform: translateY(-4px); box-shadow: 0 8px 18px rgba(20,20,20,.25); }
	.tab.search svg { width: 22px; height: 22px; }

	/* ---------- desktop ---------- */
	@media (min-width: 900px) {
		:global(body) { background: #e7ebf7; }
		.app { max-width: none; display: grid; grid-template-columns: 248px 1fr; background: #eef1fb; }
		.content { padding: 32px 48px 56px; max-width: 1240px; }

		.sidebar { display: flex; flex-direction: column; gap: 40px; background: #141414; color: #fff; padding: 30px 20px; box-sizing: border-box; position: sticky; top: 0; height: 100vh; }
		.sidebar .brand svg { width: 38px; height: 38px; fill: #fff; }
		.side-nav { display: flex; flex-direction: column; gap: 6px; }
		.snav { display: flex; align-items: center; gap: 14px; border: 0; background: none; color: #9aa0b4; font-size: 15px; font-weight: 600; font-family: inherit; cursor: pointer; padding: 12px 14px; border-radius: 12px; text-align: left; transition: background .15s, color .15s; }
		.snav svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; flex: none; }
		.snav:hover { color: #fff; background: rgba(255,255,255,.06); }
		.snav.active { background: #d3daf6; color: #141414; }

		.top { padding-top: 0; }
		.menu, .brand.inline { display: none; }
		.desk-search { display: flex; align-items: center; gap: 10px; background: #dfe4f5; border-radius: 999px; padding: 11px 18px; flex: 1; max-width: 460px; }
		.desk-search svg { width: 20px; height: 20px; fill: none; stroke: #8b91a6; stroke-width: 1.8; flex: none; }
		.desk-search input { border: 0; background: none; outline: none; font-size: 14px; width: 100%; color: #141414; font-family: inherit; }

		.title { font-size: 40px; margin: 30px 0 24px; }
		.title span { display: inline; margin-right: 10px; }

		.featured { display: flex; align-items: center; gap: 36px; padding: 34px 40px; }
		.featured img { width: 340px; height: 250px; margin: 0; flex: none; }
		.f-body { flex: 1; }
		.meta h2 { font-size: 30px; margin: 0 0 10px; }
		.f-row { flex-direction: column; align-items: flex-start; gap: 22px; }
		.price { font-size: 22px; }
		.f-right { flex-direction: row; align-items: center; gap: 22px; }
		.ship { font-size: 11px; }

		.grid { grid-template-columns: repeat(4, 1fr); gap: 20px; }
		.small { padding: 16px; }
		.small img { height: 130px; }
		.small h3 { font-size: 14px; min-height: 36px; }
		.small .price { font-size: 15px; }
		.tabbar { display: none; }
	}
</style>
