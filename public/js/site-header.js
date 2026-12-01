class LouieSiteHeader extends HTMLElement {
	connectedCallback() {
		if (this.querySelector('header')) {
			return;
		}

		this.innerHTML = `
			<header>
				<nav aria-label="Main">
					<h2 class="visually-hidden">Top level navigation menu</h2>
					<ul class="nav top-nav">
						<li>
							<a href="/">
								<img class="logo"
									src="/images/handwritten_louie_christie_600x220.jpg"
									alt="Louie Christie"
									title="Louie Christie (handwritten logo)" />
							</a>
						</li>
						<li class="nav-item">
							<a href="/"><span role="presentation" aria-hidden="true" class="home-icon">⌂</span> Home</a>
						</li>
						<li class="nav-item">
							<a href="/adventure/">Adventure</a>
						</li>
						<li class="nav-item">
							<a href="/tech/">Tech</a>
						</li>
						<li class="nav-item">
							<a href="https://comedy.louiechristie.com/">Comedy</a>
						</li>
					</ul>
					<ul class="nav">
						<li class="nav-item">
							<a class="nav-link" href="/tech/experiments/">Inventions</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" href="/memes/">Shorts</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" href="/blog/">Blog</a>
						</li>
					</ul>
					<h2 class="visually-hidden">Secondary level navigation menu</h2>
					<ul class="nav third-nav">
						<li class="nav-item">
							<a class="nav-link" href="/about/">About</a>
						</li>
						<li class="nav-item">
							<a class="nav-link" href="/contact/">Contact</a>
						</li>
					</ul>
				</nav>
			</header>
		`;

		const currentUrl = new URL(window.location.href);
		for (const link of this.querySelectorAll('a[href]')) {
			const targetUrl = new URL(link.getAttribute('href'), currentUrl.origin);
			const isHome = targetUrl.pathname === '/';
			let isCurrentPage = false;

			if (targetUrl.host === currentUrl.host) {
				if (isHome) {
					isCurrentPage = currentUrl.pathname === '/';
				} else {
					isCurrentPage =
						currentUrl.pathname === targetUrl.pathname ||
						currentUrl.pathname.startsWith(targetUrl.pathname);
				}
			}

			if (isCurrentPage) {
				link.setAttribute('aria-current', 'page');
				link.closest('li')?.classList.add('selected');
			}
		}
	}
}

if (!customElements.get('louie-site-header')) {
	customElements.define('louie-site-header', LouieSiteHeader);
}
