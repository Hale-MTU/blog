import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { Footer, Layout, Navbar, ThemeSwitch } from 'nextra-theme-blog'
import { Head, Search } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-blog/style.css'
import './globals.css'
import { PlausibleAnalytics } from '../components/plausible'
import { asset, feedAlternate, pageUrl, site } from '../lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: '%s - Hale blog'
  },
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: 'Hale',
    url: pageUrl('/')
  },
  // No canonical here: the 404 page inherits this, and each real page sets its own.
  alternates: { types: feedAlternate }
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head color={{ hue: 175, saturation: 55, lightness: 35 }}>
        <PlausibleAnalytics />
      </Head>
      <body>
        <Layout>
          <Navbar pageMap={await getPageMap()}>
            <Link href="/" className="openvitals-brand">
              <img src={asset('/hale-mark.png')} alt="" width="28" height="28" />
              <b>Hale</b>
              <span>blog</span>
            </Link>
            <a href="https://hale.ngo">hale.ngo</a>
            <a href="https://hale.ngo/docs/">Docs</a>
            <Search placeholder="Search posts…" className="openvitals-search" />
            <ThemeSwitch />
          </Navbar>

          {children}

          <Footer>
            <span className="openvitals-footer">
              <span>
                <a href="https://hale.ngo">Hale MTÜ</a>
              </span>
              <span className="openvitals-footer-links">
                <a href="https://hale.ngo/en/privacy/">Website privacy</a>
                <a href={asset('/feed.xml')}>RSS</a>
              </span>
            </span>
          </Footer>
        </Layout>
      </body>
    </html>
  )
}
