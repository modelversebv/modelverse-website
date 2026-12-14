import type { Metadata } from 'next'

import { SUPPORTED_LOCALES } from '@/lib/locales'

const BASE_URL = 'https://modelverse.online'

/** Site-wide metadata defaults, exported by each root layout and the global 404 page. */
export const siteMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: 'Modelverse',
  description: 'Cybersecurity Risk & Compliance management',
  openGraph: {
    siteName: 'Modelverse',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
}

export function localeUrl(locale: string, path: string): string {
  const prefix = locale === 'en' ? '' : `/${locale}`
  return `${BASE_URL}${prefix}${path}`
}

export function buildAlternates(locale: string, path: string) {
  return {
    canonical: localeUrl(locale, path),
    languages: Object.fromEntries(
      SUPPORTED_LOCALES.map((l) => [l, localeUrl(l, path)])
    ),
  }
}
