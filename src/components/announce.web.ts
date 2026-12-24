let region: HTMLElement | null = null;

/** Speaks a message to screen reader users, through a hidden live region. */
export function announce(message: string) {
  if (!region) {
    region = document.createElement('div');
    region.setAttribute('aria-live', 'polite');
    region.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap';
    document.body.appendChild(region);
  }
  const target = region;
  // Clearing first makes a repeated message count as a change.
  target.textContent = '';
  setTimeout(() => {
    target.textContent = message;
  }, 100);
}
