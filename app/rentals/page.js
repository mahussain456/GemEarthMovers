'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Calendar, MessageCircle } from 'lucide-react'
import { EQUIPMENT, BUSINESS } from '@/lib/equipment'
import QuoteForm from '@/components/QuoteForm'

export default function RentalsPage() {
  return (
    <div>
      <section className="pt-16 pb-12 bg-gradient-to-b from-neutral-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="eyebrow text-orange-600">Equipment rentals</p>
          <h1 className="headline text-5xl md:text-6xl mt-4">Daily, monthly and long-term.</h1>
          <p className="mt-6 text-lg text-neutral-600 max-w-2xl mx-auto">
            Flexible rental terms on a well-maintained fleet of skid steer loaders, mini road rollers, walk-behind rollers and compactors. Quotes go out the same day.
          </p>
        </div>
      </section>

      <section className="py-16" aria-label="Available equipment for rent">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-24">
          {EQUIPMENT.map((eq, i) => (
            <motion.article
              key={eq.id}
              id={eq.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${i % 2 ? 'lg:[&>div:first-child]:order-2' : ''}`}
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-neutral-100 to-neutral-200 shadow-xl">
                <img
                  src={eq.image}
                  alt={`${eq.name} available on daily and monthly rent from GEM Earthmovers and Rentals`}
                  className="w-full h-full object-contain p-6"
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
              </div>
              <div>
                <p className="eyebrow text-orange-600">{eq.tagline}</p>
                <h2 className="headline text-4xl md:text-5xl mt-4 text-neutral-900">{eq.name}</h2>
                <p className="mt-5 text-lg text-neutral-600 leading-relaxed">{eq.longDescription}</p>
                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {eq.specs.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-neutral-700">
                      <Check className="w-4 h-4 text-orange-500" aria-hidden /> {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-neutral-100 text-neutral-900 rounded-full px-3 py-1.5">
                    <Calendar className="w-3.5 h-3.5" aria-hidden /> Daily rental
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-neutral-100 text-neutral-900 rounded-full px-3 py-1.5">
                    <Calendar className="w-3.5 h-3.5" aria-hidden /> Monthly rental
                  </span>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={`/contact?equipment=${encodeURIComponent(eq.name)}`}
                    className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-black text-white rounded-full px-6 py-3 text-sm font-medium transition hover:scale-[1.03] active:scale-[0.98]"
                  >
                    Request quote <ArrowRight className="w-4 h-4" aria-hidden />
                  </Link>
                  <a
                    href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi GEM, I am interested in ${eq.name} rental.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-6 py-3 text-sm font-medium transition hover:scale-[1.03] active:scale-[0.98]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden /> WhatsApp
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="py-20 bg-neutral-50">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="eyebrow text-orange-600">Quote request</p>
            <h2 className="headline text-4xl md:text-5xl mt-4">Send your requirement.</h2>
            <p className="mt-4 text-neutral-600">Most quotes go out the same working day.</p>
          </div>
          <QuoteForm />
        </div>
      </section>
    </div>
  )
}
