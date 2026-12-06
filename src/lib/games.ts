import type { Game } from '../data/bills.ts'

const HOUR = 60 * 60 * 1000

/** A game stays listed (and "on now") until about four hours after kickoff. */
const GAME_LENGTH = 4 * HOUR

const NY = 'America/New_York'

/** When to stop listing a game. */
export function gameOver(game: Game): number {
  if (game.kickoff) return Date.parse(game.kickoff) + GAME_LENGTH
  return Date.parse(game.tbd?.listUntil ?? '1970-01-01')
}

/** Games that aren't over yet, in order. */
export function upcomingGames(games: readonly Game[], now = Date.now()): Game[] {
  return games.filter((game) => gameOver(game) > now)
}

/** "at Green Bay Packers", "vs. Chicago Bears". */
export const matchup = (game: Game) => `${game.home ? 'vs.' : 'at'} ${game.opponent}`

/** "Packers", "Bears": the last word of the name, for short lines. */
export const nickname = (game: Game) => game.opponent.split(' ').at(-1) ?? game.opponent

/** "Sun, Dec 13", or the label of a game without a date yet. */
export function gameDate(game: Game): string {
  if (!game.kickoff) return game.tbd?.label ?? 'Date to come'
  return new Intl.DateTimeFormat('en-US', { timeZone: NY, weekday: 'short', month: 'short', day: 'numeric' }).format(new Date(game.kickoff))
}

/** "Sunday", for the line on the first screen. */
export function gameWeekday(game: Game): string {
  if (!game.kickoff) return game.tbd?.label ?? ''
  return new Intl.DateTimeFormat('en-US', { timeZone: NY, weekday: 'long' }).format(new Date(game.kickoff))
}

/** "8:20 PM" in New York time, or "Time to come". */
export function kickoffTime(game: Game): string {
  if (!game.kickoff) return 'Time to come'
  // Intl puts a narrow no-break space (U+202F) before AM/PM in some engines; use a plain no-break space everywhere.
  return new Intl.DateTimeFormat('en-US', { timeZone: NY, hour: 'numeric', minute: '2-digit' })
    .format(new Date(game.kickoff))
    .replace(':00', '')
    .replace(/[\s\u202f]+/g, '\u00a0')
}

/** "2026-12-13" in New York, to compare calendar days. */
const nyDate = (time: number) => new Intl.DateTimeFormat('en-CA', { timeZone: NY, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(time))

export type GameState = 'live' | 'today' | 'tomorrow' | 'later'

/** Whether a game is on now, later today, tomorrow, or further off, in New York time. */
export function gameState(game: Game, now = Date.now()): GameState {
  if (!game.kickoff) return 'later'
  const kickoff = Date.parse(game.kickoff)
  if (now >= kickoff && now < kickoff + GAME_LENGTH) return 'live'
  if (nyDate(kickoff) === nyDate(now)) return 'today'
  if (nyDate(kickoff) === nyDate(now + 24 * HOUR)) return 'tomorrow'
  return 'later'
}

/**
 * The line on the first screen and over the schedule: "On now: Bills at Patriots on CBS",
 * "Today, 4:25 PM: Bills at Patriots on CBS", "Sunday, 8:20 PM: Bills at Packers on NBC".
 */
export function nextGameLine(game: Game, now = Date.now()): string {
  const teams = `Bills ${game.home ? 'vs.' : 'at'} ${nickname(game)}`
  const tv = game.tv ? ` on ${game.tv}` : ''
  const state = gameState(game, now)
  if (state === 'live') return `On now: ${teams}${tv}`
  if (!game.kickoff) return `${game.tbd?.label ?? 'Date to come'}: ${teams}`
  const when =
    state === 'today'
      ? 'Today'
      : state === 'tomorrow'
        ? 'Tomorrow'
        : Date.parse(game.kickoff) - now < 6 * 24 * HOUR
          ? gameWeekday(game)
          : gameDate(game)
  return `${when}, ${kickoffTime(game)}: ${teams}${tv}`
}
