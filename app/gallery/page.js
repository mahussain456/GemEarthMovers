'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Expand } from 'lucide-react'
import { GALLERY } from '@/lib/equipment'
import ImageLightbox from '@/components/ImageLightbox'

export default function GalleryPage() {
  const categories = useMemo(() => {
    const set = new Set(GALLERY.map((g) => g.category))
    return ['All', ...Array.from(set)]
  }, [])

  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState({
    open: false,
    src: '',
    alt: '',
    title: '',
    category: '',
    description: '',
    features: []
  })

  const items = filter === 'All' ? GALLERY : GALLERY.filter((g) => g.category === filter)

  return (
    <div>
      <ImageLightbox
        open={lightbox.open}
        src={lightbox.src}
        alt={lightbox.alt}
        title={lightbox.title}
        category={lightbox.category}
        description={lightbox.description}
        features={lightbox.features}
        onClose={() => setLightbox((s) => ({ ...s, open: false }))}
      />

      <section className="pt-16 pb-10 bg-gradient-to-b from-neutral-50 to-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <p className="eyebrow text-orange-600">Equipment gallery</p>
          <h1 className="headline text-5xl md:text-6xl lg:text-7xl mt-4 text-neutral-900">
            The fleet, up close.
          </h1>
          <p className="mt-6 text-lg text-neutral-600 max-w-2xl mx-auto">
            Real photos of every machine in our rental and sales inventory. Click any image for a closer look and full specs.
          </p>
        </div>
      </section>

      <section
        className="sticky top-20 z-30 bg-white/80 backdrop-blur-xl border-y border-black/5"
        aria-label="Filter equipment gallery by category"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max" role="tablist">
            {categories.map((c) => {
              const count = c === 'All' ? GALLERY.length : GALLERY.filter((g) => g.category === c).length
              const active = filter === c
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(c)}
                  className={`shrink-0 px-4 py-1.5 rounded-full text-[13px] font-medium transition ${
                    active
                      ? 'bg-neutral-900 text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {c}
                  <span className={`ml-1.5 text-[11px] ${active ? 'text-white/70' : 'text-neutral-500'}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {items.map((g, i) => {
              const alt = `${g.title} ${g.category.toLowerCase()} on rent from GEM Earthmovers and Rentals`
              return (
                <motion.button
                  type="button"
                  key={`${g.title}-${i}`}
                  onClick={() =>
                    setLightbox({
                      open: true,
                      src: g.src,
                      alt,
                      title: g.title,
                      category: g.category,
                      description: g.description || '',
                      features: g.features || []
                    })
                  }
                  aria-label={`View larger image of ${g.title} ${g.category}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: (i % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-neutral-50 to-neutral-200 shadow-sm hover:shadow-xl transition-all duration-500 cursor-zoom-in"
                >
                  <img
                    src={g.src}
                    alt={alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-neutral-900 flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition">
                    <Expand className="w-4 h-4" aria-hidden />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500 text-left">
                    <p className="text-[10px] uppercase tracking-widest text-orange-400 font-semibold opacity-0 group-hover:opacity-100 transition">
                      {g.category}
                    </p>
                    <h2 className="text-base font-semibold text-white opacity-0 group-hover:opacity-100 transition delay-75">
                      {g.title}
                    </h2>
                  </div>
                </motion.button>
              )
            })}
          </motion.div>

          {items.length === 0 && (
            <p className="text-center text-neutral-500 py-20">No images in this category yet.</p>
          )}
        </div>
      </section>
    </div>
  )
}
