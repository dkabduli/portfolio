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
