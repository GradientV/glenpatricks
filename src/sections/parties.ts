import { photos } from '../data/photos.ts'
import { partyReview } from '../data/reviews.ts'
import { site } from '../data/site.ts'
import { esc, html } from '../lib/html.ts'
import { icon } from '../lib/icons.ts'
import { img } from '../lib/photo.ts'
import { container, external, onNight } from './ui.ts'

/**
 * The black band again, for parties: the back room set for a birthday (a customer's photo), the
 * review that customer wrote about it, and two ways to ask about a date. No form: the bar has no email
 * address, so a call or an Instagram message is how they'd take a booking today.
 * TODO: ask Phil how he'd like party requests to reach him, and how many the back room holds.
 */
export function parties(): string {
  return html`<section id="parties" class="bg-night-900 text-white" ${onNight} aria-labelledby="parties-title">
    <div class="${container} grid gap-12 py-20 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-28">
      <div class="lg:col-span-7">
        ${img(photos.party, { sizes: '(min-width: 1280px) 690px, (min-width: 1024px) 54vw, 92vw', class: 'aspect-[4/3] w-full object-cover' })}
      </div>

      <div class="lg:col-span-5">
        <h2 id="parties-title" class="h2">Throw your birthday party in the back&nbsp;room.</h2>
        <p class="lede mt-6 text-white/85">The back room has hosted birthdays like this one, with a buffet along the wall and a cloth over the pool table. Call the bar or send a message on Instagram to ask about your date.</p>

        <figure class="mt-9 border-t border-white/15 pt-7">
          <blockquote class="text-[1.3rem] leading-[1.4] font-medium text-pretty"><p>“${esc(partyReview.quote)}”</p></blockquote>
          <figcaption class="mt-3 text-white/75"><span class="font-semibold text-white">${esc(partyReview.author)}</span> on ${esc(partyReview.source)}</figcaption>
        </figure>

        <div class="mt-9 grid max-w-[28rem] gap-3">
          <a class="btn btn-gold" href="${site.phoneHref}">${icon('phone', 'size-5')} Call about a party</a>
          <a class="btn btn-outline-light" href="${site.instagram.message}" ${external}>${icon('instagram', 'size-5')} Message on Instagram</a>
        </div>
      </div>
    </div>
  </section>`
}
