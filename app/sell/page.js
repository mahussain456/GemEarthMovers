'use client'

import { useState } from 'react'
import { CheckCircle2, Loader2, MessageCircle, AlertCircle } from 'lucide-react'
import { BUSINESS } from '@/lib/equipment'

export default function SellPage() {
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    equipmentDetails: '',
    year: '',
    condition: 'Good',
    expectedPrice: '',
    message: ''
  })
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const res = await fetch('/api/sell', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) throw new Error('Submission failed')
      setSuccess(true)
    } catch {
      setError(`Could not submit. Please call ${BUSINESS.phone} or message us on WhatsApp.`)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <section className="pt-16 pb-12 bg-gradient-to-b from-neutral-50 to-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <p className="eyebrow text-orange-600">Sell equipment</p>
          <h1 className="headline text-5xl md:text-6xl mt-4">Sell to a trusted network.</h1>
          <p className="mt-6 text-lg text-neutral-600 max-w-2xl mx-auto">
            Sell your used construction equipment through a local network of buyers and contractors. We will get back to you with next steps.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          {success ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-3xl bg-white border border-black/5 shadow-sm p-10 text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-7 h-7 text-emerald-600" aria-hidden />
              </div>
              <h2 className="text-2xl font-semibold tracking-tight">Details received.</h2>
              <p className="text-neutral-600 mt-2">
                Our team will get in touch shortly. For a faster response, message us on WhatsApp.
              </p>
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}?text=Hi%20${encodeURIComponent(BUSINESS.shortName)}%2C%20I%20just%20submitted%20equipment%20details%20on%20your%20website.`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-5 py-2.5 text-sm font-medium transition hover:scale-[1.03] active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden /> WhatsApp now
              </a>
            </div>
          ) : (
            <form
              onSubmit={submit}
              noValidate
              aria-labelledby="sell-form-heading"
              className="rounded-3xl bg-white border border-black/5 shadow-sm p-8 md:p-10"
            >
              <h2 id="sell-form-heading" className="text-2xl font-semibold mb-6">Submit equipment details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Full name" required>
                  <input
                    className="input"
                    required
                    value={form.name}
                    onChange={upd('name')}
                    autoComplete="name"
                    aria-required="true"
                  />
                </Field>
                <Field label="Phone" required>
                  <input
                    className="input"
                    required
                    type="tel"
                    value={form.phone}
                    onChange={upd('phone')}
                    autoComplete="tel"
                    inputMode="tel"
                    pattern="[\+0-9\s\-]{7,}"
                    aria-required="true"
                  />
                </Field>
                <Field label="Email">
                  <input
                    className="input"
                    type="email"
                    value={form.email}
                    onChange={upd('email')}
                    autoComplete="email"
                    inputMode="email"
                  />
                </Field>
                <Field label="City or location">
                  <input
                    className="input"
                    value={form.city}
                    onChange={upd('city')}
                    autoComplete="address-level2"
                  />
                </Field>
                <Field label="Equipment type or model" full>
                  <input
                    className="input"
                    placeholder="e.g. Bobcat S570, CASE 450DX"
                    value={form.equipmentDetails}
                    onChange={upd('equipmentDetails')}
                  />
                </Field>
                <Field label="Year of manufacture">
                  <input
                    className="input"
                    type="number"
                    min="1980"
                    max="2030"
                    placeholder="2019"
                    value={form.year}
                    onChange={upd('year')}
                  />
                </Field>
                <Field label="Condition">
                  <select className="input" value={form.condition} onChange={upd('condition')}>
                    <option>Excellent</option>
                    <option>Good</option>
                    <option>Fair</option>
                    <option>Needs repair</option>
                  </select>
                </Field>
                <Field label="Expected price (INR)" full>
                  <input
                    className="input"
                    placeholder="e.g. 8,50,000"
                    value={form.expectedPrice}
                    onChange={upd('expectedPrice')}
                  />
                </Field>
                <Field label="Additional details" full>
                  <textarea
                    rows={4}
                    className="input resize-none"
                    placeholder="Hours used, attachments, service history"
                    value={form.message}
                    onChange={upd('message')}
                  />
                </Field>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 flex items-start gap-2 text-sm text-red-600"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex items-center gap-2 bg-neutral-900 hover:bg-black text-white font-medium rounded-full px-7 py-3 text-sm disabled:opacity-60 transition hover:scale-[1.03] active:scale-[0.98]"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />}
                Submit equipment details
              </button>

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
          )}
        </div>
      </section>
    </div>
  )
}

function Field({ label, children, required, full }) {
  return (
    <label className={`flex flex-col gap-1.5 ${full ? 'md:col-span-2' : ''}`}>
      <span className="text-xs font-medium text-neutral-700 ml-1">
        {label} {required && <span className="text-orange-500" aria-hidden>*</span>}
      </span>
      {children}
    </label>
  )
}
