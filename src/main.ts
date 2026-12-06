// Archivo with both axes, width and weight: the condensed headlines and the semi-condensed caps need the width axis.
import '@fontsource-variable/archivo/wdth.css'
// Libre Caslon Text (the sign) is declared in src/styles.css, so the logo can wait for it instead of flashing Times.
import './styles.css'
import { initBills } from './ui/bills.ts'
import { initCopyButtons } from './ui/copy.ts'
import { initHeader } from './ui/header.ts'
import { initOpenStatus } from './ui/open-status.ts'

initHeader()
initOpenStatus()
initBills()
initCopyButtons()

document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear())
})
