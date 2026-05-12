'use client'

import { Phone, MessageCircle } from 'lucide-react'
import { BUSINESS } from '@/lib/equipment'

export default function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={`https://wa.me/${BUSINESS.whatsapp}?text=Hi%20${encodeURIComponent(BUSINESS.shortName)}%2C%20I'd%20like%20a%20rental%20quote.`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 transition hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
      <a
        href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`}
        aria-label="Call"
        className="w-12 h-12 rounded-full bg-neutral-900 hover:bg-black text-white flex items-center justify-center shadow-lg shadow-neutral-900/30 transition hover:scale-105"
      >
        <Phone className="w-5 h-5" />
      </a>
    </div>
  )
}
