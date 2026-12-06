import { site } from '../data/site.ts'
import { esc, html } from '../lib/html.ts'
import { icon } from '../lib/icons.ts'
import { navLinks } from './header.ts'
import { container, external, logo, onNight, weekLines } from './ui.ts'

const linkClass = 'transition-colors hover:text-white hover:underline underline-offset-4'

/** The fixed Call / Directions / Hours bar on phones, with Directions in gold. */
function actionBar(): string {
  const cell = 'caps flex flex-col items-center justify-center gap-1 py-2.5 text-[0.8rem]'
  return html`<nav aria-label="Quick actions" class="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 divide-x divide-white/15 border-t border-white/15 bg-night-900 pb-[env(safe-area-inset-bottom)] text-white lg:hidden" ${onNight}>
    <a class="${cell}" href="${site.phoneHref}">${icon('phone', 'size-5')} Call</a>
    <a class="${cell} bg-gold text-night-950" href="${site.links.directions}" ${external}>${icon('pin', 'size-5')} Directions</a>
    <a class="${cell}" href="#visit">${icon('clock', 'size-5')} Hours</a>
  </nav>`
}

/** The darkest black, with the sign and their own line set large: "Best Guinness in Maspeth." */
export function footer(): string {
  const { street, locality, region, postalCode } = site.address
  return html`<footer class="bg-night-950 text-white/80" ${onNight}>
    <div class="${container} pt-16 pb-14">
      <div class="flex flex-col gap-8 border-b border-white/15 pb-12 md:flex-row md:items-end md:justify-between">
        <a href="/" class="inline-block self-start transition-opacity hover:opacity-90" aria-label="${esc(site.name)}, home">${logo('text-[1.6rem] lg:text-[1.9rem]')}</a>
        <p class="h2 text-white md:text-right">${esc(site.motto)}.</p>
      </div>

      <div class="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <address class="leading-relaxed not-italic lg:col-span-4">
          <a class="${linkClass}" href="${site.links.directions}" ${external}>${street}<br />${locality}, ${region} ${postalCode}</a><br />
          <a class="${linkClass} mt-3 inline-block text-[1.15rem] font-semibold text-white tabular-nums" href="${site.phoneHref}">${site.phone}</a><br />
          <a class="${linkClass} mt-1 inline-flex items-center gap-2" href="${site.instagram.url}" ${external}>${icon('instagram', 'size-4')} @${site.instagram.handle}</a>
        </address>

        <div class="leading-relaxed lg:col-span-4">
          <dl>
            ${weekLines().map((line) => html`<dt>${line.days}</dt><dd class="mb-2 font-semibold text-white tabular-nums">${line.hours}</dd>`)}
          </dl>
          <p class="mt-3">Home of the Queens Bills Backers</p>
        </div>

        <nav aria-label="Footer" class="lg:col-span-4">
          <ul class="space-y-1.5 leading-relaxed">
            ${navLinks.map((link) => html`<li><a class="${linkClass}" href="${link.href}">${link.label}</a></li>`)}
            <li><a class="${linkClass}" href="#reviews">Reviews</a></li>
          </ul>
        </nav>
      </div>
    </div>

    <div class="border-t border-white/15">
      <div class="${container} flex flex-col gap-2 py-6 text-[0.92rem] text-white/70 md:flex-row md:items-center md:justify-between">
        <p>© <span data-year>${new Date().getFullYear()}</span> ${esc(site.name)}, Maspeth, Queens</p>
        <p>Designed and built by <a class="font-semibold text-white underline-offset-4 hover:underline" href="https://gradientv.com" ${external}>GradientV</a></p>
      </div>
    </div>
    <div class="h-16 lg:hidden" aria-hidden="true"></div>
  </footer>
  ${actionBar()}`
}
