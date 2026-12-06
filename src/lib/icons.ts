/**
 * One family of 24×24 line icons, all at the same stroke, used only where the icon adds something
 * the words don't: calling, directions, hours, Instagram, the menu and copying.
 */
const ICONS = {
  phone:
    '<path d="M6.5 3.5h3l1.6 4.4-2.1 1.3a11.5 11.5 0 0 0 5.8 5.8l1.3-2.1 4.4 1.6v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z"/>',
  pin: '<path d="M12 21.5s-6.8-6-6.8-11.6a6.8 6.8 0 0 1 13.6 0C18.8 15.5 12 21.5 12 21.5Z"/><circle cx="12" cy="9.8" r="2.4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  menu: '<path d="M3.5 7h17M3.5 12h17M3.5 17h17"/>',
  close: '<path d="m5.5 5.5 13 13M18.5 5.5l-13 13"/>',
  instagram:
    '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="3.9"/><circle cx="17.1" cy="6.9" r=".9" fill="currentColor" stroke="none"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="1"/><path d="M15.5 8.5v-4h-11v11h4"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
} as const

export type IconName = keyof typeof ICONS

/** A line icon in the current text color. Decorative: the link or button around it carries the label. */
export function icon(name: IconName, className = 'size-5'): string {
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`
}
