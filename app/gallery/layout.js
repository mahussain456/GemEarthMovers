import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = {
  title: 'Equipment Gallery: Skid Steer Loaders, Rollers and Compactors',
  description:
    'Browse photos of every machine in our rental and sales inventory. Skid steer loaders from Bobcat, CAT and CASE, mini road rollers, walk-behind rollers, baby rollers and compactors.',
  alternates: { canonical: '/gallery' },
  openGraph: {
    title: 'Equipment Gallery | GEM Earthmovers',
    description:
      'Real photos of the GEM Earthmovers fleet. Skid steer loaders, rollers and compactors available for rent or purchase.',
    url: '/gallery',
    type: 'website'
  },
  keywords: [
    'Bobcat S570 photo',
    'CAT 236D3 photo',
    'CASE 450DX photo',
    'skid steer loader gallery',
    'mini road roller photo',
    'walk behind roller image'
  ]
}

export default function GalleryLayout({ children }) {
  return (
    <>
      <Breadcrumbs trail={[
        { name: 'Home', href: '/' },
        { name: 'Gallery', href: '/gallery' }
      ]} />
      {children}
    </>
  )
}
