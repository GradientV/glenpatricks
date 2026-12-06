import { photos } from '../data/photos.ts'
import { press, reviews } from '../data/reviews.ts'
import { site } from '../data/site.ts'
import { esc, html } from '../lib/html.ts'
import { img } from '../lib/photo.ts'
import { container, external } from './ui.ts'

/**
 * The Google rating as the headline, three short quotes and the Eat Up New York line, divided by
 * hairlines, beside a tall pour from their Instagram.
 */
export function reviewsSection(): string {
  const quotes = [
    ...reviews.map((review) => ({ quote: review.quote, by: review.author, where: `on ${review.source}`, url: review.url })),
    { quote: press.quote, by: press.outlet, where: `in “${press.title}”`, url: press.url },
  ]
  return html`<section id="reviews" class="border-t border-line py-20 lg:py-28" aria-labelledby="reviews-title">
    <div class="${container} grid gap-12 lg:grid-cols-12 lg:gap-14">
      <div class="order-2 lg:order-1 lg:col-span-5">
        ${img(photos.tallPour, { sizes: '(min-width: 1280px) 480px, (min-width: 1024px) 38vw, 92vw', class: 'aspect-[4/5] w-full object-cover lg:aspect-[3/4]' })}
      </div>
      <div class="order-1 lg:order-2 lg:col-span-7">
        <h2 id="reviews-title" class="h2">${site.rating.stars} stars from ${site.rating.count} reviews on&nbsp;Google.</h2>
        <ul class="mt-10 border-t border-line">
          ${quotes.map(
            (item) => html`<li class="border-b border-line py-7">
              <figure>
                <blockquote class="text-[1.4rem] leading-[1.35] font-medium tracking-[-0.01em] text-pretty lg:text-[1.55rem]"><p>“${esc(item.quote)}”</p></blockquote>
                <figcaption class="mt-3 text-ink/75"><span class="font-semibold text-ink">${esc(item.by)}</span> ${esc(item.where)}</figcaption>
              </figure>
            </li>`,
          )}
        </ul>
        <p class="mt-7"><a class="link" href="${site.links.google}" ${external}>Read every review on Google</a></p>
      </div>
    </div>
  </section>`
}
