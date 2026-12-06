import { hours } from '../data/hours.ts'
import { barNight, getOpenStatus, nowInNewYork } from '../lib/hours.ts'
import { swapText } from './swap.ts'

/**
 * Keeps every "Open now until 4 AM" line current in New York time, and shows "Tonight" next to the
 * weekly nights that are on tonight. After midnight the bar's night is still the day before, until
 * closing at 4 AM: at 1 AM on a Tuesday, Monday's beer pong is still tonight's.
 */
export function initOpenStatus(): void {
  const lines = document.querySelectorAll<HTMLElement>('[data-open-status]')
  const nights = document.querySelectorAll<HTMLElement>('[data-night-days]')
  if (!lines.length && !nights.length) return

  const update = (animate: boolean) => {
    const now = nowInNewYork()
    const status = getOpenStatus(hours, now)
    lines.forEach((line) => {
      line.dataset.state = status.state
      const label = line.querySelector<HTMLElement>('[data-open-status-label]')
      if (label) swapText(label, status.label, animate)
    })

    const night = barNight(hours, now)
    nights.forEach((row) => {
      const days = (row.dataset.nightDays ?? '').split(' ').map(Number)
      const tag = row.querySelector<HTMLElement>('[data-tonight]')
      if (tag) tag.hidden = !days.includes(night)
    })
  }

  update(false)
  window.setInterval(() => update(true), 60_000)
}
