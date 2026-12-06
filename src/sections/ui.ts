import { season } from '../data/bills.ts'
import { hours } from '../data/hours.ts'
import { weeklyNights } from '../data/nights.ts'
import { site } from '../data/site.ts'
import { nextGameLine, upcomingGames } from '../lib/games.ts'
import { DAY_NAMES, summarizeWeek } from '../lib/hours.ts'
import { esc, html } from '../lib/html.ts'

/** Page gutter and max width, shared by every section. */
export const container = 'mx-auto w-full max-w-[80rem] px-5 sm:px-8 lg:px-10'

/** Attributes for links that leave the site. */
export const external = 'target="_blank" rel="noopener"'

/** Attributes for the dark bands: gold focus rings, and photos that load on a dark tint. */
export const onNight = 'style="--focus-ring: var(--color-gold-300); --img-bg: var(--color-night-800)"'

/** Attributes for the red band. */
export const onRed = 'style="--focus-ring: var(--color-gold-300); --img-bg: var(--color-sign-800)"'

/** The sign as the logo. Decorative: the link around it carries the name for screen readers. */
export function logo(className = ''): string {
  return html`<span class="sign ${className}" aria-hidden="true">${esc(site.sign)}</span>`
}

/** The week in as few lines as it takes. While every day is the same: `[{ days: 'Every day', hours: '12 PM to 4 AM' }]`. */
export function weekLines(): { days: string; hours: string }[] {
  const groups = summarizeWeek(hours).map((group) => ({ days: group.days, hours: group.hours.replace(' – ', ' to ') }))
  const [only, ...rest] = groups
  return only && !rest.length ? [{ days: 'Every day', hours: only.hours }] : groups
}

/** "Every day, 12 PM to 4 AM". */
export const hoursLine = () => weekLines().map((line) => `${line.days}, ${line.hours}`).join('; ')

/** What the status line says until the script fills in the live one: "Open every day, 12 PM to 4 AM". */
export const statusFallback = () => `Open ${hoursLine().replace(/^Every day/, 'every day')}`

/** The open status on the black bands: white, and gold while it's open. */
export const statusOnDark = 'caps text-[0.95rem] text-white data-[state=open]:text-gold-300 data-[state=closing]:text-gold-300'

/** "Open now until 4 AM", kept current in New York time by src/ui/open-status.ts. */
export function openStatus(className = ''): string {
  return html`<p class="${className}" data-open-status><span class="live-swap inline-block" data-open-status-label>${esc(statusFallback())}</span></p>`
}

/**
 * The next Bills game in one line, as of the build: "Sunday, 8:20 PM: Bills at Packers on NBC".
 * src/ui/bills.ts keeps it current ("Today", "On now"), and hides it between seasons.
 */
export function nextGame(className = ''): string {
  const next = upcomingGames(season.games)[0]
  return html`<p class="${className}" data-next-game ${next ? '' : 'hidden'}>
    <span class="live-swap inline-block" data-next-game-label>${next ? esc(nextGameLine(next)) : ''}</span>
  </p>`
}

/** "Monday, Wednesday and Saturday". */
export function dayList(days: readonly number[]): string {
  const names = days.map((day) => DAY_NAMES[day])
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : (names[0] ?? '')
}

/**
 * The weekly nights in src/data/nights.ts, one row each, with "Tonight" added by
 * src/ui/open-status.ts on the nights they're on (after midnight, the night before still counts
 * until closing). Nothing at all while the list is empty.
 */
export function weeklyList(className = ''): string {
  if (!weeklyNights.length) return ''
  return html`<dl class="facts ${className}">
    ${weeklyNights.map(
      (night) => html`<dt>${esc(night.name)}</dt>
        <dd data-night-days="${night.days.join(' ')}">
          ${dayList(night.days)}
          <span class="tag ml-2 align-[0.12em]" data-tonight hidden>Tonight</span>
        </dd>`,
    )}
    <dt>Pool and darts</dt>
    <dd>${esc(hoursLine())}</dd>
  </dl>`
}
