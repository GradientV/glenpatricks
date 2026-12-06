/**
 * Sets an element's text and, when it changed, replays its `.live-swap` animation, so a change
 * like "Today" turning into "On now" is noticed. Does nothing when the text is the same. The first
 * fill on page load passes `animate: false`, so nothing moves while the page is opening.
 */
export function swapText(el: HTMLElement, text: string, animate = true): void {
  if (el.textContent === text) return
  el.textContent = text
  el.removeAttribute('data-swapped')
  if (!animate) return
  // Reading layout restarts the animation when the attribute goes back on.
  void el.offsetWidth
  el.setAttribute('data-swapped', '')
}
