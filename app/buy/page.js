'use client'

import Link from 'next/link'
import { ArrowRight, ShieldCheck, ClipboardCheck, Wallet, Truck } from 'lucide-react'
import { EQUIPMENT } from '@/lib/equipment'
import QuoteForm from '@/components/QuoteForm'

export default function BuyPage() {
  return (
    <div>
      <section className="pt-16 pb-12 bg-gradient-to-b from-neutral-50 to-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <p className="eyebrow text-orange-600">Buy equipment</p>
          <h1 className="headline text-5xl md:text-6xl mt-4">The right machine. The honest price.</h1>
          <p className="mt-6 text-lg text-neutral-600 max-w-2xl mx-auto">
            Find reliable construction equipment that fits your project, budget and working conditions. New or carefully inspected used.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: ShieldCheck, t: 'Inspected machines', d: 'Every used unit checked by our team before listing.' },
              { icon: ClipboardCheck, t: 'Honest condition reports', d: 'No surprises after delivery.' },
              { icon: Wallet, t: 'Practical pricing', d: 'Fair, market-based pricing with no hidden fees.' },
              { icon: Truck, t: 'On-site delivery', d: 'Logistics handled end-to-end across India.' }
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-2xl bg-neutral-50 p-6">
                <div className="w-10 h-10 rounded-xl bg-neutral-900 text-white flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden />
                </div>
                <h2 className="font-semibold">{t}</h2>
                <p className="text-sm text-neutral-600 mt-1">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="headline text-4xl mb-10">Available categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EQUIPMENT.map((eq) => (
              <div key={eq.id} className="group rounded-3xl overflow-hidden bg-white border border-black/5 hover:shadow-xl transition-all duration-500">
                <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-neutral-100 to-neutral-200">
                  <img
                    src={eq.image}
                    alt={`${eq.name} available for purchase from GEM Earthmovers and Rentals`}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-lg">{eq.name}</h3>
                  <p className="text-sm text-neutral-600 mt-2">{eq.description}</p>
                  <Link
                    href={`/contact?equipment=${encodeURIComponent(eq.name)}&type=Buy`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 group-hover:text-orange-600 transition"
                  >
                    Ask about availability <ArrowRight className="w-4 h-4" aria-hidden />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="headline text-4xl md:text-5xl">Ask about available equipment.</h2>
            <p className="mt-4 text-neutral-600">Tell us what you are looking for and we will match you with the right unit.</p>
          </div>
          <QuoteForm />
        </div>
      </section>
    </div>
  )
}
