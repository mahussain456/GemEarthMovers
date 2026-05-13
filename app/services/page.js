'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Truck, Wrench, ShieldCheck, Repeat, Tag, ShoppingBag, ArrowRight } from 'lucide-react'

const SERVICES = [
  { icon: Truck, t: 'Equipment rental', d: 'Skid steers, rollers and compactors on daily, weekly and monthly hire. Same-day mobilisation in most regions.' },
  { icon: ShoppingBag, t: 'Used equipment sales', d: 'Inspected used machines with honest condition reports. We do not list what we would not run ourselves.' },
  { icon: Tag, t: 'Equipment purchase support', d: 'Tell us your budget and project. We source the right unit, new or used, from our partner network.' },
  { icon: ShieldCheck, t: 'Site equipment consultation', d: 'Practical, no-pressure advice from people who have spent years on construction sites.' },
  { icon: Wrench, t: 'Service and repair support', d: 'Basic on-site fixes, workshop overhauls and routine maintenance to keep your fleet running.' },
  { icon: Repeat, t: 'Long-term rental plans', d: 'Project-length contracts with predictable monthly pricing and dedicated equipment availability.' }
]

export default function ServicesPage() {
  return (
    <div>
      <section className="pt-16 pb-12 bg-gradient-to-b from-neutral-50 to-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <p className="eyebrow text-orange-600">More than rentals</p>
          <h1 className="headline text-5xl md:text-6xl mt-4">A full equipment partner.</h1>
          <p className="mt-6 text-lg text-neutral-600 max-w-2xl mx-auto">
            Rent, buy, sell or service. One trusted team for the entire equipment cycle.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          {SERVICES.map(({ icon: Icon, t, d }, i) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="rounded-3xl bg-neutral-50 hover:bg-white border border-transparent hover:border-black/5 hover:shadow-xl transition-all p-8"
            >
              <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-white flex items-center justify-center mb-5">
                <Icon className="w-5 h-5" aria-hidden />
              </div>
              <h2 className="text-2xl font-semibold tracking-tight">{t}</h2>
              <p className="mt-3 text-neutral-600 leading-relaxed">{d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-neutral-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="headline text-4xl md:text-5xl">Ready when your site is.</h2>
          <p className="mt-5 text-neutral-300">Talk to our team about rental, purchase or service support.</p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 bg-white text-neutral-900 hover:bg-neutral-100 rounded-full px-7 py-3.5 text-sm font-medium transition hover:scale-[1.03] active:scale-[0.98]"
          >
            Get in touch <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  )
}
