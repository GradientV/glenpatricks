import { bills } from './bills.ts'
import { footer } from './footer.ts'
import { head } from './head.ts'
import { header } from './header.ts'
import { hero } from './hero.ts'
import { parties } from './parties.ts'
import { reviewsSection } from './reviews.ts'
import { theBar } from './the-bar.ts'
import { visit } from './visit.ts'

const SECTIONS: Record<string, () => string> = {
  head,
  header,
  hero,
  bills,
  'the-bar': theBar,
  reviews: reviewsSection,
  parties,
  visit,
  footer,
}

const MARKER = /<!--\s*@section\s+([\w-]+)\s*-->/g

/** Replaces every `<!-- @section name -->` in the page with that section's markup. */
export function renderSections(html: string): string {
  return html.replace(MARKER, (_marker, name: string) => {
    const render = SECTIONS[name]
    if (!render) throw new Error(`The page references an unknown section: "${name}"`)
    return render()
  })
}
