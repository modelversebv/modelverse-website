import { RootDocument } from '@/components/layout/root-document'
import { siteMetadata } from '@/lib/metadata'
import { IntlProvider } from '@/providers/IntlProvider'

export const metadata = siteMetadata

/** Root layout of the English pages (no URL prefix): `<html lang="en">`. */
export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument lang="en">
      <IntlProvider locale="en">{children}</IntlProvider>
    </RootDocument>
  )
}
