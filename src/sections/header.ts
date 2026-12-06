import { site } from '../data/site.ts'
import { esc, html } from '../lib/html.ts'
import { icon } from '../lib/icons.ts'
import { container, external, logo, onNight, openStatus, statusOnDark } from './ui.ts'

export const navLinks = [
  { href: '#bills', label: 'Bills games' },
  { href: '#the-bar', label: 'The bar' },
  { href: '#parties', label: 'Parties' },
  { href: '#visit', label: 'Visit' },
] as const

/** A black header (after The Smith) with the sign as the logo and directions in gold. */
export function header(): string {
  return html`<a href="#main" class="skip-link">Skip to content</a>
  <header data-header class="sticky top-0 z-40 border-b border-white/10 bg-night-900 text-white" ${onNight}>
    <div class="${container} flex h-[4.25rem] items-center justify-between gap-6 lg:h-[4.75rem]">
      <a href="/" class="transition-opacity hover:opacity-90" aria-label="${esc(site.name)}, home">${logo('text-[0.98rem] lg:text-[1.1rem]')}</a>

      <nav aria-label="Main" class="hidden items-center gap-8 lg:flex">
        ${navLinks.map((link) => html`<a class="nav-link" href="${link.href}">${link.label}</a>`)}
        <a class="btn btn-gold btn-sm ml-1" href="${site.links.directions}" ${external}>${icon('pin', 'size-4')} Get directions</a>
      </nav>

      <button type="button" class="grid size-11 place-items-center rounded-sm border border-white/30 transition-colors hover:border-white lg:hidden" data-nav-toggle aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu" data-label-open="Open menu" data-label-close="Close menu">
        <span data-icon-open>${icon('menu', 'size-6')}</span>
        <span data-icon-close hidden>${icon('close', 'size-6')}</span>
      </button>
    </div>

    <div id="mobile-nav" class="fixed inset-x-0 bottom-0 z-40 overflow-y-auto border-t border-white/10 bg-night-900 lg:hidden" style="top: var(--nav-top, 4.25rem)" hidden>
      <nav aria-label="Mobile" class="${container} flex min-h-full flex-col pt-2 pb-8">
        <ul>
          ${navLinks.map((link) => html`<li class="border-b border-white/10"><a class="h3 block py-4 text-[1.9rem]" href="${link.href}">${link.label}</a></li>`)}
        </ul>
        <div class="mt-7 space-y-1.5 text-white/85">
          ${openStatus(statusOnDark)}
          <p><a class="underline decoration-white/30 underline-offset-4 hover:decoration-white" href="${site.links.directions}" ${external}>${site.address.street}, ${site.address.locality}</a></p>
        </div>
        <div class="mt-7 grid grid-cols-2 gap-3">
          <a class="btn btn-gold" href="${site.links.directions}" ${external}>${icon('pin', 'size-5')} Directions</a>
          <a class="btn btn-outline-light" href="${site.phoneHref}">${icon('phone', 'size-5')} Call</a>
        </div>
      </nav>
    </div>
  </header>`
}
