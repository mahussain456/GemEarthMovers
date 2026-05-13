import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'Construction Equipment Rentals: Daily and Monthly Hire',
  description:
    'Daily, weekly, monthly and long-term rentals on skid steer loaders, mini road rollers, walk-behind rollers, compactors and baby rollers. Available across Hyderabad and India with same-day quotes.',
  alternates: { canonical: '/rentals' },
  openGraph: {
    title: 'Construction Equipment Rentals | GEM Earthmovers',
    description: 'Flexible daily and monthly rentals on a well-maintained construction equipment fleet.',
    url: '/rentals',
    type: 'website'
  },
  keywords: [
    'skid steer loader rental Hyderabad',
    'mini road roller rental',
    'walk behind roller rental',
    'compactor rental',
    'baby roller hire',
    'monthly construction equipment hire India'
  ]
}

export default function RentalsLayout({ children }) {
  return (
    <>
      <Breadcrumbs trail={[
        { name: 'Home', href: '/' },
        { name: 'Rentals', href: '/rentals' }
      ]} />
      {children}
    </>
  )
}
