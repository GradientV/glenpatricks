import type { Weekday } from '../lib/hours.ts'

export interface WeeklyNight {
  name: string
  /** 0 = Sunday … 6 = Saturday. */
  days: readonly Weekday[]
}

/**
 * Weekly nights, listed in "The bar" with a "Tonight" tag on the night they're on. Empty until Phil
 * confirms them: we only show a weekly schedule the owner has confirmed. Their Instagram bio and
 * their Jan 10, 2026 flyer say "Game nights Monday" and "Beer pong Mondays, Wednesdays & Saturdays";
 * once he confirms, put in what he says, for example:
 *
 *   { name: 'Beer pong', days: [1, 3, 6] },
 *   { name: 'Game night', days: [1] },
 */
export const weeklyNights: readonly WeeklyNight[] = []
