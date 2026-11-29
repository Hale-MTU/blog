import type { MetadataRoute } from 'next'
import { apps } from '../lib/apps'
import { getPosts, getTagCounts } from '../lib/posts'
import { pageUrl } from '../lib/site'

// Written once at build time to out/sitemap.xml; the site is a static export.
// hale.ngo/robots.txt, which the landing page writes, points crawlers at it.
export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts()
  const tagCounts = await getTagCounts()

  return [
    { url: pageUrl('/') },
    ...apps.map((app) => ({ url: pageUrl(`/${app}`) })),
    ...posts.map((post) => {
      const date = post.frontMatter?.date
      return { url: pageUrl(post.route), ...(date && { lastModified: new Date(date) }) }
    }),
    ...tagCounts.map(([tag]) => ({ url: pageUrl(`/tags/${tag}`) }))
  ]
}
