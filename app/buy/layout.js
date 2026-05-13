import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'Buy Used Construction Equipment in Hyderabad and Across India',
  description:
    'Buy inspected used skid steer loaders, mini road rollers, walk-behind rollers and compactors. Honest condition reports, fair pricing and end-to-end delivery from GEM Earthmovers and Rentals.',
  alternates: { canonical: '/buy' },
  openGraph: {
    title: 'Buy Construction Equipment | GEM Earthmovers',
    description:
      'New and inspected used construction equipment for sale in India. Skid steer loaders, rollers, compactors and more.',
    url: '/buy',
    type: 'website'
  },
  keywords: [
    'buy used skid steer loader India',
    'used Bobcat for sale Hyderabad',
    'used CASE roller for sale',
    'used construction equipment India',
    'buy mini road roller India'
  ]
}

export default function BuyLayout({ children }) {
  return (
    <>
      <Breadcrumbs trail={[
        { name: 'Home', href: '/' },
        { name: 'Buy', href: '/buy' }
      ]} />
      {children}
    </>
  )
}
