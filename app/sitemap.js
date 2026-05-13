const ROUTES = ['', '/rentals', '/buy', '/sell', '/services', '/gallery', '/about', '/contact']

export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://gemenggworks.com'
  const lastModified = new Date()
  return ROUTES.map((path) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1.0 : 0.7
  }))
}
