'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Phone, MessageCircle, Mail, MapPin, Clock } from 'lucide-react'
import { BUSINESS } from '@/lib/equipment'
import QuoteForm from '@/components/QuoteForm'

function PrefilledQuoteForm() {
  const sp = useSearchParams()
  const equipment = sp.get('equipment') || ''
  return <QuoteForm defaultEquipment={equipment} />
}

export default function ContactPage() {
  return (
    <div>
      <section className="pt-16 pb-10 bg-gradient-to-b from-neutral-50 to-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <p className="eyebrow text-orange-600">Contact</p>
          <h1 className="headline text-5xl md:text-6xl mt-4">Let's get your site moving.</h1>
          <p className="mt-6 text-lg text-neutral-600 max-w-2xl mx-auto">
            Send a quote request, call us, or message us on WhatsApp. We will get back fast.
          </p>
        </div>
      </section>

      <section className="py-12" aria-label="Contact details and quote form">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-3 gap-10">
          <div className="space-y-4">
            <div className="rounded-2xl bg-neutral-50 hover:bg-white hover:shadow-md border border-transparent hover:border-black/5 transition p-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-neutral-900 text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-neutral-500">Phone</div>
                  <a
                    href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`}
                    className="font-semibold mt-0.5 block hover:text-orange-600 transition"
                  >
                    {BUSINESS.phone}
                  </a>
                  <a
                    href={`tel:${BUSINESS.phoneAlt.replace(/\s/g, '')}`}
                    className="text-sm text-neutral-600 hover:text-orange-600 transition block mt-0.5"
                  >
                    {BUSINESS.phoneAlt}
                  </a>
                  <a
                    href={`tel:${BUSINESS.phoneAlt2.replace(/\s/g, '')}`}
                    className="text-sm text-neutral-600 hover:text-orange-600 transition block mt-0.5"
                  >
                    {BUSINESS.phoneAlt2}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-neutral-50 hover:bg-white hover:shadow-md border border-transparent hover:border-black/5 transition p-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" aria-hidden />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-neutral-500">WhatsApp</div>
                  <a
                    href={`https://wa.me/${BUSINESS.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold mt-0.5 block hover:text-emerald-700 transition"
                  >
                    {BUSINESS.phone}
                  </a>
                  <a
                    href={`https://wa.me/${BUSINESS.whatsappAlt}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-neutral-600 hover:text-emerald-700 transition block mt-0.5"
                  >
                    {BUSINESS.phoneAlt}
                  </a>
                  <a
                    href={`https://wa.me/${BUSINESS.whatsappAlt2}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-neutral-600 hover:text-emerald-700 transition block mt-0.5"
                  >
                    {BUSINESS.phoneAlt2}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent('Equipment enquiry')}`}
              className="flex items-start gap-4 p-5 rounded-2xl bg-neutral-50 hover:bg-white hover:shadow-md border border-transparent hover:border-black/5 transition group"
            >
              <div className="w-11 h-11 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" aria-hidden />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-neutral-500">Email</div>
                <div className="font-semibold mt-0.5 group-hover:text-orange-600 transition break-all">
                  {BUSINESS.email}
                </div>
              </div>
            </a>

            <a
              href={`https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.address)}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-4 p-5 rounded-2xl bg-neutral-50 hover:bg-white hover:shadow-md border border-transparent hover:border-black/5 transition group"
            >
              <div className="w-11 h-11 rounded-xl bg-neutral-200 text-neutral-900 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-neutral-500">Yard</div>
                <div className="font-semibold mt-0.5 group-hover:text-orange-600 transition">
                  {BUSINESS.address}
                </div>
                <div className="text-xs text-neutral-500 mt-1">Open in Google Maps</div>
              </div>
            </a>

            <div className="flex items-start gap-4 p-5 rounded-2xl bg-neutral-50 border border-transparent">
              <div className="w-11 h-11 rounded-xl bg-neutral-200 text-neutral-900 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" aria-hidden />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-neutral-500">Hours</div>
                <div className="font-semibold mt-0.5">{BUSINESS.hours}</div>
                <div className="text-xs text-neutral-500 mt-1">Sunday by appointment</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <Suspense fallback={<QuoteForm />}>
              <PrefilledQuoteForm />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="pb-20" aria-label="GEM Earthmovers yard location map">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="rounded-3xl overflow-hidden aspect-[16/7] bg-neutral-200">
            <iframe
              title="GEM Earthmovers and Rentals yard location"
              src="https://www.google.com/maps?q=Budwel+Rajendra+Nagar+RangaReddy+500030+India&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
