import { hours } from '../data/hours.ts'
import { fullAddress, site } from '../data/site.ts'
import { DAY_NAMES, toIsoTime, WEEK_ORDER } from '../lib/hours.ts'
import { esc, html } from '../lib/html.ts'
import { hoursLine } from './ui.ts'

const image = `${site.url}/og-image.png`

const title = `${site.name} | Irish Pub and Bills Bar in Maspeth, Queens`

/** Plain spaces: the times carry no-break spaces for the page, which search results don't need. */
export const description = `An Irish pub at ${site.address.street} in Maspeth, Queens, and home of the Queens Bills Backers. Guinness on tap, the Bills on every TV, and pool and darts in the back room. Open ${hoursLine().replace(/^Every day/, 'every day')}.`.replace(/\u00a0/g, ' ')

/** Days with the same hours share one OpeningHoursSpecification. Closing times after midnight are written as the next morning's time, as schema.org expects. */
function openingHours() {
  const byHours = new Map<string, { opens: string; closes: string; days: string[] }>()
  for (const day of WEEK_ORDER) {
    const open = hours[day]
    if (!open) continue
    const opens = toIsoTime(open.opens)
    const closes = toIsoTime(open.closes)
    const entry = byHours.get(`${opens}-${closes}`) ?? { opens, closes, days: [] }
    entry.days.push(`https://schema.org/${DAY_NAMES[day]}`)
    byHours.set(`${opens}-${closes}`, entry)
  }
  return [...byHours.values()].map(({ opens, closes, days }) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens, closes }))
}

/** schema.org data, so search engines show the right hours, address and phone (Yelp still has the old 2 AM close). */
function structuredData(): string {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BarOrPub',
    '@id': `${site.url}/#bar`,
    name: site.name,
    alternateName: ["GlenPatrick's Pub Queens Bills Backers", "Glen Patrick's Pub"],
    slogan: site.motto,
    url: `${site.url}/`,
    image,
    description,
    telephone: site.phoneHref.replace('tel:', ''),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: 'US',
    },
    geo: { '@type': 'GeoCoordinates', ...site.geo },
    hasMap: site.links.google,
    openingHoursSpecification: openingHours(),
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Wheelchair-accessible entrance', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Wheelchair-accessible restroom', value: true },
    ],
    sameAs: [site.instagram.url],
  }
  // Escape "<" so nothing in the data can close the <script> tag early.
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export function head(): string {
  const url = `${site.url}/`
  return html`<title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${url}" />
    <meta name="theme-color" content="#15110f" />
    <meta name="format-detection" content="telephone=no" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${esc(site.name)}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(`${site.name}, ${fullAddress}`)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${structuredData()}</script>`
}
