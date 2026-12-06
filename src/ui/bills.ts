import { season } from '../data/bills.ts'
import { gameOver, gameState, nextGameLine, upcomingGames, type GameState } from '../lib/games.ts'
import { swapText } from './swap.ts'

const TAGS: Record<GameState, string> = {
  live: 'On now',
  today: 'Today',
  tomorrow: 'Tomorrow',
  later: 'Next game',
}

/**
 * Keeps the Bills schedule current between builds: drops each game about four hours after kickoff,
 * marks the next one ("On now", "Today", "Tomorrow" or "Next game"), and keeps the line on the
 * first screen in step. When the season runs out, the table gives way to a note, and the line on
 * the first screen hides. Checks again every minute.
 */
export function initBills(): void {
  const table = document.querySelector<HTMLTableElement>('[data-games]')
  const empty = document.querySelector<HTMLElement>('[data-games-empty]')
  const lines = document.querySelectorAll<HTMLElement>('[data-next-game]')
  if (!table && !lines.length) return

  const byWeek = new Map(season.games.map((game) => [String(game.week), game]))

  const update = (animate: boolean) => {
    const now = Date.now()

    if (table) {
      let first = true
      table.querySelectorAll<HTMLTableRowElement>('tr[data-week]').forEach((row) => {
        const game = byWeek.get(row.dataset.week ?? '')
        if (!game || gameOver(game) <= now) {
          row.remove()
          return
        }
        row.toggleAttribute('data-next', first)
        const tag = row.querySelector<HTMLElement>('[data-game-tag]')
        if (tag) {
          tag.hidden = !first
          if (first) swapText(tag, TAGS[gameState(game, now)], animate)
        }
        first = false
      })
      const left = table.querySelectorAll('tr[data-week]').length
      table.hidden = left === 0
      if (empty) empty.hidden = left > 0
    }

    const next = upcomingGames(season.games, now)[0]
    lines.forEach((line) => {
      line.hidden = !next
      const label = line.querySelector<HTMLElement>('[data-next-game-label]')
      if (label && next) swapText(label, nextGameLine(next, now), animate)
    })
  }

  update(false)
  window.setInterval(() => update(true), 60_000)
}
