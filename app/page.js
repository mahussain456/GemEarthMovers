'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowRight, Check, Truck, Clock, Wrench, Phone, MessageCircle, Mail,
  ShieldCheck, MapPin, Repeat, ShoppingBag, Tag, Sparkles, Zap, ChevronRight, Expand
} from 'lucide-react'
import { EQUIPMENT, GALLERY, INDUSTRIES, BUSINESS } from '@/lib/equipment'
import QuoteForm from '@/components/QuoteForm'
import ImageLightbox from '@/components/ImageLightbox'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } }
}

export default function HomePage() {
  const [lightbox, setLightbox] = useState({ open: false, src: '', alt: '', title: '', category: '', description: '', features: [] })
  const openLightbox = (src, alt, opts = {}) => setLightbox({ open: true, src, alt, title: opts.title || '', category: opts.category || '', description: opts.description || '', features: opts.features || [] })
  const closeLightbox = () => setLightbox((s) => ({ ...s, open: false }))

  const SITE_URL = typeof window === 'undefined'
    ? (process.env.NEXT_PUBLIC_SITE_URL || 'https://gemenggworks.com')
    : window.location.origin

  const equipmentLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Construction equipment for rent and sale',
    itemListElement: EQUIPMENT.map((eq, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: eq.name,
        description: eq.longDescription || eq.description,
        image: `${SITE_URL}${eq.image}`,
        category: 'Construction Equipment',
        brand: { '@type': 'Brand', name: 'GEM Earthmovers' },
        offers: {
          '@type': 'AggregateOffer',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'INR',
          businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
          seller: { '@type': 'LocalBusiness', name: BUSINESS.name }
        }
      }
    }))
  }

  return (
    <div className="overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(equipmentLd) }}
      />
      <ImageLightbox
        open={lightbox.open}
        src={lightbox.src}
        alt={lightbox.alt}
        title={lightbox.title}
        category={lightbox.category}
        description={lightbox.description}
        features={lightbox.features}
        onClose={closeLightbox}
      />
      {/* HERO */}
      <section className="relative pt-14 md:pt-20 pb-14 md:pb-28 bg-gradient-to-b from-neutral-50 via-white to-white overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />
        <div
          aria-hidden
          className="absolute top-1/3 -left-32 w-[28rem] h-[28rem] rounded-full opacity-40 pointer-events-none blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.18), transparent 70%)' }}
        />
        <div
          aria-hidden
          className="absolute top-1/4 -right-32 w-[28rem] h-[28rem] rounded-full opacity-30 pointer-events-none blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(0,0,0,0.08), transparent 70%)' }}
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" animate="show" variants={stagger} className="text-center max-w-4xl mx-auto">
            <motion.p variants={fadeUp} className="eyebrow text-orange-600">Earthmovers · Rentals · Sales · Service</motion.p>
            <motion.h1
              variants={fadeUp}
              className="headline text-[2.6rem] leading-[1.04] sm:text-6xl md:text-7xl lg:text-[5.25rem] mt-5 text-neutral-900"
            >
              Reliable equipment,{' '}
              <br />
              <span className="bg-gradient-to-r from-neutral-900 via-neutral-600 to-neutral-900 bg-clip-text text-transparent">
                ready when your site is.
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto leading-relaxed">
              Rent, buy, sell or service skid steer loaders, mini road rollers, compactors and construction equipment. Daily, monthly and long-term contracts available across India.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="#quote" className="inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-black text-white font-medium rounded-full px-7 py-3.5 text-[15px] transition duration-200 hover:scale-[1.03] active:scale-[0.98] shadow-lg shadow-neutral-900/15">
                Get rental quote <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
              <Link href="#equipment" className="inline-flex items-center justify-center gap-2 bg-white hover:bg-neutral-50 text-neutral-900 font-medium rounded-full px-7 py-3.5 text-[15px] border border-neutral-200 transition duration-200 hover:scale-[1.03] active:scale-[0.98]">
                View equipment <ChevronRight className="w-4 h-4" aria-hidden />
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-neutral-600">
              {['Daily and monthly rentals','Buying and selling','Service and repair support','Same-day quotes'].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-orange-500" aria-hidden /> {t}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* HERO IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-14 mx-auto max-w-5xl"
          >
            <button
              type="button"
              onClick={() => openLightbox(EQUIPMENT[0].image, 'Bobcat S570 skid steer loader on rent in Hyderabad', {
                title: 'Bobcat S570',
                category: 'Skid Steer Loader',
                description: 'The Bobcat S570 is an agile mid-size skid steer loader. A solid choice for site preparation, light demolition and material handling in tight job sites.',
                features: ['1,950 lb rated lift capacity', 'Easy operator entry', 'Selectable joystick controls', 'Strong hydraulic flow']
              })}
              aria-label="View larger image of Bobcat S570 skid steer loader"
              className="relative w-full aspect-[16/10] rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-neutral-100 to-neutral-200 shadow-2xl shadow-neutral-900/10 group cursor-zoom-in"
            >
              <img
                src={EQUIPMENT[0].image}
                alt="Bobcat S570 skid steer loader on rent from GEM Earthmovers and Rentals"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md rounded-full px-4 py-1.5 text-xs font-semibold text-neutral-900 shadow-sm">
                Bobcat S570 · Skid Steer Loader
              </div>
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md text-neutral-900 flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" aria-hidden />
              </div>
              <div className="absolute bottom-6 right-6 bg-neutral-900/95 backdrop-blur-md text-white rounded-2xl px-5 py-3 shadow-xl">
                <div className="text-[10px] uppercase tracking-widest text-orange-400 font-semibold">Available now</div>
                <div className="text-sm font-medium mt-0.5">Daily, Monthly and Long-Term</div>
              </div>
            </button>
          </motion.div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="py-8 border-y border-black/5 bg-white" aria-label="Track record">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { v: '500+', l: 'Site mobilisations' },
            { v: '24/7', l: 'On-call support' },
            { v: '5', l: 'Equipment categories' },
            { v: '100%', l: 'Owned fleet' }
          ].map((s) => (
            <div key={s.l}>
              <div className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-900">{s.v}</div>
              <div className="text-xs uppercase tracking-widest text-neutral-500 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* EQUIPMENT */}
      <section id="equipment" className="py-24 md:py-32 bg-white" aria-labelledby="equipment-heading">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            id="equipment-heading"
            eyebrow="Equipment Rental"
            title="Built for the work. Ready for the day."
            sub="Well-maintained machines, site-ready and available on daily, monthly or long-term contracts."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {EQUIPMENT.map((eq, i) => (
              <EquipmentCard key={eq.id} eq={eq} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* BUY / SELL */}
      <section className="py-24 md:py-32 bg-neutral-50" aria-labelledby="buysell-heading">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            id="buysell-heading"
            eyebrow="Buy and Sell"
            title="Buy or sell construction equipment with confidence."
            sub="We help contractors, builders and equipment owners buy and sell skid steer loaders, rollers, compactors and other construction machinery, with fair pricing and straight talk."
          />

          <div className="grid md:grid-cols-2 gap-6 mt-14">
            <BigCard
              icon={<ShoppingBag className="w-6 h-6" aria-hidden />}
              title="Looking to buy?"
              desc="Find reliable equipment that fits your project, budget and working conditions. New or carefully inspected used."
              cta="See available equipment"
              href="/buy"
              accent="orange"
              image={EQUIPMENT[0].secondaryImage}
            />
            <BigCard
              icon={<Tag className="w-6 h-6" aria-hidden />}
              title="Looking to sell?"
              desc="Sell your used construction equipment through a trusted local network of buyers and contractors."
              cta="Submit your equipment"
              href="/sell"
              accent="dark"
              image={EQUIPMENT[1].secondaryImage}
            />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 md:py-32 bg-white" aria-labelledby="services-heading">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader id="services-heading" eyebrow="More than rentals" title="Full equipment support, start to finish." />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-14">
            {[
              { icon: Truck, t: 'Equipment rental', d: 'Daily, weekly and monthly hire.' },
              { icon: ShoppingBag, t: 'Used equipment sales', d: 'Inspected before we list them.' },
              { icon: Tag, t: 'Purchase support', d: 'We source the right unit for your job.' },
              { icon: ShieldCheck, t: 'Equipment consultation', d: 'Practical advice, no upsell.' },
              { icon: Wrench, t: 'Service and repair', d: 'On-site and workshop both.' },
              { icon: Repeat, t: 'Long-term rentals', d: 'Project-length contracts that stick.' },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-2xl bg-neutral-50 hover:bg-white border border-transparent hover:border-black/5 hover:shadow-md transition p-6">
                <div className="w-10 h-10 rounded-xl bg-neutral-900 text-white flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden />
                </div>
                <h3 className="text-base font-semibold text-neutral-900">{t}</h3>
                <p className="text-sm text-neutral-600 mt-1">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 md:py-32 bg-neutral-950 text-white relative overflow-hidden" aria-labelledby="why-heading">
        <div className="absolute inset-0 opacity-30" style={{ background: 'radial-gradient(circle at 20% 30%, rgba(249,115,22,0.25), transparent 50%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.08), transparent 50%)' }} aria-hidden />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow text-orange-400">Why teams pick us</p>
            <h2 id="why-heading" className="headline text-4xl md:text-6xl mt-4">Practical. Reliable. <span className="text-orange-400">Always picking up the phone.</span></h2>
            <p className="mt-5 text-lg text-neutral-300 max-w-2xl">Real support from people who have actually been on construction sites.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-14">
            {[
              { icon: Clock, t: 'Daily and monthly rentals', d: 'Pay only for the days you need.' },
              { icon: ShieldCheck, t: 'Inspected before dispatch', d: 'Every machine checked before it ships.' },
              { icon: Wrench, t: 'Real site experience', d: 'We have run the same machines on real jobs.' },
              { icon: Zap, t: 'Same-day quote response', d: 'Most quotes go out the same working day.' },
              { icon: MapPin, t: 'Local contractor support', d: 'Built around how work runs in your region.' },
              { icon: Sparkles, t: 'Rent, buy and sell in one place', d: 'One contact for the whole equipment cycle.' },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="group rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 p-6 transition">
                <div className="w-10 h-10 rounded-xl bg-orange-500/90 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition">
                  <Icon className="w-5 h-5" aria-hidden />
                </div>
                <h3 className="text-base font-semibold">{t}</h3>
                <p className="text-sm text-neutral-400 mt-1">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-24 md:py-32 bg-white" aria-labelledby="industries-heading">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader id="industries-heading" eyebrow="Industries served" title="Trusted across the construction landscape." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-14">
            {INDUSTRIES.map((ind) => (
              <div key={ind} className="group rounded-2xl bg-neutral-50 hover:bg-neutral-900 hover:text-white border border-black/5 p-6 transition cursor-default">
                <p className="text-sm font-medium text-neutral-900 group-hover:text-white">{ind}</p>
                <ArrowRight className="w-4 h-4 mt-3 text-neutral-400 group-hover:text-orange-400 transition" aria-hidden />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-24 md:py-32 bg-neutral-50" aria-labelledby="gallery-heading">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader id="gallery-heading" eyebrow="Equipment showcase" title="The fleet, up close." sub="Real photos of every machine in our rental and sale inventory." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-14">
            {GALLERY.map((g, i) => (
              <motion.button
                type="button"
                onClick={() => openLightbox(g.src, `${g.title} ${g.category} on rent from GEM Earthmovers and Rentals`, {
                  title: g.title,
                  category: g.category,
                  description: g.description || '',
                  features: g.features || []
                })}
                key={`${g.title}-${i}`}
                aria-label={`View larger image of ${g.title} ${g.category}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-neutral-50 to-neutral-200 shadow-sm hover:shadow-xl transition-all duration-500 cursor-zoom-in"
              >
                <img
                  src={g.src}
                  alt={`${g.title} ${g.category.toLowerCase()} on rent from GEM Earthmovers and Rentals`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-neutral-900 flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition">
                  <Expand className="w-4 h-4" aria-hidden />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500 text-left">
                  <p className="text-[10px] uppercase tracking-widest text-orange-400 font-semibold opacity-0 group-hover:opacity-100 transition">{g.category}</p>
                  <h3 className="text-base font-semibold text-white opacity-0 group-hover:opacity-100 transition delay-75">{g.title}</h3>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE FORM */}
      <section id="quote" className="py-24 md:py-32 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <SectionHeader id="quote-heading" eyebrow="Quote request" title="Tell us about your site." sub="Most quotes go out the same working day." />
          <div className="mt-14">
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 md:py-32 bg-neutral-50" aria-labelledby="contact-heading">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="eyebrow text-orange-600">Contact</p>
            <h2 id="contact-heading" className="headline text-4xl md:text-5xl mt-4 text-neutral-900">Talk to a person, not a form.</h2>
            <p className="mt-5 text-lg text-neutral-600 max-w-md">
              Call us, message us on WhatsApp, or drop by the yard. We pick up.
            </p>

            <div className="mt-8 space-y-4">
              <ContactRow icon={Phone} label="Phone (main)" value={BUSINESS.phone} href={`tel:${BUSINESS.phone.replace(/\s/g,'')}`} />
              <ContactRow icon={Phone} label="Phone" value={BUSINESS.phoneAlt} href={`tel:${BUSINESS.phoneAlt.replace(/\s/g,'')}`} />
              <ContactRow icon={Phone} label="Phone" value={BUSINESS.phoneAlt2} href={`tel:${BUSINESS.phoneAlt2.replace(/\s/g,'')}`} />
              <ContactRow icon={MessageCircle} label="WhatsApp" value={BUSINESS.phone} href={`https://wa.me/${BUSINESS.whatsapp}`} />
              <ContactRow icon={Mail} label="Email" value={BUSINESS.email} href={`mailto:${BUSINESS.email}`} />
              <ContactRow icon={MapPin} label="Address" value={BUSINESS.address} href={`https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.address)}`} />
              <ContactRow icon={Clock} label="Hours" value={BUSINESS.hours} />
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden bg-neutral-200 aspect-square lg:aspect-auto lg:h-full min-h-[400px] relative">
            <iframe
              title="GEM Earthmovers and Rentals service area map"
              src="https://www.google.com/maps?q=Budwel+Rajendra+Nagar+RangaReddy+500030+India&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

function SectionHeader({ id, eyebrow, title, sub }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-3xl"
    >
      {eyebrow && <p className="eyebrow text-orange-600">{eyebrow}</p>}
      <h2 id={id} className="headline text-4xl md:text-5xl lg:text-6xl mt-4 text-neutral-900">{title}</h2>
      {sub && <p className="mt-5 text-lg text-neutral-600 max-w-2xl leading-relaxed">{sub}</p>}
    </motion.div>
  )
}

function EquipmentCard({ eq, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col rounded-3xl overflow-hidden bg-neutral-50 hover:bg-white border border-transparent hover:border-black/5 hover:shadow-xl transition-all duration-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-neutral-100 to-neutral-200">
        <img
          src={eq.image}
          alt={`${eq.name} on rent from GEM Earthmovers and Rentals`}
          className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 flex gap-1.5">
          {eq.daily && <Badge>Daily</Badge>}
          {eq.monthly && <Badge>Monthly</Badge>}
        </div>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <p className="text-[11px] uppercase tracking-widest text-orange-600 font-semibold">{eq.tagline}</p>
        <h3 className="text-xl font-semibold text-neutral-900 mt-2 tracking-tight">{eq.name}</h3>
        <p className="text-sm text-neutral-600 mt-2 leading-relaxed flex-1">{eq.description}</p>
        <Link
          href={`/contact?equipment=${encodeURIComponent(eq.name)}`}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 group-hover:text-orange-600 transition"
        >
          Request Quote <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
        </Link>
      </div>
    </motion.div>
  )
}

function Badge({ children }) {
  return (
    <span className="text-[10px] font-semibold uppercase tracking-wider bg-white/95 backdrop-blur text-neutral-900 rounded-full px-2.5 py-1 shadow-sm">
      {children}
    </span>
  )
}

function BigCard({ icon, title, desc, cta, href, accent, image }) {
  const isDark = accent === 'dark'
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-3xl overflow-hidden p-8 md:p-10 min-h-[420px] flex flex-col justify-between ${isDark ? 'bg-neutral-900 text-white' : 'bg-white text-neutral-900'} shadow-sm hover:shadow-xl transition-all duration-500 border border-black/5`}
    >
      <div className="relative z-10">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isDark ? 'bg-orange-500 text-white' : 'bg-neutral-900 text-white'}`}>
          {icon}
        </div>
        <h3 className="headline text-3xl md:text-4xl mt-6">{title}</h3>
        <p className={`mt-4 text-base max-w-md ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>{desc}</p>
      </div>
      <div className="relative z-10 mt-8">
        <Link href={href} className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition hover:scale-[1.02] ${isDark ? 'bg-white text-neutral-900 hover:bg-neutral-100' : 'bg-neutral-900 text-white hover:bg-black'}`}>
          {cta} <ArrowRight className="w-4 h-4" aria-hidden />
        </Link>
      </div>
      {image && (
        <img
          src={image}
          alt=""
          role="presentation"
          aria-hidden="true"
          loading="lazy"
          className="absolute -right-10 -bottom-10 w-72 h-72 object-cover rounded-3xl opacity-20 pointer-events-none"
        />
      )}
    </motion.div>
  )
}

function ContactRow({ icon: Icon, label, value, href }) {
  const inner = (
    <div className="flex items-start gap-4 group">
      <div className="w-10 h-10 rounded-xl bg-white border border-black/5 flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4 text-orange-600" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-widest text-neutral-500 font-semibold">{label}</div>
        <div className="text-base text-neutral-900 font-medium mt-0.5 group-hover:text-orange-600 transition">{value}</div>
      </div>
    </div>
  )
  return href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{inner}</a> : inner
}
