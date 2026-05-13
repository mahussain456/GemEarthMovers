export default function manifest() {
  return {
    name: 'GEM Earthmovers & Rentals',
    short_name: 'GEM Earthmovers',
    description: 'Construction equipment rental, sales and service across India.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0a0a0a',
    icons: [
      { src: '/gem-logo.png', sizes: '192x192', type: 'image/png' },
      { src: '/gem-logo.png', sizes: '512x512', type: 'image/png' }
    ]
  }
}
