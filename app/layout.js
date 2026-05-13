import './globals.css'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import FloatingActions from '@/components/FloatingActions'
import { BUSINESS } from '@/lib/equipment'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gemenggworks.com'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Construction Equipment Rental in Hyderabad | Skid Steer Loaders, Rollers, Compactors | GEM Earthmovers',
    template: '%s | GEM Earthmovers & Rentals'
  },
  description:
    'Rent, buy or sell skid steer loaders, mini road rollers, walk-behind rollers and compactors in Hyderabad and across India. Daily and monthly rentals with same-day quotes and on-site mobilisation.',
  keywords: [
    'skid steer loader rental Hyderabad',
    'mini road roller rental India',
    'walk behind roller rental',
    'compactor rental Hyderabad',
    'construction equipment rental',
    'daily equipment rental',
    'monthly equipment rental',
    'used construction equipment for sale India',
    'buy and sell construction equipment',
    'Bobcat rental Hyderabad',
    'CASE roller rental',
    'GEM Earthmovers'
  ],
  authors: [{ name: 'GEM Earthmovers & Rentals' }],
  creator: 'GEM Earthmovers & Rentals',
  publisher: 'GEM Earthmovers & Rentals',
  alternates: { canonical: SITE_URL },
  category: 'Construction Equipment Rental',
  icons: {
    icon: '/gem-logo.png',
    shortcut: '/gem-logo.png',
    apple: '/gem-logo.png'
  },
  openGraph: {
    title: 'GEM Earthmovers & Rentals: Reliable Construction Equipment',
    description: 'Rent, buy, sell and service skid steer loaders, rollers and compactors in Hyderabad and across India.',
    url: SITE_URL,
    siteName: 'GEM Earthmovers & Rentals',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: '/gem-logo.png', width: 1200, height: 630, alt: 'GEM Earthmovers and Rentals' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GEM Earthmovers & Rentals: Reliable Construction Equipment',
    description: 'Rent, buy, sell and service skid steer loaders, rollers and compactors.',
    images: ['/gem-logo.png']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  verification: {
    // Add your Google Search Console verification token here when you have one
    // google: 'your-google-verification-token'
  }
}

export const viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1
}

export default function RootLayout({ children }) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#business`,
    name: BUSINESS.name,
    legalName: BUSINESS.name,
    url: SITE_URL,
    logo: `${SITE_URL}/gem-logo.png`,
    image: `${SITE_URL}/gem-logo.png`,
    description:
      'Construction equipment rental, sales and service. Skid steer loaders, mini road rollers, walk-behind rollers and compactors. Daily, monthly and long-term contracts.',
    telephone: [BUSINESS.phone, BUSINESS.phoneAlt, BUSINESS.phoneAlt2],
    email: BUSINESS.email,
    priceRange: '$$',
    foundingDate: BUSINESS.founded,
    slogan: BUSINESS.tagline,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sy No. 449/450, Budwel',
      addressLocality: 'Rajendra Nagar',
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.country
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS.latitude,
      longitude: BUSINESS.longitude
    },
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'AdministrativeArea', name: 'Telangana' },
      { '@type': 'City', name: 'Hyderabad' }
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
        opens: '09:00',
        closes: '20:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '00:00',
        closes: '00:00',
        description: 'By appointment'
      }
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS.phone,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['en', 'hi', 'te']
      },
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS.phone,
        contactType: 'sales',
        areaServed: 'IN'
      }
    ],
    sameAs: []
  }

  const websiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BUSINESS.name,
    publisher: { '@id': `${SITE_URL}/#business` },
    inLanguage: 'en-IN'
  }

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
      </head>
      <body className="bg-white text-neutral-900 antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-neutral-900 focus:text-white focus:px-4 focus:py-2 focus:rounded">Skip to main content</a>
        <SiteHeader />
        <main id="main" className="pt-20">{children}</main>
        <SiteFooter />
        <FloatingActions />
      </body>
    </html>
  )
}
