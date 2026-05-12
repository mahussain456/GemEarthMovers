import './globals.css'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import FloatingActions from '@/components/FloatingActions'

export const metadata = {
  title: 'Construction Equipment Rental, Buy & Sell | Skid Steer Loaders, Rollers & Compactors | GEM Earthmovers',
  description:
    'Rent, buy, or sell skid steer loaders, mini road rollers, walk behind rollers, compactors, and construction equipment with flexible daily and monthly rental options.',
  keywords:
    'skid steer loader rental, mini road roller rental, walk behind roller rental, compactor rental, construction equipment rental, daily equipment rental, monthly equipment rental, used construction equipment for sale, buy and sell construction equipment',
  openGraph: {
    title: 'GEM Earthmovers & Rentals — Reliable Construction Equipment',
    description: 'Rent, buy, sell and service skid steer loaders, rollers and compactors.',
    type: 'website'
  }
}

export default function RootLayout({ children }) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'GEM Earthmovers & Rentals',
    description:
      'Heavy construction equipment rental, buying and selling — skid steer loaders, mini road rollers, walk behind rollers, compactors.',
    telephone: ['+91 87903 77096', '+91 93920 33899'],
    email: 'Info@gemenggworks.com',
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sy No. 449/450, Budwel',
      addressLocality: 'Rajendra Nagar',
      addressRegion: 'Telangana',
      postalCode: '500030',
      addressCountry: 'IN'
    },
    areaServed: 'IN',
    openingHours: 'Mo-Su 09:00-20:00',
    image: 'https://customer-assets.emergentagent.com/job_446c8aa8-1b42-4522-82ba-cc5c9f70fb5f/artifacts/duxx16za_ChatGPT%20Image%20May%2011%2C%202026%2C%2011_04_56%20PM%20%281%29.png'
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
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="bg-white text-neutral-900 antialiased">
        <SiteHeader />
        <main className="pt-14">{children}</main>
        <SiteFooter />
        <FloatingActions />
      </body>
    </html>
  )
}
