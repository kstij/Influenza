'use client';
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function CreatorsPage() {
  const [handle, setHandle] = useState('');
  const [email, setEmail] = useState('');
  const [platform, setPlatform] = useState('TikTok');
  const [niche, setNiche] = useState('Beauty & Skincare');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-onyx-black flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="max-w-[1440px] mx-auto w-full px-5 md:px-10 pt-10 md:pt-16 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center text-[11px] font-semibold uppercase tracking-[0.18em] text-link-green mb-4">
                Kora Creator Network
              </span>
              <h1
                className="text-[2.25rem] md:text-[3.5rem] font-light leading-[0.98] tracking-[-0.02em]"
                style={{ fontFamily: "'Martina Plantijn', Georgia, serif" }}
              >
                Work with brands you actually love
              </h1>
              <p className="text-grey-800 text-base md:text-lg mt-5 leading-[1.55]">
                Join 8,500+ vetted creators partnering with category-leading consumer brands on paid campaigns,
                ambassador retainers, and early product drops.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {[
                  { title: 'Net-15 payouts', desc: 'Fast, reliable direct payouts upon deliverable approval.' },
                  { title: 'Creative freedom', desc: 'Clear briefs without robotic, overly scripted lines.' },
                  { title: 'Paid usage bonuses', desc: 'Fair licensing rates whenever brands whitelist your posts.' },
                  { title: 'Direct strategist', desc: 'One human point of contact—zero automated spam.' },
                ].map((perk) => (
                  <div key={perk.title} className="rounded-xl bg-grey-400 p-5">
                    <h2 className="text-base font-medium text-onyx-black">{perk.title}</h2>
                    <p className="text-sm text-grey-800 mt-1.5 leading-[1.45]">{perk.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-grey-500 bg-white p-6 md:p-8">
                <h2 className="text-lg font-medium mb-1">Apply to the Kora Creator Roster</h2>
                <p className="text-sm text-grey-700 mb-6">Takes less than 60 seconds.</p>
                {submitted ? (
                  <div className="rounded-xl bg-pistachio-green p-6">
                    <p className="font-medium text-onyx-black">Application received for {handle}!</p>
                    <p className="text-sm text-grey-900/80 mt-2">
                      Our talent casting team reviews new creators weekly and will email {email} when a campaign matches
                      your niche.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                      <label htmlFor="creator-handle" className="block text-sm mb-1.5">
                        Primary handle / channel URL
                      </label>
                      <input
                        id="creator-handle"
                        type="text"
                        required
                        value={handle}
                        onChange={(e) => setHandle(e.target.value)}
                        placeholder="@yourhandle"
                        className="w-full rounded-lg border border-grey-500 px-3.5 py-2.5 text-sm outline-none focus:border-onyx-black"
                      />
                    </div>
                    <div>
                      <label htmlFor="creator-email" className="block text-sm mb-1.5">
                        Email address
                      </label>
                      <input
                        id="creator-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="creator@gmail.com"
                        className="w-full rounded-lg border border-grey-500 px-3.5 py-2.5 text-sm outline-none focus:border-onyx-black"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="creator-platform" className="block text-sm mb-1.5">
                          Main platform
                        </label>
                        <select
                          id="creator-platform"
                          value={platform}
                          onChange={(e) => setPlatform(e.target.value)}
                          className="w-full rounded-lg border border-grey-500 px-3.5 py-2.5 text-sm bg-white outline-none focus:border-onyx-black"
                        >
                          <option>TikTok</option>
                          <option>Instagram</option>
                          <option>YouTube</option>
                          <option>Substack / Editorial</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="creator-niche" className="block text-sm mb-1.5">
                          Primary category
                        </label>
                        <select
                          id="creator-niche"
                          value={niche}
                          onChange={(e) => setNiche(e.target.value)}
                          className="w-full rounded-lg border border-grey-500 px-3.5 py-2.5 text-sm bg-white outline-none focus:border-onyx-black"
                        >
                          <option>Beauty &amp; Skincare</option>
                          <option>Wellness &amp; Fitness</option>
                          <option>Fashion &amp; Luxury</option>
                          <option>Food &amp; Beverage</option>
                          <option>Tech &amp; Productivity</option>
                        </select>
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-onyx-black text-white text-sm font-medium hover:bg-[#1a2030] transition-colors cursor-pointer"
                    >
                      Join creator roster →
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
