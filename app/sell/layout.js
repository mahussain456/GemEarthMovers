import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'Sell Your Used Construction Equipment in India',
  description:
    'Sell your used construction equipment quickly through a trusted local network of contractors and buyers. Submit your skid steer loader, roller or compactor details and our team will get in touch.',
  alternates: { canonical: '/sell' },
  openGraph: {
    title: 'Sell Used Construction Equipment | GEM Earthmovers',
    description:
      'Sell skid steer loaders, rollers and compactors through a trusted local buyer network.',
    url: '/sell',
    type: 'website'
  },
  keywords: [
    'sell used skid steer loader India',
    'sell used Bobcat Hyderabad',
    'sell road roller',
    'sell construction equipment India',
    'buyer for used compactor'
  ]
}

export default function SellLayout({ children }) {
  return (
    <>
      <Breadcrumbs trail={[
        { name: 'Home', href: '/' },
        { name: 'Sell', href: '/sell' }
      ]} />
      {children}
    </>
  )
}
