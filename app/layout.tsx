import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL('https://misa.ing'),
  title: 'Misa Zhang — Think deeply. Make beautifully. | 心有星河，手造世界',
  description: 'Think deeply. Make beautifully. 心有星河，手造世界。',
  alternates: { canonical: 'https://misa.ing/' },
  openGraph: { title: 'Misa Zhang — Think deeply. Make beautifully.', description: 'Think deeply. Make beautifully. 心有星河，手造世界。', url: 'https://misa.ing/', type: 'website', locale: 'en_AU', alternateLocale: ['zh_CN'], siteName: 'Misa' },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
