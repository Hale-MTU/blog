import nextra from 'nextra'

const withNextra = nextra({
  defaultShowCopyCode: true,
  readingTime: true,
  search: {
    codeblocks: false
  }
})

export default withNextra({
  output: 'export',
  // The site is served at hale.ngo/blog: GitHub Pages serves this repository, named
  // blog, as a project site under the organization's domain. Next.js puts the base
  // path in front of every route, link and asset; lib/site.ts holds the same path
  // for the few addresses written by hand.
  basePath: '/blog',
  // Every page is written as <path>/index.html, which GitHub Pages serves at <path>/
  // without a <path>.html file sitting next to a <path>/ folder of navigation data.
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    unoptimized: true
  }
})
