import type { WeeklyHours } from '../lib/hours.ts'

const h = (hour: number) => hour * 60

/** Noon to 4 AM, 4 AM being 28 hours after the same midnight. */
const day = { opens: h(12), closes: h(28) }

/**
 * From their Google listing, Dec 6, 2026: every day, 12 PM to 4 AM. Sunday first. Yelp still shows
 * an older 2 AM close from Sunday to Thursday.
 * TODO: confirm with Phil, and ask about holiday hours (Christmas Eve, New Year's Eve, St. Patrick's Day).
 */
export const hours: WeeklyHours = [day, day, day, day, day, day, day]
