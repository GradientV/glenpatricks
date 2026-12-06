import type { Photo } from '../lib/photo.ts'

const instagram = "GlenPatrick's Pub on Instagram"
const google = "GlenPatrick's Pub on Google"
/** Their Google listing (CID 0x589d4027a8da2ca2), where the owner's account and customers posted photos. */
const listing = 'https://maps.google.com/?cid=6385330385762004130'

/**
 * Every photo is GlenPatrick's own: posted by the bar on Instagram or by the owner's account on
 * their Google listing, except two marked `customer`, which customers posted on that listing.
 * No stock photos. The originals are in images-raw/ (kept on this computer, not committed);
 * `npm run images` turns them into the WebP sizes in public/images. Research and the full list:
 * Context/research-notes.md.
 */
export const photos = {
  /** First screen: the back room. */
  backRoom: {
    name: 'back-room',
    original: 'instagram/2025-07-21_pool_DMY42NUNbQX.jpg',
    width: 1440,
    height: 1444,
    widths: [480, 720, 960, 1200, 1440],
    alt: 'The back room: two people at the pool table under the lamp, with a neon Budweiser guitar, the dartboard and a framed Andre Reed Bills jersey on the walls',
    focus: [0.55, 0.5],
    source: { by: instagram, date: 'July 21, 2025', url: 'https://www.instagram.com/glenpatricks_pub/p/DMY42NUNbQX/' },
  },
  /** The Bills: the tall photo, a still from the owner's game-day video. */
  gameDay: {
    name: 'game-day',
    original: 'google/owner_2023-01_video2_cover.jpg',
    width: 1080,
    height: 1920,
    widths: [480, 720, 1080],
    alt: 'Game day: the bartender, in a Bills jersey, reaches across a full bar to high-five a fan',
    focus: [0.5, 0.35],
    source: { by: google, date: 'January 2023 (from a video)', url: listing },
  },
  /** The Bills: the room on a game day. */
  fullHouse: {
    name: 'full-house',
    original: 'google/customer_DanielPino_2023-01_photo5.jpg',
    width: 2400,
    height: 1800,
    widths: [640, 960, 1280, 1600],
    alt: 'A full bar on game day, with fans in Bills jerseys watching the TVs along the ceiling',
    focus: [0.5, 0.55],
    source: { by: 'Daniel Pino on Google', date: 'January 2023', url: listing, customer: true },
  },
  /** The Bills: Labatt Blue Light lined up over the bar. */
  labatt: {
    name: 'labatt',
    original: 'google/owner_2022-09_photo7.jpg',
    width: 2400,
    height: 1800,
    widths: [640, 960, 1280, 1600],
    alt: 'Cans of Labatt Blue Light lined up on the ledge over the bar, with ice buckets below and a fan in a Bills jersey watching the game',
    focus: [0.45, 0.5],
    source: { by: google, date: 'September 2022', url: listing },
  },
  /** The bar: the tall photo. */
  atTheBar: {
    name: 'at-the-bar',
    original: 'instagram/2026-03-05_game-on-tv_DVgzpbgkeJS.jpg',
    width: 1440,
    height: 1920,
    widths: [480, 720, 960, 1440],
    alt: 'Two friends on stools at the wooden bar, with a ballgame on the TV above and NFL helmets along the ceiling',
    focus: [0.5, 0.45],
    source: { by: instagram, date: 'March 5, 2026', url: 'https://www.instagram.com/glenpatricks_pub/p/DVgzpbgkeJS/' },
  },
  /** The bar: the taps. */
  taps: {
    name: 'taps',
    original: 'google/owner_2018-06_photo4.jpg',
    width: 2400,
    height: 1351,
    widths: [640, 960, 1280, 1600],
    alt: 'The Guinness and Smithwick’s taps, lit up on the bar',
    focus: [0.45, 0.5],
    source: { by: google, date: 'June 2018', url: listing },
  },
  /** The bar: a tall pour. */
  tallPour: {
    name: 'tall-pour',
    original: 'instagram/2026-01-02_cold-pour_DTBEBl_ETfK.jpg',
    width: 1440,
    height: 1920,
    widths: [480, 720, 960],
    alt: 'A tall Hofbräu glass of lager on the wooden bar',
    focus: [0.5, 0.5],
    source: { by: instagram, date: 'January 2, 2026', url: 'https://www.instagram.com/glenpatricks_pub/p/DTBEBl_ETfK/' },
  },
  /** Parties: the back room set for a birthday. */
  party: {
    name: 'party',
    original: 'google/customer_BarboraMajkusova_2019-06_photo9.jpg',
    width: 2400,
    height: 1800,
    widths: [640, 960, 1280, 1600],
    alt: 'The back room set for a birthday: a buffet along the wall, the pool table covered in a white cloth and a Happy Birthday banner',
    focus: [0.5, 0.5],
    source: { by: 'Barbora Majkusová on Google', date: 'June 2019', url: listing, customer: true },
  },
  /** Visit: the front by day. */
  storefront: {
    name: 'storefront',
    original: 'google/owner_2022-09_photo1.jpg',
    width: 2400,
    height: 1800,
    widths: [640, 960, 1280, 1600],
    alt: 'The front of GlenPatrick’s by day: the red sign over the door, the Bills logo beside it and the glass booth on the sidewalk',
    focus: [0.5, 0.45],
    source: { by: google, date: 'September 2022', url: listing },
  },
  /** Visit: the sign at night. */
  signAtNight: {
    name: 'sign-at-night',
    original: 'instagram/2025-09-02_storefront-night_DOG_539EZIQ.jpg',
    width: 640,
    height: 1136,
    widths: [480, 640],
    alt: 'The red GlenPatrick’s sign lit up over the door at night',
    focus: [0.5, 0.4],
    source: { by: instagram, date: 'September 2, 2025 (from a video)', url: 'https://www.instagram.com/glenpatricks_pub/reel/DOG_539EZIQ/' },
  },
} satisfies Record<string, Photo>
