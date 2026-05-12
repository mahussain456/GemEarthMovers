'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { BUSINESS } from '@/lib/equipment'

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/rentals', label: 'Rentals' },
  { href: '/buy', label: 'Buy' },
  { href: '/sell', label: 'Sell' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-white/80 backdrop-blur-xl border-b border-black/5'
          : 'bg-white/60 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-sm shadow-sm group-hover:shadow-md transition">
            G
          </div>
          <span className="font-semibold tracking-tight text-[15px] text-neutral-900">
            {BUSINESS.shortName}
            <span className="text-neutral-500 font-normal hidden sm:inline"> · Earthmovers & Rentals</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`px-3 py-1.5 text-[13px] rounded-full transition ${
                pathname === n.href
                  ? 'text-neutral-900 font-medium'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`}
            className="hidden md:inline-flex items-center gap-1.5 text-[13px] text-neutral-700 hover:text-neutral-900 px-3 py-1.5"
          >
            <Phone className="w-3.5 h-3.5" />
            {BUSINESS.phone}
          </a>
          <Link
            href="/contact"
            className="hidden md:inline-flex bg-neutral-900 hover:bg-black text-white text-[13px] font-medium rounded-full px-4 py-1.5 transition"
          >
            Get Quote
          </Link>
          <button
            className="lg:hidden p-2 -mr-2 text-neutral-900"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-black/5 bg-white/95 backdrop-blur-xl">
          <nav className="max-w-7xl mx-auto px-6 py-3 flex flex-col">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`py-3 text-[15px] border-b border-black/5 last:border-0 ${
                  pathname === n.href ? 'text-neutral-900 font-semibold' : 'text-neutral-700'
                }`}
              >
                {n.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 mb-2 bg-neutral-900 text-white text-center rounded-full py-2.5 text-[14px] font-medium"
            >
              Get Rental Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
