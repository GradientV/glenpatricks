/** 0 = Sunday … 6 = Saturday, matching `Date#getDay()`. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6

export interface OpeningHours {
  /** Minutes after midnight, e.g. `15 * 60` for 3 PM. */
  opens: number
  /**
   * Minutes after the same midnight. A bar that closes after midnight goes past 24 hours:
   * `26 * 60` is 2 AM the next morning, `28 * 60` is 4 AM.
   */
  closes: number
}

type Day = OpeningHours | null

/** One entry per weekday, Sunday first. `null` means closed all day. */
export type WeeklyHours = readonly [Day, Day, Day, Day, Day, Day, Day]

const DAY = 24 * 60

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const
const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const

/** Monday-first order for printed hours. */
export const WEEK_ORDER: readonly Weekday[] = [1, 2, 3, 4, 5, 6, 0]

/** No-break space, so a time never wraps between the number and AM/PM. */
const NBSP = '\u00a0'

/** 720 → "12 PM", 1680 → "4 AM", 930 → "3:30 PM". Minutes past 24 hours wrap. */
export function formatTime(minutes: number): string {
  const hour = Math.floor(minutes / 60) % 24
  const minute = minutes % 60
  const clock = hour % 12 || 12
  const time = minute ? `${clock}:${String(minute).padStart(2, '0')}` : String(clock)
  return `${time}${NBSP}${hour < 12 ? 'AM' : 'PM'}`
}

/** "12 PM – 4 AM", or "Closed". */
export function formatHours(day: Day): string {
  if (!day) return 'Closed'
  return `${formatTime(day.opens)} – ${formatTime(day.closes)}`
}

/** 24-hour "HH:MM" for schema.org, e.g. 1680 (4 AM the next morning) → "04:00". */
export function toIsoTime(minutes: number): string {
  const wrapped = minutes % DAY
  return `${String(Math.floor(wrapped / 60)).padStart(2, '0')}:${String(wrapped % 60).padStart(2, '0')}`
}

/**
 * Collapses consecutive days with the same hours. Long: "Monday to Thursday", "Saturday & Sunday".
 * Short: "Mon–Thu".
 */
export function summarizeWeek(week: WeeklyHours, style: 'short' | 'long' = 'long'): { days: string; hours: string }[] {
  const groups: { days: Weekday[]; hours: string }[] = []
  for (const day of WEEK_ORDER) {
    const hours = formatHours(week[day])
    const last = groups.at(-1)
    if (last?.hours === hours) last.days.push(day)
    else groups.push({ days: [day], hours })
  }
  return groups.map(({ days, hours }) => {
    const first = days[0]
    const last = days[days.length - 1]
    const names = style === 'short' ? SHORT_DAYS : DAY_NAMES
    if (first === last) return { days: names[first], hours }
    const joiner = style === 'short' ? '–' : days.length === 2 ? ' & ' : ' to '
    return { days: `${names[first]}${joiner}${names[last]}`, hours }
  })
}

export interface ZonedTime {
  day: Weekday
  /** Minutes after midnight. */
  minutes: number
  /** "2026-11-29", for comparing with event dates. */
  date: string
}

/** The weekday, time and date at the bar, whatever the visitor's own time zone. */
export function nowInNewYork(now = new Date()): ZonedTime {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now)
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? ''
  const day = SHORT_DAYS.indexOf(part('weekday') as (typeof SHORT_DAYS)[number])
  return {
    day: (day === -1 ? now.getDay() : day) as Weekday,
    minutes: (Number(part('hour')) % 24) * 60 + Number(part('minute')),
    date: `${part('year')}-${part('month')}-${part('day')}`,
  }
}

const previous = (day: Weekday) => ((day + 6) % 7) as Weekday

/**
 * The night the bar is on right now. At 1:30 AM on a Tuesday it's still Monday night (the bar is
 * open until 4 AM), so that's the night "Tonight" means: Monday's beer pong is still on.
 */
export function barNight(week: WeeklyHours, now: ZonedTime): Weekday {
  const yesterday = week[previous(now.day)]
  if (yesterday && yesterday.closes > DAY && now.minutes < yesterday.closes - DAY) return previous(now.day)
  return now.day
}

export interface OpenStatus {
  state: 'open' | 'closing' | 'closed'
  /** "Open now until 4 AM". */
  label: string
}

/** "Open now until 4 AM", "Closing soon, at 4 AM", "Closed now, opens at 12 PM". */
export function getOpenStatus(week: WeeklyHours, now: ZonedTime): OpenStatus {
  const night = barNight(week, now)
  const hours = week[night]
  // Minutes since the start of the bar's night: past midnight counts on from 24 hours.
  const minutes = night === now.day ? now.minutes : now.minutes + DAY

  if (hours && minutes >= hours.opens && minutes < hours.closes) {
    const until = formatTime(hours.closes)
    if (hours.closes - minutes <= 45) return { state: 'closing', label: `Closing soon, at ${until}` }
    return { state: 'open', label: `Open now until ${until}` }
  }

  const today = week[now.day]
  if (today && now.minutes < today.opens) return { state: 'closed', label: `Closed now, opens at ${formatTime(today.opens)}` }

  for (let offset = 1; offset <= 7; offset++) {
    const day = ((now.day + offset) % 7) as Weekday
    const next = week[day]
    if (!next) continue
    return { state: 'closed', label: `Closed now, opens ${offset === 1 ? 'tomorrow' : DAY_NAMES[day]} at ${formatTime(next.opens)}` }
  }
  return { state: 'closed', label: 'Closed' }
}
