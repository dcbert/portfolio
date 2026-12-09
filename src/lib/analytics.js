/**
 * Cookieless analytics (GoatCounter). The script is only in the page when a site code is set in
 * src/data/profile.js (or VITE_GOATCOUNTER_CODE), so without it this is a no-op.
 */
export function trackEvent(path, title) {
  const gc = window.goatcounter
  if (gc && typeof gc.count === 'function') {
    gc.count({ path, title, event: true })
  }
}
