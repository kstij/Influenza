'use client';
import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

function ContactFormContent() {
  const searchParams = useSearchParams();
  const initialIntent = searchParams.get('intent') === 'campaign' ? 'Launch a campaign' : 'Book a strategy call';

  const [intent, setIntent] = useState(initialIntent);
  const [budget, setBudget] = useState('$25k – $75k / quarter');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brand, setBrand] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="max-w-[1440px] mx-auto w-full px-5 md:px-10 pt-10 md:pt-16 pb-20">
      <div className="max-w-[54rem] mx-auto">
        <span className="inline-flex items-center text-[11px] font-semibold uppercase tracking-[0.18em] text-link-green mb-4">
          Partner with Kora
        </span>
        <h1
          className="text-[2.25rem] md:text-[3.25rem] lg:text-[4rem] font-light leading-[0.98] tracking-[-0.02em] text-onyx-black"
          style={{ fontFamily: "'Martina Plantijn', Georgia, serif" }}
        >
          Let&apos;s build your next creator campaign
        </h1>
        <p className="text-grey-800 text-base md:text-lg mt-5 max-w-[38rem] leading-[1.5]">
          Tell us about your brand, target launch window, and goals. We&apos;ll send a tailored creator roster concept
          and campaign roadmap within 48 hours.
        </p>

        <div className="mt-10 rounded-xl border border-grey-500 bg-white p-6 md:p-10">
          {submitted ? (
            <div className="rounded-xl bg-pistachio-green p-8 text-onyx-black">
              <h2
                className="text-[1.75rem] md:text-[2.25rem] font-light tracking-[-0.02em]"
                style={{ fontFamily: "'Martina Plantijn', Georgia, serif" }}
              >
                Brief received, {name || 'partner'}.
              </h2>
              <p className="text-grey-900/80 mt-3 leading-[1.6]">
                A Kora Strategist will reach out to <span className="font-medium text-onyx-black">{email}</span> within
                one business day with available times and an initial creator casting sample for{' '}
                <span className="font-medium text-onyx-black">{brand || 'your brand'}</span>.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 inline-flex items-center justify-center px-4 py-2 rounded-lg bg-onyx-black text-white text-sm cursor-pointer hover:opacity-90"
              >
                Submit another brief
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-grey-700 mb-2">How can we help?</label>
                <div className="flex flex-wrap gap-2">
                  {['Book a strategy call', 'Launch a campaign', 'Paid social & whitelisting', 'Creator seeding'].map(
                    (opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setIntent(opt)}
                        className={`px-3.5 py-2 rounded-lg text-sm border transition-colors cursor-pointer ${
                          intent === opt
                            ? 'bg-onyx-black text-white border-onyx-black'
                            : 'bg-grey-400 text-onyx-black border-grey-400 hover:bg-grey-450'
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm text-grey-900 mb-1.5">
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Taylor"
                    className="w-full rounded-lg border border-grey-500 px-3.5 py-2.5 text-sm outline-none focus:border-onyx-black"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm text-grey-900 mb-1.5">
                    Work email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@brand.com"
                    className="w-full rounded-lg border border-grey-500 px-3.5 py-2.5 text-sm outline-none focus:border-onyx-black"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-brand" className="block text-sm text-grey-900 mb-1.5">
                    Brand / Website
                  </label>
                  <input
                    id="contact-brand"
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="acme-skincare.com"
                    className="w-full rounded-lg border border-grey-500 px-3.5 py-2.5 text-sm outline-none focus:border-onyx-black"
                  />
                </div>
                <div>
                  <label htmlFor="contact-budget" className="block text-sm text-grey-900 mb-1.5">
                    Quarterly creator budget
                  </label>
                  <select
                    id="contact-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full rounded-lg border border-grey-500 px-3.5 py-2.5 text-sm outline-none focus:border-onyx-black bg-white"
                  >
                    <option>$15k – $25k / quarter</option>
                    <option>$25k – $75k / quarter</option>
                    <option>$75k – $200k / quarter</option>
                    <option>$200k+ / enterprise</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-notes" className="block text-sm text-grey-900 mb-1.5">
                  Campaign goals &amp; channels
                </label>
                <textarea
                  id="contact-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your target launch date, hero products, and priority channels (TikTok, Instagram Reels, YouTube)..."
                  className="w-full rounded-lg border border-grey-500 px-3.5 py-2.5 text-sm outline-none focus:border-onyx-black"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-grey-700">Direct inquiries: hello@koraagency.com</p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-onyx-black text-white text-sm font-medium hover:bg-[#1a2030] transition-colors cursor-pointer"
                >
                  Request proposal &amp; book call →
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-onyx-black flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<div className="max-w-[1440px] mx-auto px-5 md:px-10 py-16">Loading…</div>}>
          <ContactFormContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
