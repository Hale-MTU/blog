# OpenVitals Blog

Nextra blog for OpenVitals: news, release write-ups and longer articles.

Repository:

```text
https://github.com/Hale-MTU/blog
```

Website URL:

```text
https://hale.ngo/blog/
```

## Writing a Post

Each post is a Markdown file in `content/posts/`. The file name is the address: `content/posts/garmin-sync.md` is served at `/blog/posts/garmin-sync/`.

Start the file with front matter:

```markdown
---
title: Syncing a Garmin watch without the cloud
date: 2026-10-17
description: One line shown under the title in the post list and in the RSS feed.
author: Manuel
app: openwatch
tags: [garmin, devices]
---

The post, in Markdown.
```

- `title` and `date` are required. The list is sorted by `date`, newest first.
- `tags` is a list, even for one tag (`tags: [release]`). Each tag gets a page at `/tags/<tag>/`; keep tags lowercase with hyphens, since they become addresses.
- `app` is the app the post is about: `openvitals`, `openwatch` or `openbridge`. The post then shows that app's label and is listed on its section page (`/openwatch/` and so on). Leave it out for news about Hale itself.
- `description` and `author` are optional.

Images go next to the post or in `public/`, and are linked with a relative path (`![Dashboard](./dashboard.png)`) or from the root (`![Dashboard](/images/dashboard.png)`).

A GitHub-style alert needs an empty quoted line after its marker:

```markdown
> [!NOTE]
>
> The text of the note.
```

A file named `.mdx` instead of `.md` can also use React components.

## Analytics

Every page loads [Plausible](https://plausible.io/) (`components/plausible.tsx`), with the script of the landing page: the blog is a section of hale.ngo and is counted with it. What the site collects is in the website privacy notice, [hale.ngo/en/privacy/](https://hale.ngo/en/privacy/), which the footer links and the landing page's repository holds; a change to what this site collects goes there too.

## Local Preview

```bash
npm install
npm run dev
```

## Build

```bash
npm run typecheck
npm run build
```

The build is a static export: every page is written to `out/` as `<path>/index.html`, with the RSS feed at `out/feed.xml` and the Pagefind search index in `out/_pagefind`. Search only works in the exported site, not in `npm run dev`. The site has the base path `/blog` (`next.config.mjs`), so the dev server answers at `http://localhost:3000/blog/`, and the exported site has to be served from a folder named `blog`:

```bash
mkdir -p /tmp/hale && ln -sfn "$PWD/out" /tmp/hale/blog
python3 -m http.server --directory /tmp/hale 3000   # http://localhost:3000/blog/
```

## Layout

- `content/posts/` - the posts.
- `app/page.tsx` - the home page: the app strip, the tags and the list of posts.
- `app/[...mdxPath]/page.tsx` - renders every Markdown file in `content/`.
- `app/openvitals/`, `app/openwatch/`, `app/openbridge/` - one section page per app, built by `components/app-section.tsx`.
- `lib/apps.ts` - the three apps: name, one-line description, mark.
- `app/tags/[tag]/page.tsx` - one page per tag.
- `app/feed.xml/route.ts` - the RSS feed, written at build time.
- `app/_meta.ts` - the navbar links.
- `app/sitemap.ts` - `sitemap.xml`, written at build time.
- `components/plausible.tsx` - the Plausible snippet, in the `<head>` of every page.
- `lib/site.ts` - the site's title, description, URL and base path, used by the metadata, the feed and the sitemap. A plain `<img>` or `<a>` to a file in `public/` goes through its `asset()`; a `next/link` and an image in a post get the base path from Next.js.

## GitHub Pages

The GitHub Actions workflow (`.github/workflows/test.yml`) builds the site on every push and pull request and, on a push to `main`, deploys `out/` to GitHub Pages.

The site is served at `hale.ngo/blog`, as a section of the landing page's domain, so that the blog and the landing page count as one site to a search engine. No setting in this repository says so: the landing page's repository is the organization's Pages site (`Hale-MTU.github.io`) and holds the domain `hale.ngo`, and GitHub Pages serves every other repository of the organization that has no custom domain of its own under that domain, at `/<repository name>`. This repository is named `blog`, and `basePath` in `next.config.mjs` and `lib/site.ts` is `/blog` to match; renaming the repository moves the site.

One-time setup: in the repository's Settings → Pages, set the source to "GitHub Actions" and leave the custom domain empty.

`hale.ngo/robots.txt` belongs to the landing page and lists this site's sitemap. The old address, `blog.hale.ngo`, is served by the [blog-redirect](https://github.com/Hale-MTU/blog-redirect) repository, which sends every address the blog had there to the same page here.
