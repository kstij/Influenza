'use client';
import React, { useState } from 'react';
import Link from 'next/link';

const GlossierBadge = () => (
  <div
    className="flex items-center justify-center bg-[#F4D8DC] text-onyx-black"
    style={{ width: '23px', height: '23px', borderRadius: '5.06px' }}
  >
    <span className="font-semibold leading-none" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '13px' }}>
      G.
    </span>
  </div>
);

const OuraBadge = () => (
  <div
    className="flex items-center justify-center bg-onyx-black"
    style={{ width: '23px', height: '23px', borderRadius: '5.06px' }}
  >
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="4" y1="3" x2="12" y2="3" stroke="#F9F9F9" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="8" cy="9.5" r="4" stroke="#F9F9F9" strokeWidth="1.5" />
    </svg>
  </div>
);

const GymsharkBadge = () => (
  <div
    className="bg-[#0075A8] flex items-center justify-center text-white"
    style={{ width: '23px', height: '23px', borderRadius: '11.5px' }}
  >
    <span className="font-bold leading-none tracking-tight" style={{ fontSize: '11px' }}>
      GS
    </span>
  </div>
);

const speakers = [
  {
    name: 'Maya Lin',
    company: 'Glossier',
    image: '/assets/images/speaker-maya.jpg',
    logo: <GlossierBadge />,
  },
  {
    name: 'Devon Brooks',
    company: 'Oura',
    image: '/assets/images/speaker-devon.jpg',
    logo: <OuraBadge />,
  },
  {
    name: 'Elena Rostova',
    company: 'Gymshark',
    image: '/assets/images/speaker-elena.jpg',
    logo: <GymsharkBadge />,
  },
];

export default function SummitSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <>
      <div className="h-16 md:h-40" />
      <section id="summit" className="max-w-[1440px] mx-auto w-full px-5 md:px-10">
        <div className="rounded-xl bg-pistachio-green px-6 py-10 md:px-12 md:py-12 lg:px-16 lg:py-14 mx-auto max-w-[1000px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 gap-x-8 lg:gap-x-6 items-start">
            {/* Left column */}
            <div className="flex flex-col gap-5 max-w-[34rem] lg:col-span-7">
              <span
                className="inline-flex items-center text-[10px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: '#C41E3A' }}
              >
                Now available on demand
              </span>
              <h2
                className="text-[2rem] md:text-[2.5rem] lg:text-[3rem] font-light tracking-[-0.02em] leading-[1.05] text-onyx-black"
                style={{ fontFamily: "'Martina Plantijn', Georgia, serif" }}
              >
                Creator Economy Summit recordings
              </h2>
              <p className="text-base text-grey-900/80 leading-[1.5]">
                Talks from Glossier, Oura, Gymshark, Olipop, and top creators. Sign up to watch all sessions on demand.
              </p>
              <div className="flex flex-col gap-3">
                <div className="w-full max-w-[28rem]">
                  {submitted ? (
                    <p className="text-sm text-moss-green font-medium">
                      You&apos;re in! Check your inbox for the full summit replay link.
                    </p>
                  ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 w-full max-w-[24rem]">
                      <input
                        type="email"
                        required
                        placeholder="you@brand.com"
                        aria-label="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="flex-1 rounded-md border px-4 py-2.5 text-sm transition-colors duration-150 outline-none bg-white border-grey-500 text-onyx-black focus:border-onyx-black"
                      />

                      <button
                        type="submit"
                        style={{ backgroundColor: '#C41E3A' }}
                        className="rounded-md px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-opacity hover:opacity-90 cursor-pointer"
                      >
                        View recordings
                      </button>
                    </form>
                  )}
                </div>
                <Link
                  href="/stories"
                  className="text-sm text-grey-800 hover:text-onyx-black transition-colors"
                  style={{ fontFamily: "'Martina Plantijn', Georgia, serif", fontStyle: 'italic' }}
                >
                  View all sessions…
                </Link>
              </div>
            </div>

            {/* Right column - Speakers */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-grey-800">
                Speakers included
              </span>
              <div className="flex flex-wrap gap-x-3 gap-y-4 sm:gap-x-4">
                {speakers.map((speaker) => (
                  <div key={speaker.name} className="flex flex-col text-left" style={{ minWidth: '72px' }}>
                    <div className="relative" style={{ width: '72px', height: '72px' }}>
                      <img
                        src={speaker.image}
                        alt={speaker.name}
                        className="object-cover"
                        style={{ width: '72px', height: '72px', borderRadius: '12.96px' }}
                      />

                      <div
                        className="absolute"
                        style={{
                          bottom: '-12px',
                          right: '-12px',
                          padding: '2px',
                          background: 'var(--color-pistachio-green, #dbefdb)',
                          borderRadius: '7.36px',
                        }}
                      >
                        {speaker.logo}
                      </div>
                    </div>
                    <span className="mt-3 text-[12px] sm:text-[13px] font-semibold leading-tight text-onyx-black">
                      {speaker.company}
                    </span>
                    <span className="text-[11px] sm:text-[12px] leading-tight text-grey-800">{speaker.name}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/stories"
                className="text-sm text-grey-800 hover:text-onyx-black transition-colors mt-1"
                style={{ fontFamily: "'Martina Plantijn', Georgia, serif", fontStyle: 'italic' }}
              >
                &amp; many more…
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
