'use client'

import { useState, useId } from 'react'
import { Loader2, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react'
import { BUSINESS, EQUIPMENT } from '@/lib/equipment'

const PHONE_PATTERN = /^[+0-9\s\-()]{7,}$/

export default function QuoteForm({ defaultEquipment = '', compact = false }) {
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [touched, setTouched] = useState({})
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    equipment: defaultEquipment,
    rentalType: 'Daily',
    startDate: '',
    message: '',
    website: '' // honeypot
  })

  const errorId = useId()

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const onBlur = (k) => () => setTouched((t) => ({ ...t, [k]: true }))

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Please enter your name.'
    if (!form.phone.trim()) errs.phone = 'Please enter a phone number we can reach.'
    else if (!PHONE_PATTERN.test(form.phone.trim())) errs.phone = 'Phone number looks off. Please check.'
    if (!form.city.trim()) errs.city = 'Please tell us your city or site location.'
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = 'Email looks off. Please check.'
    }
    return errs
  }

  const errors = validate()

  const submit = async (e) => {
    e.preventDefault()
    setTouched({ name: true, phone: true, city: true, email: true })

    // Honeypot: silently succeed without doing anything.
    if (form.website) {
      setSuccess(true)
      return
    }

    if (Object.keys(errors).length > 0) {
      setError('Please fix the highlighted fields and try again.')
      return
    }

    setError('')
    setSubmitting(true)
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'website' })
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data?.error || 'Submission failed')
      }
      setSuccess(true)
      setForm({
        name: '', phone: '', email: '', city: '', equipment: '',
        rentalType: 'Daily', startDate: '', message: '', website: ''
      })
      setTouched({})
    } catch (err) {
      setError(`Could not submit right now. Please call ${BUSINESS.phone} or message us on WhatsApp.`)
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl bg-white border border-black/5 shadow-sm p-10 text-center"
      >
        <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 flex items-center justify-center mb-4">
          <CheckCircle2 className="w-7 h-7 text-emerald-600" aria-hidden />
        </div>
        <h3 className="text-2xl font-semibold tracking-tight text-neutral-900">Quote request received.</h3>
        <p className="text-neutral-600 mt-2 max-w-md mx-auto">
          Our team will reach out within a few working hours. For an immediate response, message us on WhatsApp.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
          <a
            href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi ${BUSINESS.shortName}, I just submitted a quote request.`)}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-5 py-2.5 text-sm font-medium transition hover:scale-[1.03] active:scale-[0.98]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden /> WhatsApp now
          </a>
          <button
            type="button"
            onClick={() => setSuccess(false)}
            className="text-sm text-neutral-700 hover:text-neutral-900 underline underline-offset-4"
          >
            Send another
          </button>
        </div>
      </div>
    )
  }

  const showErr = (k) => touched[k] && errors[k]

  return (
    <form
      onSubmit={submit}
      noValidate
      aria-describedby={error ? errorId : undefined}
      className={`rounded-3xl bg-white border border-black/5 shadow-sm ${compact ? 'p-6' : 'p-8 md:p-10'}`}
    >
      {/* Honeypot field. Real users will not see or fill this. */}
      <div className="absolute -left-[10000px] top-auto w-px h-px overflow-hidden" aria-hidden>
        <label htmlFor="quote-website">Leave this field empty</label>
        <input
          id="quote-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={update('website')}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Full name" required error={showErr('name') && errors.name}>
          <input
            value={form.name}
            onChange={update('name')}
            onBlur={onBlur('name')}
            required
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!showErr('name')}
            className="input"
            placeholder="Your name"
          />
        </Field>
        <Field label="Phone number" required error={showErr('phone') && errors.phone}>
          <input
            value={form.phone}
            onChange={update('phone')}
            onBlur={onBlur('phone')}
            required
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            aria-required="true"
            aria-invalid={!!showErr('phone')}
            pattern="[+0-9\s\-()]{7,}"
            className="input"
            placeholder="+91 98765 43210"
          />
        </Field>
        <Field label="Email" error={showErr('email') && errors.email}>
          <input
            value={form.email}
            onChange={update('email')}
            onBlur={onBlur('email')}
            type="email"
            autoComplete="email"
            inputMode="email"
            aria-invalid={!!showErr('email')}
            className="input"
            placeholder="you@company.com"
          />
        </Field>
        <Field label="Location or city" required error={showErr('city') && errors.city}>
          <input
            value={form.city}
            onChange={update('city')}
            onBlur={onBlur('city')}
            required
            autoComplete="address-level2"
            aria-required="true"
            aria-invalid={!!showErr('city')}
            className="input"
            placeholder="Hyderabad"
          />
        </Field>
        <Field label="Equipment needed">
          <select
            value={form.equipment}
            onChange={update('equipment')}
            className="input"
          >
            <option value="">Select equipment</option>
            {EQUIPMENT.map((e) => (
              <option key={e.id} value={e.name}>{e.name}</option>
            ))}
            <option value="Other">Other or not sure</option>
          </select>
        </Field>
        <Field label="Rental type">
          <select value={form.rentalType} onChange={update('rentalType')} className="input">
            <option>Daily</option>
            <option>Monthly</option>
            <option>Long-term</option>
            <option>Buy</option>
            <option>Sell</option>
            <option>Service</option>
          </select>
        </Field>
        <Field label="Project start date">
          <input
            value={form.startDate}
            onChange={update('startDate')}
            type="date"
            min={new Date().toISOString().slice(0, 10)}
            className="input"
          />
        </Field>
        <Field label="Message" full>
          <textarea
            value={form.message}
            onChange={update('message')}
            rows={4}
            className="input resize-none"
            placeholder="Tell us about your site, location and duration."
          />
        </Field>
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-4 flex items-start gap-2 text-sm text-red-600"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-black text-white font-medium rounded-full px-7 py-3 text-sm disabled:opacity-60 transition hover:scale-[1.03] active:scale-[0.98]"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />}
          Request a quote
        </button>
        <a
          href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi ${BUSINESS.shortName}, I would like a rental quote.`)}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-full px-7 py-3 text-sm transition hover:scale-[1.03] active:scale-[0.98]"
        >
          <MessageCircle className="w-4 h-4" aria-hidden /> WhatsApp
        </a>
      </div>

      <p className="mt-4 text-xs text-neutral-500">
        By submitting this form you agree to be contacted by GEM Earthmovers & Rentals about your enquiry. We do not share your details.
      </p>

      <style jsx>{`
        .input {
          width: 100%;
          background: #f5f5f7;
          border: 1px solid transparent;
          border-radius: 12px;
          padding: 12px 14px;
          font-size: 14px;
          color: #111;
          transition: all 0.2s;
          outline: none;
        }
        .input:focus {
          background: #fff;
          border-color: #111;
          box-shadow: 0 0 0 4px rgba(0,0,0,0.06);
        }
        .input[aria-invalid='true'] {
          border-color: #dc2626;
          background: #fef2f2;
        }
      `}</style>
    </form>
  )
}

function Field({ label, children, required, full, error }) {
  return (
    <label className={`flex flex-col gap-1.5 ${full ? 'md:col-span-2' : ''}`}>
      <span className="text-xs font-medium text-neutral-700 ml-1">
        {label} {required && <span className="text-orange-500" aria-hidden>*</span>}
      </span>
      {children}
      {error && (
        <span role="alert" className="text-xs text-red-600 ml-1 mt-0.5">
          {error}
        </span>
      )}
    </label>
  )
}
