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
  { href: '/gallery', label: 'Gallery' },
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

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-white/85 backdrop-blur-2xl backdrop-saturate-150 border-b border-black/[0.06]'
          : 'bg-white/60 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group shrink-0" onClick={() => setOpen(false)}>
          <img
            src={BUSINESS.logo}
            alt={BUSINESS.name}
            className="h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="sr-only">{BUSINESS.name}</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-0.5">
          {NAV.map((n) => {
            const active = pathname === n.href
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`relative px-3.5 py-1.5 text-[13px] rounded-full transition-colors duration-200 ${
                  active
                    ? 'text-neutral-900 font-medium'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {n.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent" />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`}
            className="hidden md:inline-flex items-center gap-1.5 text-[13px] text-neutral-700 hover:text-neutral-900 px-3 py-1.5 transition"
          >
            <Phone className="w-3.5 h-3.5" />
            {BUSINESS.phone}
          </a>
          <Link
            href="/contact"
            className="hidden md:inline-flex bg-neutral-900 hover:bg-black text-white text-[13px] font-medium rounded-full px-4 py-1.5 transition hover:scale-[1.03] active:scale-[0.98]"
          >
            Get Quote
          </Link>
          <button
            className="lg:hidden p-2 -mr-2 text-neutral-900"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-black/[0.06] bg-white/95 backdrop-blur-xl animate-[fadeIn_0.18s_ease-out]">
          <nav className="max-w-7xl mx-auto px-6 py-3 flex flex-col">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`py-3 text-[15px] border-b border-black/[0.05] last:border-0 transition ${
                  pathname === n.href ? 'text-neutral-900 font-semibold' : 'text-neutral-700 hover:text-neutral-900'
                }`}
              >
                {n.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 mb-2 bg-neutral-900 hover:bg-black text-white text-center rounded-full py-2.5 text-[14px] font-medium transition"
            >
              Get Rental Quote
            </Link>
          </nav>
          <style jsx>{`
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(-4px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>
        </div>
      )}
    </header>
  )
}
