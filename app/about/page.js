'use client'

import Link from 'next/link'
import { ArrowRight, Wrench, Users, Truck, Phone, MessageCircle } from 'lucide-react'
import { EQUIPMENT, BUSINESS } from '@/lib/equipment'

export default function AboutPage() {
  return (
    <div>
      <section className="pt-16 pb-12 bg-gradient-to-b from-neutral-50 to-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <p className="eyebrow text-orange-600">About GEM Earthmovers</p>
          <h1 className="headline text-5xl md:text-6xl mt-4">Built by people who run sites.</h1>
          <p className="mt-6 text-lg text-neutral-600 max-w-2xl mx-auto">
            We make construction equipment easier to access. Honest pricing, straight answers and machines that show up when you need them.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-neutral-100 to-neutral-200">
            <img
              src={EQUIPMENT[0].image}
              alt="Bobcat S570 skid steer loader from GEM Earthmovers and Rentals fleet"
              className="w-full h-full object-contain p-6"
              loading="lazy"
            />
          </div>
          <div>
            <h2 className="headline text-4xl md:text-5xl text-neutral-900">Practical. Direct. Reliable.</h2>
            <p className="mt-5 text-lg text-neutral-600 leading-relaxed">
              We rent, buy, sell and service skid steer loaders, road rollers, walk-behind rollers, compactors and baby rollers. Our fleet is owned, inspected before every dispatch, and backed by a team that has spent real time on construction sites.
            </p>
            <p className="mt-4 text-lg text-neutral-600 leading-relaxed">
              Need a machine for a day, a project or a long-term contract? We keep it simple. No buzzwords, no surprises. Just equipment that turns up when you need it.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              {[
                { v: '500+', l: 'Site mobilisations' },
                { v: '100%', l: 'Owned fleet' },
                { v: '24/7', l: 'Support line' }
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-3xl font-bold tracking-tight">{s.v}</div>
                  <div className="text-xs uppercase tracking-widest text-neutral-500 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="headline text-4xl text-center mb-10">What we stand for</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: Wrench, t: 'Maintained machines', d: 'Every unit inspected before it leaves the yard.' },
              { icon: Users, t: 'Real support', d: 'Talk to humans, not chat bots.' },
              { icon: Truck, t: 'On-site fast', d: 'Same-day mobilisation when stock is available.' }
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-2xl bg-white p-6 border border-black/5">
                <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden />
                </div>
                <h3 className="font-semibold">{t}</h3>
                <p className="text-sm text-neutral-600 mt-1">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="headline text-4xl">Have a project in mind?</h2>
          <p className="mt-4 text-neutral-600">
            Tell us what you need and we will get a quote out the same day.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-black text-white rounded-full px-7 py-3.5 text-sm font-medium transition hover:scale-[1.03] active:scale-[0.98]"
            >
              Get a quote <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
            <a
              href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-neutral-50 text-neutral-900 rounded-full px-7 py-3.5 text-sm font-medium border border-neutral-200 transition hover:scale-[1.03] active:scale-[0.98]"
            >
              <Phone className="w-4 h-4" aria-hidden /> {BUSINESS.phone}
            </a>
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-7 py-3.5 text-sm font-medium transition hover:scale-[1.03] active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
