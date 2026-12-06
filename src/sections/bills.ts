import { season } from '../data/bills.ts'
import { photos } from '../data/photos.ts'
import { gameDate, kickoffTime, matchup, upcomingGames } from '../lib/games.ts'
import { esc, html } from '../lib/html.ts'
import { img } from '../lib/photo.ts'
import { container, onRed } from './ui.ts'

/** The rest of the season as of the build, a row per game. src/ui/bills.ts marks the next one and drops games as they finish. */
function schedule(): string {
  const games = upcomingGames(season.games)
  return html`<table class="games tabular-nums" data-games>
    <caption class="sr-only">Bills games left in the ${season.year} season</caption>
    <thead>
      <tr>
        <th scope="col">Date</th>
        <th scope="col">Game</th>
        <th scope="col" class="hidden sm:table-cell">Kickoff</th>
        <th scope="col">TV</th>
      </tr>
    </thead>
    <tbody>
      ${games.map(
        (game) => html`<tr data-week="${game.week}">
          <td class="whitespace-nowrap text-white/85">${esc(gameDate(game))}</td>
          <td>
            <span class="text-white">${esc(matchup(game))}</span>
            <span class="block text-[0.92rem] text-white/70 sm:hidden">${esc(kickoffTime(game))}</span>
            ${game.note ? html`<span class="block text-[0.92rem] text-white/70">${esc(game.note)}</span>` : ''}
            <span class="tag mt-1.5 sm:mt-0 sm:ml-2" data-game-tag hidden></span>
          </td>
          <td class="hidden whitespace-nowrap text-white/85 sm:table-cell">${esc(kickoffTime(game))}</td>
          <td class="whitespace-nowrap text-white/85">${esc(game.tv ?? 'To come')}</td>
        </tr>`,
      )}
    </tbody>
  </table>
  <p class="mt-4 text-[0.95rem] text-white/75" data-games-empty ${games.length ? 'hidden' : ''}>That’s the regular season. Playoff games go up here once they’re set.</p>`
}

/**
 * The red of the sign, for the Bills: what game day is like, the rest of the season with the next
 * game marked, and three photos of a game day at the bar (two from the owner, one from a customer).
 */
export function bills(): string {
  return html`<section id="bills" class="bg-sign-700 text-white" ${onRed} aria-labelledby="bills-title">
    <div class="${container} py-20 lg:py-28">
      <div class="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div class="lg:col-span-5 lg:pr-6">
          <h2 id="bills-title" class="h2">On Bills game days, the bar fills up with fans in&nbsp;blue.</h2>
          <p class="lede mt-6 text-white/90">GlenPatrick’s is home to the Queens Bills Backers, with Bills jerseys on the walls, Labatt Blue on ice and the game on every TV.</p>
        </div>
        <div class="lg:col-span-7">
          <h3 class="caps text-[0.9rem] text-gold-300">The rest of the ${season.year} season</h3>
          <div class="mt-4">${schedule()}</div>
        </div>
      </div>

      <div class="mt-14 grid grid-cols-2 gap-2 sm:gap-2.5 lg:mt-20 lg:grid-cols-[3fr_5fr_4fr] lg:h-[27rem]">
        ${img(photos.fullHouse, { sizes: '(min-width: 1024px) 42vw, 92vw', class: 'col-span-2 aspect-[4/3] size-full object-cover lg:order-2 lg:col-span-1 lg:aspect-auto' })}
        ${img(photos.gameDay, { sizes: '(min-width: 1024px) 25vw, 46vw', class: 'aspect-[3/4] size-full object-cover lg:order-1 lg:aspect-auto' })}
        ${img(photos.labatt, { sizes: '(min-width: 1024px) 34vw, 46vw', class: 'aspect-[3/4] size-full object-cover lg:order-3 lg:aspect-auto' })}
      </div>
    </div>
  </section>`
}
