import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'Construction Equipment Services: Rental, Sales, Repair and Consultation',
  description:
    'Rent, buy, sell or service construction equipment with GEM Earthmovers. Daily and monthly hire, used equipment sales, purchase support, on-site repair and long-term rental contracts.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services | GEM Earthmovers and Rentals',
    description:
      'A single team for rental, sales, purchase support, consultation and on-site service across India.',
    url: '/services',
    type: 'website'
  },
  keywords: [
    'construction equipment rental services',
    'used equipment sales India',
    'on-site equipment repair',
    'long-term equipment rental contracts',
    'equipment consultation Hyderabad'
  ]
}

export default function ServicesLayout({ children }) {
  return (
    <>
      <Breadcrumbs trail={[
        { name: 'Home', href: '/' },
        { name: 'Services', href: '/services' }
      ]} />
      {children}
    </>
  )
}
