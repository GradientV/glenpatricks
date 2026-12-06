/**
 * Copies text and shows it worked: the label turns to "Copied" and the copy icon to a check for two
 * seconds. The button holds two icons (copy, then check) and a `[data-copy-label]` span.
 */
export async function copyWithFeedback(button: HTMLElement, text: string): Promise<void> {
  // Blocked everywhere: the text is still on screen to select by hand.
  if (!(await writeClipboard(text))) return
  const label = button.querySelector('[data-copy-label]')
  const [copyIcon, checkIcon] = button.querySelectorAll('svg')
  const original = button.dataset.label ?? label?.textContent ?? ''
  button.dataset.label = original
  if (label) label.textContent = button.dataset.copied ?? original
  copyIcon?.classList.add('hidden')
  checkIcon?.classList.remove('hidden')
  window.clearTimeout(Number(button.dataset.timer))
  button.dataset.timer = String(
    window.setTimeout(() => {
      if (label) label.textContent = original
      copyIcon?.classList.remove('hidden')
      checkIcon?.classList.add('hidden')
    }, 2000),
  )
}

/**
 * Copies with the Clipboard API, or, where a browser blocks it (Instagram's in-app browser, where
 * many visitors will open the site from the bio, among others), with a hidden text field.
 */
async function writeClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const field = document.createElement('textarea')
    field.value = text
    field.setAttribute('readonly', '')
    field.style.cssText = 'position: fixed; top: 0; left: 0; opacity: 0'
    document.body.append(field)
    field.select()
    const copied = document.execCommand('copy')
    field.remove()
    return copied
  }
}

/** Buttons with `data-copy="…"`, like "Copy address". */
export function initCopyButtons(): void {
  document.querySelectorAll<HTMLElement>('[data-copy]').forEach((button) => {
    button.addEventListener('click', () => copyWithFeedback(button, button.dataset.copy ?? ''))
  })
}
