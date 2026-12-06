/**
 * Makes the photo sizes the page uses: for every entry in src/data/photos.ts, reads the original
 * from images-raw/ (kept on this computer, not committed), turns it upright, and writes one WebP per
 * width to public/images as `${name}-${width}.webp`. Run with `npm run images` after adding or
 * swapping a photo. Existing files are overwritten.
 */
import { mkdir, stat } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import { photos } from '../src/data/photos.ts'
import type { Photo } from '../src/lib/photo.ts'

const RAW = 'images-raw'
const OUT = join('public', 'images')

async function makeSizes(photo: Photo): Promise<string[]> {
  const original = join(RAW, photo.original)
  const meta = await sharp(original).rotate().metadata()
  const width = meta.autoOrient?.width ?? meta.width
  const height = meta.autoOrient?.height ?? meta.height
  if (width !== photo.width || height !== photo.height) {
    throw new Error(`${photo.original} is ${width}×${height}, but photos.ts says ${photo.width}×${photo.height}`)
  }

  const written: string[] = []
  for (const size of photo.widths) {
    if (size > photo.width) throw new Error(`${photo.name}: ${size}px is wider than the original (${photo.width}px)`)
    const file = join(OUT, `${photo.name}-${size}.webp`)
    await sharp(original).rotate().resize({ width: size }).webp({ quality: 74, effort: 6, smartSubsample: true }).toFile(file)
    written.push(`${size}w ${Math.round((await stat(file)).size / 1024)} KB`)
  }
  return written
}

await mkdir(OUT, { recursive: true })
for (const photo of Object.values(photos) as Photo[]) {
  console.log(`${photo.name.padEnd(14)} ${(await makeSizes(photo)).join(', ')}`)
}
