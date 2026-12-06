import { esc } from './html.ts'

/** Who took a photo and where it was posted, so the owner can approve each one before launch. */
export interface PhotoSource {
  /** "GlenPatrick's Pub on Instagram", "GlenPatrick's Pub on Google", or the customer's name on Google. */
  by: string
  /** When it was posted, e.g. "July 21, 2025". */
  date: string
  /** The post, or the listing it's on. */
  url: string
  /** A customer's photo: ask for it (or swap it for the bar's own) before launch. */
  customer?: boolean
}

export interface Photo {
  /** Base name of the files in public/images: `${name}-${width}.webp`. */
  name: string
  /** The original, in images-raw/ (not committed), that scripts/images.ts resizes. */
  original: string
  /** The original's size in pixels. */
  width: number
  height: number
  /** Widths to make, smallest first. None is wider than the original. */
  widths: readonly number[]
  alt: string
  /** Where the crop centers when CSS shows the photo at another shape (object-position), 0–1 from the left and from the top. */
  focus?: readonly [x: number, y: number]
  source: PhotoSource
}

export const photoUrl = (photo: Photo, width: number) => `/images/${photo.name}-${width}.webp`

export interface ImgOptions {
  /** The `sizes` attribute, e.g. `(min-width: 1024px) 40vw, 100vw`. */
  sizes: string
  class?: string
  /** Load right away at high priority. Only for the first screen. */
  priority?: boolean
}

/**
 * A responsive `<img>` with every size in the srcset and the original's width and height, so the
 * space is reserved before it loads. CSS sets the shape it's shown at (aspect-* with object-cover),
 * centered on the photo's focus.
 */
export function img(photo: Photo, options: ImgOptions): string {
  const { sizes, class: className = '', priority = false } = options
  const srcset = photo.widths.map((w) => `${photoUrl(photo, w)} ${w}w`).join(', ')
  const fallback = photo.widths[Math.min(1, photo.widths.length - 1)]
  const height = Math.round((photo.height / photo.width) * fallback)
  const [x, y] = photo.focus ?? [0.5, 0.5]
  const position = `object-position: ${Math.round(x * 100)}% ${Math.round(y * 100)}%`
  const loading = priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'
  return `<img src="${photoUrl(photo, fallback)}" srcset="${esc(srcset)}" sizes="${sizes}" width="${fallback}" height="${height}" alt="${esc(photo.alt)}" class="${className}" style="${position}" ${loading}>`
}
