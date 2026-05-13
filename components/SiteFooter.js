import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { BUSINESS, EQUIPMENT } from '@/lib/equipment'

export default function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-neutral-50 border-t border-black/5" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Site footer</h2>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2">
            <Link href="/" className="inline-block">
              <img
                src={BUSINESS.logo}
                alt={`${BUSINESS.name} logo`}
                className="h-14 w-auto object-contain"
                width="120"
                height="56"
              />
            </Link>
            <p className="text-sm text-neutral-600 max-w-sm leading-relaxed mt-5">
              Renting, buying, selling and servicing skid steer loaders, road rollers and
              construction equipment. Practical support for contractors and builders across India.
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              <a
                href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-1.5 text-xs bg-neutral-900 hover:bg-black text-white rounded-full px-3 py-2 transition"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden /> Call
              </a>
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-3 py-2 transition"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden /> WhatsApp
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="inline-flex items-center gap-1.5 text-xs bg-orange-500 hover:bg-orange-600 text-white rounded-full px-3 py-2 transition"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden /> Email
              </a>
            </div>
          </div>

          <nav aria-label="Equipment">
            <h3 className="text-xs font-semibold text-neutral-900 uppercase tracking-wider mb-4">Equipment</h3>
            <ul className="space-y-2.5">
              {EQUIPMENT.map((e) => (
                <li key={e.id}>
                  <Link href={`/rentals#${e.id}`} className="text-sm text-neutral-600 hover:text-neutral-900 transition">
                    {e.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h3 className="text-xs font-semibold text-neutral-900 uppercase tracking-wider mb-4">Services</h3>
            <ul className="space-y-2.5 text-sm text-neutral-600">
              <li><Link href="/rentals" className="hover:text-neutral-900 transition">Daily rentals</Link></li>
              <li><Link href="/rentals" className="hover:text-neutral-900 transition">Monthly rentals</Link></li>
              <li><Link href="/buy" className="hover:text-neutral-900 transition">Buy equipment</Link></li>
              <li><Link href="/sell" className="hover:text-neutral-900 transition">Sell equipment</Link></li>
              <li><Link href="/services" className="hover:text-neutral-900 transition">Service and repair</Link></li>
              <li><Link href="/gallery" className="hover:text-neutral-900 transition">Gallery</Link></li>
              <li><Link href="/about" className="hover:text-neutral-900 transition">About</Link></li>
              <li><Link href="/contact" className="hover:text-neutral-900 transition">Contact</Link></li>
            </ul>
          </nav>
        </div>

        <address className="not-italic mt-12 pt-8 border-t border-black/5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-neutral-600">
          <div className="flex items-start gap-2">
            <Phone className="w-3.5 h-3.5 mt-0.5 text-orange-500" aria-hidden />
            <div>
              <a href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`} className="text-neutral-900 font-medium hover:text-orange-600 transition block">{BUSINESS.phone}</a>
              <a href={`tel:${BUSINESS.phoneAlt.replace(/\s/g, '')}`} className="text-neutral-900 font-medium hover:text-orange-600 transition block">{BUSINESS.phoneAlt}</a>
              <a href={`tel:${BUSINESS.phoneAlt2.replace(/\s/g, '')}`} className="text-neutral-900 font-medium hover:text-orange-600 transition block">{BUSINESS.phoneAlt2}</a>
              <div>24/7 site enquiry</div>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Mail className="w-3.5 h-3.5 mt-0.5 text-orange-500" aria-hidden />
            <div>
              <a href={`mailto:${BUSINESS.email}`} className="text-neutral-900 font-medium hover:text-orange-600 transition break-all">
                {BUSINESS.email}
              </a>
              <div>Email enquiries</div>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="w-3.5 h-3.5 mt-0.5 text-orange-500" aria-hidden />
            <div>
              <div className="text-neutral-900 font-medium">{BUSINESS.serviceArea}</div>
              <div>{BUSINESS.address}</div>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Clock className="w-3.5 h-3.5 mt-0.5 text-orange-500" aria-hidden />
            <div>
              <div className="text-neutral-900 font-medium">{BUSINESS.hours}</div>
              <div>Sunday by appointment</div>
            </div>
          </div>
        </address>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>&copy; {year} {BUSINESS.name}. All rights reserved.</p>
          <p>Equipment rental, sales, service across India.</p>
        </div>
      </div>
    </footer>
  )
}
