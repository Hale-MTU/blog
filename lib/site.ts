// The blog is a section of hale.ngo. The base path is the one next.config.mjs sets.
export const basePath = '/blog'

export const site = {
  title: 'Hale blog',
  description: 'News and write-ups from Hale: OpenVitals, OpenWatch and OpenBridge.',
  url: `https://hale.ngo${basePath}`,
  repository: 'https://github.com/Hale-MTU/blog'
}

/**
 * The address of a file in public/ or of the feed. A next/link and an image in a
 * post get the base path from Next.js; a plain <img> or <a> does not.
 */
export function asset(path: string): string {
  return `${basePath}${path}`
}

/** The feed link every page carries. */
export const feedAlternate = { 'application/rss+xml': `${site.url}/feed.xml` }

/**
 * A page's canonical address, with the feed beside it: a page that sets its own
 * `alternates` replaces the layout's, so the feed link has to come along.
 */
export function pageAlternates(route: string) {
  return { canonical: pageUrl(route), types: feedAlternate }
}

/** The full address of a page, from its route: '/' for the home, '/posts/a-post'. */
export function pageUrl(route: string): string {
  return route === '/' ? `${site.url}/` : `${site.url}${route.replace(/\/$/, '')}/`
}

// Front matter dates carry no time zone and parse as UTC midnight, so they are
// printed in UTC too; a local zone west of UTC would show the day before.
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  })
}
