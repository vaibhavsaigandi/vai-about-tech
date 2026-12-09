import '@fontsource/patrick-hand'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { site } from '../lib/site'
import ThemeToggle from '../components/ThemeToggle'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, a tech blog by ${site.author}`, template: `%s | ${site.name}` },
  description: site.tagline,
  alternates: { types: { 'application/rss+xml': '/feed.xml' } },
  openGraph: { type: 'website', siteName: site.name, title: site.name, description: site.tagline },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="night" suppressHydrationWarning>
      <body>
        {/* Applies a saved "day" choice before the page paints. */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('theme')==='day')document.documentElement.dataset.theme='day'}catch(e){}" }} />
        <header className="top">
          <Link href="/" className="brand">{site.name}</Link>
          <nav aria-label="Site">
            <a href={site.portfolio}>Portfolio</a>
            <a href="/feed.xml">RSS</a>
            <ThemeToggle />
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <p>Written by <a href={site.portfolio}>{site.author}</a>. <a href={site.github}>GitHub</a> and <a href={site.linkedin}>LinkedIn</a>.</p>
        </footer>
      </body>
    </html>
  )
}
