import { photos } from '../data/photos.ts'
import { fullAddress, site } from '../data/site.ts'
import { html } from '../lib/html.ts'
import { icon } from '../lib/icons.ts'
import { img } from '../lib/photo.ts'
import { container, external, hoursLine, openStatus } from './ui.ts'

/**
 * Where to find it. The sign is the landmark, so the headline says to look for it, beside the
 * front by day (the owner's photo). Underneath, the map with "Loading map…" behind it until it
 * paints, and on desktop the sign lit up at night (their Instagram) at the same height.
 */
export function visit(): string {
  const { street, locality, region, postalCode } = site.address
  return html`<section id="visit" class="border-t border-line py-20 lg:py-28" aria-labelledby="visit-title">
    <div class="${container} grid gap-12 lg:grid-cols-12 lg:gap-14">
      <div class="lg:col-span-5">
        <h2 id="visit-title" class="h2">Look for the red sign on 65th&nbsp;Place.</h2>
        <p class="mt-6 text-[1.25rem] leading-[1.4]">${street}<br />${locality}, ${region} ${postalCode}</p>
        <button type="button" class="js-only link mt-2 inline-flex cursor-pointer items-center gap-1.5" data-copy="${fullAddress}" data-copied="Copied">
          ${icon('copy', 'size-4')}${icon('check', 'size-4 hidden')}
          <span data-copy-label>Copy address</span>
        </button>

        <div class="mt-9 space-y-1">
          ${openStatus('caps text-[0.95rem] text-sign-700')}
          <p class="js-only text-ink/85">${hoursLine()}</p>
          <p class="text-ink/85">${site.access}</p>
        </div>

        <div class="mt-9 grid gap-3 sm:flex sm:flex-wrap">
          <a class="btn btn-red" href="${site.links.directions}" ${external}>${icon('pin', 'size-5')} Get directions</a>
          <a class="btn btn-outline tabular-nums" href="${site.phoneHref}">${icon('phone', 'size-5')} ${site.phone}</a>
        </div>
        <p class="mt-6">
          <a class="link inline-flex items-center gap-2" href="${site.instagram.url}" ${external}>${icon('instagram', 'size-5')} @${site.instagram.handle}</a>
        </p>
      </div>

      <div class="lg:col-span-7">
        ${img(photos.storefront, { sizes: '(min-width: 1280px) 680px, (min-width: 1024px) 54vw, 92vw', class: 'aspect-[4/3] w-full object-cover' })}
      </div>

      <div class="map-frame aspect-[4/3] sm:aspect-[16/9] lg:col-span-8 lg:aspect-auto lg:h-[26rem]">
        <p class="absolute inset-0 grid place-items-center text-ink/70" aria-hidden="true">Loading map…</p>
        <iframe class="relative block size-full" src="${site.links.mapEmbed}" title="Map: GlenPatrick’s Pub at ${street}, ${locality}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>

      <div class="hidden lg:col-span-4 lg:block">
        ${img(photos.signAtNight, { sizes: '(min-width: 1280px) 365px, 28vw', class: 'h-[26rem] w-full object-cover' })}
      </div>
    </div>
  </section>`
}
