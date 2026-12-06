export interface Game {
  week: number
  /** Kickoff in New York time, as an ISO string with its UTC offset. `null` until the NFL sets it. */
  kickoff: string | null
  /** For a game without a kickoff yet: what to show for the date, and when to stop listing it. */
  tbd?: { label: string; listUntil: string }
  home: boolean
  opponent: string
  /** Who shows it. */
  tv: string | null
  /** "Christmas Day", "Thanksgiving". */
  note?: string
}

/**
 * The Bills' 2026 regular season, from buffalobills.com ("Buffalo Bills Schedule 2026"), checked
 * Dec 6, 2026. The page lists every game that isn't over yet; src/ui/bills.ts marks the next one
 * and drops each game about four hours after kickoff. Add playoff games here as they're set, and
 * next season's schedule when it comes out in May.
 * TODO: confirm with Phil that the bar shows every game, the Christmas Day game on Netflix included.
 */
export const season = {
  year: 2026,
  games: [
    { week: 1, kickoff: '2026-09-13T13:00:00-04:00', home: false, opponent: 'Houston Texans', tv: 'CBS' },
    { week: 2, kickoff: '2026-09-17T20:15:00-04:00', home: true, opponent: 'Detroit Lions', tv: 'Prime Video' },
    { week: 3, kickoff: '2026-09-27T13:00:00-04:00', home: true, opponent: 'Los Angeles Chargers', tv: 'FOX' },
    { week: 4, kickoff: '2026-10-04T13:00:00-04:00', home: true, opponent: 'New England Patriots', tv: 'CBS' },
    { week: 5, kickoff: '2026-10-12T20:15:00-04:00', home: false, opponent: 'Los Angeles Rams', tv: 'ESPN' },
    { week: 6, kickoff: '2026-10-18T16:25:00-04:00', home: false, opponent: 'Las Vegas Raiders', tv: 'CBS' },
    { week: 8, kickoff: '2026-11-01T13:00:00-05:00', home: true, opponent: 'Baltimore Ravens', tv: 'CBS' },
    { week: 9, kickoff: '2026-11-09T20:15:00-05:00', home: false, opponent: 'Minnesota Vikings', tv: 'ESPN' },
    { week: 10, kickoff: '2026-11-15T13:00:00-05:00', home: false, opponent: 'New York Jets', tv: 'CBS' },
    { week: 11, kickoff: '2026-11-22T13:00:00-05:00', home: true, opponent: 'Miami Dolphins', tv: 'FOX' },
    { week: 12, kickoff: '2026-11-26T20:20:00-05:00', home: true, opponent: 'Kansas City Chiefs', tv: 'NBC', note: 'Thanksgiving' },
    { week: 13, kickoff: '2026-12-06T16:25:00-05:00', home: false, opponent: 'New England Patriots', tv: 'CBS' },
    { week: 14, kickoff: '2026-12-13T20:20:00-05:00', home: false, opponent: 'Green Bay Packers', tv: 'NBC' },
    { week: 15, kickoff: '2026-12-19T20:20:00-05:00', home: true, opponent: 'Chicago Bears', tv: 'CBS' },
    { week: 16, kickoff: '2026-12-25T16:30:00-05:00', home: false, opponent: 'Denver Broncos', tv: 'Netflix', note: 'Christmas Day' },
    { week: 17, kickoff: '2027-01-03T13:00:00-05:00', home: false, opponent: 'Miami Dolphins', tv: 'CBS' },
    {
      week: 18,
      kickoff: null,
      tbd: { label: 'Jan 9 or 10', listUntil: '2027-01-11T06:00:00-05:00' },
      home: true,
      opponent: 'New York Jets',
      tv: null,
    },
  ] satisfies Game[],
} as const
