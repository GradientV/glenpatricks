const place = "GlenPatrick's Pub, 53-73 65th Pl, Maspeth, NY 11378"

/**
 * Business details shared by the sections, the <head> tags and the structured data. Checked on
 * Dec 6, 2026 against their Google listing and their Instagram (@glenpatricks_pub). Research and
 * sources: Context/research-notes.md.
 */
export const site = {
  /** Google's spelling. The sign reads GLENPATRICK'S; their flyer says "Glenn Patrick's"; regulars say "Glen's". */
  name: "GlenPatrick's Pub",
  /** The sign, for the logo. */
  sign: 'GLENPATRICK’S',
  /** Their own line, first in the Instagram bio and on the Jan 2026 flyer. */
  motto: 'Best Guinness in Maspeth',
  // TODO: register before launch. glenpatricks.com (their old domain, live 2019 to 2023, still on
  // Yelp) and glenpatrickspub.com were both unregistered on Dec 6, 2026.
  url: 'https://glenpatricks.com',
  /** On Google and Yelp. */
  phone: '(718) 429-8334',
  phoneHref: 'tel:+17184298334',
  address: {
    street: '53-73 65th Place',
    streetShort: '53-73 65th Pl',
    locality: 'Maspeth',
    region: 'NY',
    postalCode: '11378',
  },
  geo: { latitude: 40.7292132, longitude: -73.8999395 },
  /** No link in the bio yet: the site gives them one. */
  instagram: {
    handle: 'glenpatricks_pub',
    url: 'https://www.instagram.com/glenpatricks_pub/',
    /** Opens a direct message to the bar in the Instagram app. */
    message: 'https://ig.me/m/glenpatricks_pub',
  },
  links: {
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}`,
    mapEmbed: `https://maps.google.com/maps?q=${encodeURIComponent(place)}&z=16&output=embed`,
    /** Their Google listing, "GlenPatrick's Pub Queens Bills Backers": 4.4 stars from 97 reviews on Dec 6, 2026. No website listed. */
    google: 'https://maps.google.com/?cid=6385330385762004130',
  },
  rating: { stars: '4.4', count: 97 },
  /** From the Google listing. */
  access: 'Wheelchair-accessible entrance and restroom',
} as const

/** "53-73 65th Place, Maspeth, NY 11378". */
export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}`
