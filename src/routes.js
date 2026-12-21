const BASE = import.meta.env.BASE_URL || '/'

/** Every page has a real address (/portfolio/projects/<slug>/) so it can have its own link preview. */
export function routeHref(route) {
  return `${BASE}${route}/`
}

/** Current page as "projects/<slug>", or null on the home page. Also reads the older "#/projects/<slug>" links. */
export function getDetailRoute() {
  const { hash, pathname } = window.location
  const raw = hash.startsWith('#/') ? hash.slice(2) : pathname.startsWith(BASE) ? pathname.slice(BASE.length) : ''
  return raw.replace(/index\.html$/, '').replace(/\/+$/, '') || null
}

export function isPlainClick(e) {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey
}

/**
 * Go to another page of the site and remember where the visitor came from, so that page's
 * "Back to portfolio" link can return them to the same place (a section of the home page, or the projects list).
 */
export function pushRoute(href, fromElement) {
  let from = window.location.pathname
  if (!getDetailRoute()) {
    const anchor = fromElement?.closest?.('section[id], li[id]')
    from = anchor ? `${BASE}#${anchor.id}` : BASE
    // Also note it on the home page's own history entry, for the browser's Back button.
    window.history.replaceState({ ...window.history.state, anchor: anchor?.id || null }, '')
  }
  window.history.pushState({ from: { href: from, state: window.history.state } }, '', href)
}

/** Where "Back to portfolio" should lead: the remembered origin, or the fallback for visitors who landed here directly. */
export function pushBack(fallbackHref) {
  const from = window.history.state?.from
  window.history.pushState(from?.state ?? null, '', from?.href || fallbackHref)
}
