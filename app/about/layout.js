import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'About Us: Construction Equipment Rental Specialists in Hyderabad',
  description:
    'GEM Earthmovers and Rentals is built by people who run construction sites. Learn about our owned fleet of skid steer loaders, rollers and compactors, and how we support contractors across India.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About GEM Earthmovers and Rentals',
    description:
      'A construction equipment rental and sales team built around real site experience and reliable machines.',
    url: '/about',
    type: 'website'
  }
}

export default function AboutLayout({ children }) {
  return (
    <>
      <Breadcrumbs trail={[
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' }
      ]} />
      {children}
    </>
  )
}
