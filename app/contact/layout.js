import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'Contact GEM Earthmovers: Phone, WhatsApp, Email and Yard Address',
  description:
    'Call, WhatsApp, email or visit GEM Earthmovers and Rentals in Rajendra Nagar, Hyderabad. Same-day quotes on skid steer loaders, rollers and compactors across India.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact GEM Earthmovers and Rentals',
    description:
      'Three phone lines, WhatsApp, email and a yard in Rajendra Nagar, Hyderabad. We pick up.',
    url: '/contact',
    type: 'website'
  },
  keywords: [
    'GEM Earthmovers contact',
    'construction equipment rental contact Hyderabad',
    'Bobcat rental phone number Hyderabad',
    'CASE roller rental contact'
  ]
}

export default function ContactLayout({ children }) {
  return (
    <>
      <Breadcrumbs trail={[
        { name: 'Home', href: '/' },
        { name: 'Contact', href: '/contact' }
      ]} />
      {children}
    </>
  )
}
