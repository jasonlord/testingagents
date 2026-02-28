/**
 * RealEstateBrochure Component
 * Tailwind-based brochure page for Webflow embeds.
 */
export const RealEstateBrochure = () => {
  return /* html */ `
    <div class="min-h-screen bg-slate-50 text-slate-900">
      <header class="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div class="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" class="text-xl font-semibold tracking-tight">BrightStone Realty</a>
          <nav class="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#listings" class="transition hover:text-slate-900">Listings</a>
            <a href="#about" class="transition hover:text-slate-900">About</a>
            <a href="#testimonials" class="transition hover:text-slate-900">Testimonials</a>
            <a href="#contact" class="rounded-full bg-slate-900 px-4 py-2 text-white transition hover:bg-slate-700">Contact</a>
          </nav>
        </div>
      </header>

      <main id="home">
        <section class="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700">
          <div class="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 text-white md:grid-cols-2 md:items-center">
            <div>
              <p class="mb-4 inline-flex rounded-full border border-white/30 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-100">
                Serving Metro Area Since 2009
              </p>
              <h1 class="text-4xl font-bold leading-tight sm:text-5xl">
                Find a home that fits your life, not just your budget.
              </h1>
              <p class="mt-5 max-w-xl text-base text-slate-200 sm:text-lg">
                BrightStone Realty helps buyers, sellers, and investors make confident real estate decisions with local market expertise and transparent guidance.
              </p>
              <div class="mt-8 flex flex-wrap gap-3">
                <a href="#listings" class="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                  View Featured Homes
                </a>
                <a href="#contact" class="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  Schedule a Consultation
                </a>
              </div>
            </div>

            <div class="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur">
              <h2 class="text-lg font-semibold">Why homeowners choose us</h2>
              <dl class="mt-6 space-y-5">
                <div class="flex items-start justify-between gap-5 border-b border-white/20 pb-4">
                  <dt class="text-sm text-slate-200">Average days on market</dt>
                  <dd class="text-xl font-semibold">18</dd>
                </div>
                <div class="flex items-start justify-between gap-5 border-b border-white/20 pb-4">
                  <dt class="text-sm text-slate-200">Buyer satisfaction score</dt>
                  <dd class="text-xl font-semibold">98%</dd>
                </div>
                <div class="flex items-start justify-between gap-5 pb-1">
                  <dt class="text-sm text-slate-200">Local agents in network</dt>
                  <dd class="text-xl font-semibold">42</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="listings" class="mx-auto w-full max-w-6xl px-6 py-16">
          <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p class="text-sm font-semibold uppercase tracking-wide text-slate-500">Featured Listings</p>
              <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900">Homes worth a closer look</h2>
            </div>
            <a href="#contact" class="text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-slate-900">
              Request full inventory
            </a>
          </div>

          <div class="mt-8 grid gap-6 md:grid-cols-3">
            <article class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div class="h-40 bg-gradient-to-br from-slate-300 to-slate-100"></div>
              <div class="p-5">
                <h3 class="text-lg font-semibold">Riverside Townhome</h3>
                <p class="mt-2 text-sm text-slate-600">3 bed, 2.5 bath, private garage, and walkable river trail access.</p>
                <p class="mt-4 text-base font-semibold text-slate-900">$489,000</p>
              </div>
            </article>

            <article class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div class="h-40 bg-gradient-to-br from-amber-200 to-orange-100"></div>
              <div class="p-5">
                <h3 class="text-lg font-semibold">Oakview Family Home</h3>
                <p class="mt-2 text-sm text-slate-600">4 bed, 3 bath, open kitchen layout, and highly rated school zone.</p>
                <p class="mt-4 text-base font-semibold text-slate-900">$735,000</p>
              </div>
            </article>

            <article class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div class="h-40 bg-gradient-to-br from-sky-200 to-indigo-100"></div>
              <div class="p-5">
                <h3 class="text-lg font-semibold">Downtown Loft</h3>
                <p class="mt-2 text-sm text-slate-600">2 bed, 2 bath, skyline views, secure parking, and modern finishes.</p>
                <p class="mt-4 text-base font-semibold text-slate-900">$612,000</p>
              </div>
            </article>
          </div>
        </section>

        <section id="about" class="border-y border-slate-200 bg-white">
          <div class="mx-auto grid w-full max-w-6xl gap-10 px-6 py-16 md:grid-cols-2">
            <div>
              <p class="text-sm font-semibold uppercase tracking-wide text-slate-500">About BrightStone</p>
              <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900">Local expertise, client-first process</h2>
              <p class="mt-5 text-slate-600">
                Our team combines neighborhood-level insights with a data-driven strategy to help you buy or sell with confidence. From first showing to final signature, we keep the process straightforward and stress-free.
              </p>
            </div>
            <ul class="grid gap-4 sm:grid-cols-2">
              <li class="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p class="text-sm font-semibold text-slate-900">Market Analysis</p>
                <p class="mt-1 text-sm text-slate-600">Pricing guidance based on real-time comps and local trends.</p>
              </li>
              <li class="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p class="text-sm font-semibold text-slate-900">Negotiation Support</p>
                <p class="mt-1 text-sm text-slate-600">Clear, strategic offers that protect your best interests.</p>
              </li>
              <li class="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p class="text-sm font-semibold text-slate-900">Marketing Reach</p>
                <p class="mt-1 text-sm text-slate-600">Professional listing assets and broad multi-channel exposure.</p>
              </li>
              <li class="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p class="text-sm font-semibold text-slate-900">Closing Coordination</p>
                <p class="mt-1 text-sm text-slate-600">Timeline management with lenders, inspectors, and title teams.</p>
              </li>
            </ul>
          </div>
        </section>

        <section id="testimonials" class="mx-auto w-full max-w-6xl px-6 py-16">
          <p class="text-sm font-semibold uppercase tracking-wide text-slate-500">Client Stories</p>
          <h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900">Trusted by buyers and sellers</h2>
          <div class="mt-8 grid gap-6 md:grid-cols-2">
            <blockquote class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p class="text-slate-700">
                "BrightStone helped us sell in less than three weeks and guided us through every decision. We always felt informed and supported."
              </p>
              <footer class="mt-4 text-sm font-semibold text-slate-900">A. Martinez, Seller</footer>
            </blockquote>
            <blockquote class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p class="text-slate-700">
                "As first-time buyers, we appreciated how clear the process was. Our agent negotiated a great deal and kept everything on track."
              </p>
              <footer class="mt-4 text-sm font-semibold text-slate-900">J. and K. Patel, Buyers</footer>
            </blockquote>
          </div>
        </section>
      </main>

      <footer id="contact" class="border-t border-slate-200 bg-slate-900 text-slate-100">
        <div class="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 class="text-2xl font-bold">Ready to move forward?</h2>
            <p class="mt-2 text-sm text-slate-300">Call (555) 019-8842 or email hello@brightstonerealty.com</p>
          </div>
          <a href="mailto:hello@brightstonerealty.com" class="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">
            Book a free consultation
          </a>
        </div>
        <div class="border-t border-slate-700">
          <div class="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 text-xs text-slate-400">
            <p>BrightStone Realty</p>
            <p>Copyright <span data-current-year></span>. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  `;
};

/**
 * Initialize brochure behaviors.
 */
export const initRealEstateBrochure = (rootElement) => {
  if (!rootElement) {
    return;
  }

  const yearEl = rootElement.querySelector('[data-current-year]');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
};
