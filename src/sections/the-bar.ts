import { photos } from '../data/photos.ts'
import { html } from '../lib/html.ts'
import { img } from '../lib/photo.ts'
import { container, weeklyList } from './ui.ts'

/**
 * The room, front to back: the Guinness taps under the copy, and the bar from their Instagram
 * filling the right column, its bottom level with the taps. The weekly nights list goes between
 * the copy and the taps once Phil confirms them (src/data/nights.ts).
 */
export function theBar(): string {
  return html`<section id="the-bar" class="py-20 lg:py-28" aria-labelledby="bar-title">
    <div class="${container} grid gap-12 lg:grid-cols-12 lg:gap-14">
      <div class="lg:col-span-6 lg:pt-4">
        <h2 id="bar-title" class="h2">Guinness at the front, pool and darts in the&nbsp;back.</h2>
        <p class="lede mt-6 max-w-[34rem] text-ink/85">Up front, there’s a long wooden bar with red stools under the TVs and a row of NFL helmets, pouring the best Guinness in Maspeth. The back room has the pool table and the dartboard.</p>
        ${weeklyList('mt-10 max-w-[34rem]')}
        ${img(photos.taps, { sizes: '(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 92vw', class: 'mt-12 aspect-[3/2] w-full object-cover' })}
      </div>
      <div class="relative lg:col-span-6">
        ${img(photos.atTheBar, { sizes: '(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 92vw', class: 'aspect-[3/4] w-full object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full' })}
      </div>
    </div>
  </section>`
}
