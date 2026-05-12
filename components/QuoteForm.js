'use client'

import { useState } from 'react'
import { Loader2, CheckCircle2, MessageCircle } from 'lucide-react'
import { BUSINESS, EQUIPMENT } from '@/lib/equipment'

export default function QuoteForm({ defaultEquipment = '', compact = false }) {
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    equipment: defaultEquipment,
    rentalType: 'Daily',
    startDate: '',
    message: ''
  })

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) throw new Error('Submission failed')
      setSuccess(true)
      setForm({ name: '', phone: '', email: '', city: '', equipment: '', rentalType: 'Daily', startDate: '', message: '' })
    } catch (err) {
      setError('Could not submit. Please call ' + BUSINESS.phone)
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="rounded-3xl bg-white border border-black/5 shadow-sm p-10 text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 flex items-center justify-center mb-4">
          <CheckCircle2 className="w-7 h-7 text-emerald-600" />
        </div>
        <h3 className="text-2xl font-semibold tracking-tight text-neutral-900">Quote request received.</h3>
        <p className="text-neutral-600 mt-2 max-w-md mx-auto">
          Our team will reach out within a few working hours. For an immediate response,
          message us on WhatsApp.
        </p>
        <div className="flex items-center justify-center gap-3 mt-6">
          <a
            href={`https://wa.me/${BUSINESS.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-5 py-2.5 text-sm font-medium"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp now
          </a>
          <button
            onClick={() => setSuccess(false)}
            className="text-sm text-neutral-700 hover:text-neutral-900 underline underline-offset-4"
          >
            Send another
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={submit}
      className={`rounded-3xl bg-white border border-black/5 shadow-sm ${compact ? 'p-6' : 'p-8 md:p-10'}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Full Name" required>
          <input value={form.name} onChange={update('name')} required className="input" placeholder="e.g. Ramesh Patel" />
        </Field>
        <Field label="Phone Number" required>
          <input value={form.phone} onChange={update('phone')} required type="tel" className="input" placeholder="+91 98765 43210" />
        </Field>
        <Field label="Email">
          <input value={form.email} onChange={update('email')} type="email" className="input" placeholder="you@company.com" />
        </Field>
        <Field label="Location / City" required>
          <input value={form.city} onChange={update('city')} required className="input" placeholder="Mumbai" />
        </Field>
        <Field label="Equipment Needed">
          <select value={form.equipment} onChange={update('equipment')} className="input">
            <option value="">Select equipment</option>
            {EQUIPMENT.map((e) => (
              <option key={e.id} value={e.name}>{e.name}</option>
            ))}
            <option value="Other">Other / Not sure</option>
          </select>
        </Field>
        <Field label="Rental Type">
          <select value={form.rentalType} onChange={update('rentalType')} className="input">
            <option>Daily</option>
            <option>Monthly</option>
            <option>Buy</option>
            <option>Sell</option>
            <option>Service</option>
          </select>
        </Field>
        <Field label="Project Start Date">
          <input value={form.startDate} onChange={update('startDate')} type="date" className="input" />
        </Field>
        <Field label="Message" full>
          <textarea value={form.message} onChange={update('message')} rows={4} className="input resize-none" placeholder="Tell us about your project, site location, duration..." />
        </Field>
      </div>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-black text-white font-medium rounded-full px-7 py-3 text-sm disabled:opacity-60"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          Request a Quote
        </button>
        <a
          href={`https://wa.me/${BUSINESS.whatsapp}?text=Hi%20${encodeURIComponent(BUSINESS.shortName)}%2C%20I'd%20like%20a%20rental%20quote.`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-full px-7 py-3 text-sm"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
      </div>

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
      `}</style>
    </form>
  )
}

function Field({ label, children, required, full }) {
  return (
    <label className={`flex flex-col gap-1.5 ${full ? 'md:col-span-2' : ''}`}>
      <span className="text-xs font-medium text-neutral-700 ml-1">
        {label} {required && <span className="text-orange-500">*</span>}
      </span>
      {children}
    </label>
  )
}
