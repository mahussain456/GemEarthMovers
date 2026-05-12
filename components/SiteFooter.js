import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { BUSINESS, EQUIPMENT } from '@/lib/equipment'

export default function SiteFooter() {
  return (
    <footer className="bg-neutral-50 border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2">
            <Link href="/" className="inline-block">
              <img
                src={BUSINESS.logo}
                alt={BUSINESS.name}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-neutral-600 max-w-sm leading-relaxed mt-5">
              Renting, buying, selling and servicing skid steer loaders, road rollers and
              construction equipment. Practical support for contractors and builders.
            </p>
            <div className="flex gap-2 mt-5">
              <a
                href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-1.5 text-xs bg-neutral-900 text-white rounded-full px-3 py-2"
              >
                <Phone className="w-3.5 h-3.5" /> Call
              </a>
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-3 py-2"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-neutral-900 uppercase tracking-wider mb-4">Equipment</h4>
            <ul className="space-y-2.5">
              {EQUIPMENT.map((e) => (
                <li key={e.id}>
                  <Link href={`/rentals#${e.id}`} className="text-sm text-neutral-600 hover:text-neutral-900">
                    {e.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-neutral-900 uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm text-neutral-600">
              <li><Link href="/rentals" className="hover:text-neutral-900">Daily Rentals</Link></li>
              <li><Link href="/rentals" className="hover:text-neutral-900">Monthly Rentals</Link></li>
              <li><Link href="/buy" className="hover:text-neutral-900">Buy Equipment</Link></li>
              <li><Link href="/sell" className="hover:text-neutral-900">Sell Equipment</Link></li>
              <li><Link href="/services" className="hover:text-neutral-900">Service & Repair</Link></li>
              <li><Link href="/gallery" className="hover:text-neutral-900">Gallery</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-black/5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-neutral-600">
          <div className="flex items-start gap-2"><Phone className="w-3.5 h-3.5 mt-0.5 text-orange-500" /><div><div className="text-neutral-900 font-medium">{BUSINESS.phone}</div><div className="text-neutral-900 font-medium">{BUSINESS.phoneAlt}</div><div className="text-neutral-900 font-medium">{BUSINESS.phoneAlt2}</div><div>24/7 site enquiry</div></div></div>
          <div className="flex items-start gap-2"><Mail className="w-3.5 h-3.5 mt-0.5 text-orange-500" /><div><div className="text-neutral-900 font-medium">{BUSINESS.email}</div><div>Email enquiries</div></div></div>
          <div className="flex items-start gap-2"><MapPin className="w-3.5 h-3.5 mt-0.5 text-orange-500" /><div><div className="text-neutral-900 font-medium">{BUSINESS.serviceArea}</div><div>{BUSINESS.address}</div></div></div>
          <div className="flex items-start gap-2"><Clock className="w-3.5 h-3.5 mt-0.5 text-orange-500" /><div><div className="text-neutral-900 font-medium">{BUSINESS.hours}</div><div>Sunday by appointment</div></div></div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p>Equipment rental · Buy · Sell · Service</p>
        </div>
      </div>
    </footer>
  )
}
