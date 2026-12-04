import './globals.css'
import './olivia.css'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import OliviaChat from '../components/OliviaChat'

const cormorant = localFont({
  src: './fonts/cormorant-garamond-latin.woff2',
  variable: '--font-display',
  weight: '500 700',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
})

const manrope = localFont({
  src: './fonts/manrope-latin.woff2',
  variable: '--font-sans',
  weight: '400 700',
  display: 'swap',
})

const dancingScript = localFont({
  src: './fonts/dancing-script-latin.woff2',
  variable: '--font-script',
  weight: '500 700',
  display: 'swap',
  adjustFontFallback: false,
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.cusiflores.com'),
  title: 'CUSI | Floreria premium en CDMX',
  description:
    'Floreria premium en CDMX: arreglos florales, ramos, orquideas y entrega programada para ocasiones especiales.',
  keywords: [
    'floreria premium CDMX',
    'flores a domicilio CDMX',
    'arreglos florales premium',
    'ramos de flores CDMX',
    'entrega de flores CDMX',
    'CUSI Flores',
  ],
  openGraph: {
    title: 'CUSI | Floreria premium en CDMX',
    description:
      'Arreglos florales premium en CDMX con pedidos por WhatsApp y entregas programadas.',
    type: 'website',
    url: 'https://www.cusiflores.com/',
    siteName: 'CUSI Flores',
    locale: 'es_MX',
    images: [
      {
        url: '/cusi-logo.webp',
        width: 1200,
        height: 630,
        alt: 'CUSI Flores',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CUSI | Floreria premium en CDMX',
    description:
      'Arreglos florales premium en CDMX. Pedidos por WhatsApp y entrega programada.',
    images: ['/cusi-logo.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.cusiflores.com/',
    languages: {
      'es-MX': 'https://www.cusiflores.com/',
      en: 'https://www.cusiflores.com/en',
      it: 'https://www.cusiflores.com/it',
      fr: 'https://www.cusiflores.com/fr',
      'x-default': 'https://www.cusiflores.com/',
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'CUSI Flores',
    url: 'https://www.cusiflores.com',
    logo: 'https://www.cusiflores.com/cusi-logo.webp',
    sameAs: ['https://instagram.com/cusiflores'],
  }

  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Florist',
    name: 'CUSI Flores',
    image: 'https://www.cusiflores.com/cusi-logo.webp',
    url: 'https://www.cusiflores.com',
    telephone: '+52 55 2109 2665',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ciudad de Mexico',
      addressRegion: 'CDMX',
      addressCountry: 'MX',
    },
    areaServed: 'Ciudad de Mexico',
  }
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'CUSI Flores',
    url: 'https://www.cusiflores.com',
    inLanguage: ['es-MX', 'en', 'it', 'fr'],
  }
  const servicesJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: 'CUSI Flores',
    url: 'https://www.cusiflores.com',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios florales en CDMX',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Entrega de flores en CDMX' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Arreglos florales premium' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Ramos para Dia de las Madres' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Pedidos por WhatsApp' } },
      ],
    },
  }

  return (
    <html lang="es-MX">
      <body className={`${manrope.variable} ${cormorant.variable} ${dancingScript.variable}`}>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-5NB55HC1FZ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-5NB55HC1FZ');
          `}
        </Script>
        <Script
          id="organization-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Script
          id="local-business-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Script
          id="website-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <Script
          id="services-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
        />
        {children}
        <OliviaChat />
      </body>
    </html>
  )
}
