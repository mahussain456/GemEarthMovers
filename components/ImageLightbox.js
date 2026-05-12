'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { X, Check, MessageCircle, ArrowRight } from 'lucide-react'
import { BUSINESS } from '@/lib/equipment'

export default function ImageLightbox({
  open,
  src,
  alt,
  caption,
  title,
  category,
  description,
  features = [],
  onClose
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const hasDetails = title || description || (features && features.length > 0)
  const equipmentName = title || caption || alt

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt || title || 'Equipment image'}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 md:p-8 animate-[fadeIn_0.25s_ease-out] overflow-y-auto"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="fixed top-4 right-4 md:top-6 md:right-6 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition backdrop-blur-md"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-6xl my-auto ${hasDetails ? 'grid lg:grid-cols-5 gap-6 items-stretch' : 'flex justify-center'}`}
      >
        {/* Image side */}
        <div className={`${hasDetails ? 'lg:col-span-3' : ''} flex items-center justify-center`}>
          <img
            src={src}
            alt={alt || equipmentName}
            className="max-w-full max-h-[60vh] lg:max-h-[80vh] w-auto h-auto object-contain rounded-2xl shadow-2xl bg-white/5"
          />
        </div>

        {/* Details panel */}
        {hasDetails && (
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 md:p-8 flex flex-col text-neutral-900 max-h-[80vh] overflow-y-auto">
            {category && (
              <p className="text-[11px] uppercase tracking-widest text-orange-600 font-semibold">
                {category}
              </p>
            )}
            {title && (
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mt-2 leading-tight">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-sm md:text-base text-neutral-600 mt-4 leading-relaxed">
                {description}
              </p>
            )}

            {features.length > 0 && (
              <div className="mt-6">
                <p className="text-[11px] uppercase tracking-widest text-neutral-500 font-semibold mb-3">
                  Key Features
                </p>
                <ul className="space-y-2">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-neutral-800">
                      <Check className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-2.5">
              <Link
                href={`/contact?equipment=${encodeURIComponent(title || '')}`}
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-black text-white rounded-full px-5 py-2.5 text-sm font-medium transition"
              >
                Request Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}?text=Hi%20GEM%2C%20I'd%20like%20info%20about%20${encodeURIComponent(title || equipmentName || '')}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-5 py-2.5 text-sm font-medium transition"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* Fallback caption when no details */}
        {!hasDetails && caption && (
          <p className="absolute -bottom-10 left-0 right-0 text-sm md:text-base text-white/80 text-center">
            {caption}
          </p>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
