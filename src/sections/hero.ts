import { photos } from '../data/photos.ts'
import { site } from '../data/site.ts'
import { html } from '../lib/html.ts'
import { icon } from '../lib/icons.ts'
import { img } from '../lib/photo.ts'
import { container, external, nextGame, onNight, openStatus, statusOnDark } from './ui.ts'

/**
 * The first screen continues the black of the header, like walking in at night: what GlenPatrick's
 * is in one line, what's there in another, directions in gold, and under a hairline whether it's
 * open right now and when the Bills play next. Beside it, the back room from their own Instagram:
 * the pool table, the neon and an Andre Reed jersey on the wall.
 */
export function hero(): string {
  return html`<section class="bg-night-900 text-white" ${onNight} aria-labelledby="hero-title">
    <div class="${container} grid gap-10 pt-10 pb-14 sm:pt-14 lg:grid-cols-12 lg:items-center lg:gap-14 lg:pt-14 lg:pb-20">
      <div class="lg:col-span-7">
        <h1 id="hero-title" class="h1">An Irish pub in Maspeth, and the home of Bills fans in&nbsp;Queens.</h1>
        <p class="lede mt-6 max-w-[34rem] text-white/85">Guinness on tap, the game on every TV, and a pool table and a dartboard in the back room.</p>
        <div class="mt-8 grid gap-3 sm:flex sm:flex-wrap">
          <a class="btn btn-gold" href="${site.links.directions}" ${external}>${icon('pin', 'size-5')} Get directions</a>
          <a class="btn btn-outline-light tabular-nums" href="${site.phoneHref}">${icon('phone', 'size-5')} ${site.phone}</a>
        </div>

        <div class="mt-10 max-w-[34rem] space-y-2 border-t border-white/15 pt-5">
          ${openStatus(statusOnDark)}
          <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            ${nextGame('text-white/85')}
            <a class="link-light text-[0.95rem]" href="#bills">Bills schedule</a>
          </div>
        </div>
      </div>

      <div class="lg:col-span-5">
        ${img(photos.backRoom, { sizes: '(min-width: 1280px) 470px, (min-width: 1024px) 38vw, 92vw', priority: true, class: 'aspect-square w-full object-cover' })}
      </div>
    </div>
  </section>`
}
