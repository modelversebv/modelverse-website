import { notFound } from 'next/navigation'

import { RootDocument } from '@/components/layout/root-document'
import { SUPPORTED_LOCALES, type Locale } from '@/lib/locales'
import { siteMetadata } from '@/lib/metadata'
import { IntlProvider } from '@/providers/IntlProvider'

export const metadata = siteMetadata

export function generateStaticParams() {
  return SUPPORTED_LOCALES.filter((l) => l !== 'en').map((locale) => ({
    locale,
  }))
}

/** Root layout of the prefixed pages (`/nl`, `/es`): `<html lang>` follows the URL's locale. */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!SUPPORTED_LOCALES.includes(locale as Locale) || locale === 'en') {
    notFound()
  }

  return (
    <RootDocument lang={locale as Locale}>
      <IntlProvider locale={locale as Locale}>{children}</IntlProvider>
    </RootDocument>
  )
}
