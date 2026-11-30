'use client';
import React, { useState } from 'react';
import Link from 'next/link';

interface Speaker {
  name: string;
  company: string;
  image: string;
  logoContent: React.ReactNode;
}

const StripeLogo = () =>
<svg width="23" height="23" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="6" fill="#635BFF" />
    <path d="M11.2 9.6c0-.72.6-1 1.56-1 1.4 0 3.16.42 4.56 1.18V6.14A12.2 12.2 0 0 0 12.88 5.6c-3.2 0-5.32 1.66-5.32 4.44 0 4.34 5.96 3.64 5.96 5.52 0 .84-.74 1.12-1.76 1.12-1.52 0-3.48-.62-5.02-1.46v3.66c1.7.74 3.44 1.06 5.02 1.06 3.28 0 5.52-1.62 5.52-4.44-.02-4.68-5.98-3.84-5.98-5.52l-.08-.32z" fill="white" />
  </svg>;


const HarveyLogo = () =>
<div className="flex items-center justify-center bg-onyx-black" style={{ width: '23px', height: '23px', borderRadius: '5.06px' }}>
    <span className="text-porcelain-grey font-semibold leading-none" style={{ fontFamily: 'Georgia, serif', fontSize: '13.8px' }}>H</span>
  </div>;


const UberLogo = () =>
<div className="bg-white flex items-center justify-center overflow-hidden" style={{ width: '23px', height: '23px', borderRadius: '11.5px', padding: '3.22px' }}>
    <img src="https://ona.com/images/summit-logos/uber-icon.svg" alt="Uber" width="23" height="23" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
  </div>;


const speakers = [
{
  name: 'Alistair Gray',
  company: 'Stripe',
  image: 'https://ona.com/images/summit-speakers/alistair-gray.jpg',
  logo: <StripeLogo />
},
{
  name: 'Joey Wang',
  company: 'Harvey',
  image: 'https://ona.com/images/summit-speakers/joey-wang.jpg',
  logo: <HarveyLogo />
},
{
  name: 'Nikhil Ramakrishnan',
  company: 'Uber',
  image: 'https://ona.com/images/summit-speakers/nikhil-ramakrishnan.jpg',
  logo: <UberLogo />
}];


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
      <section className="max-w-[1440px] mx-auto w-full px-5 md:px-10">
        <div className="rounded-xl bg-pistachio-green px-6 py-10 md:px-12 md:py-12 lg:px-16 lg:py-14 mx-auto max-w-[1000px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 gap-x-8 lg:gap-x-6 items-start">
            {/* Left column */}
            <div className="flex flex-col gap-5 max-w-[34rem] lg:col-span-7">
              <span
                className="inline-flex items-center text-[10px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: '#C41E3A' }}>
                
                Now available on demand
              </span>
              <h2
                className="text-[2rem] md:text-[2.5rem] lg:text-[3rem] font-light tracking-[-0.02em] leading-[1.05] text-onyx-black"
                style={{ fontFamily: "'Martina Plantijn', serif" }}>
                
                Background Agents Summit recordings
              </h2>
              <p className="text-base text-grey-900/80 leading-[1.5]">
                Talks from Stripe, Cloudflare, Genentech, Tessl, and more. Sign up to watch all sessions on demand.
              </p>
              <div className="flex flex-col gap-3">
                <div className="w-full max-w-[28rem]">
                  {submitted ?
                  <p className="text-sm text-moss-green font-medium">Thanks! You&apos;ll receive access shortly.</p> :

                  <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 w-full max-w-[24rem]">
                      <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      aria-label="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 rounded-md border px-4 py-2.5 text-sm transition-colors duration-150 outline-none bg-white border-grey-500 text-onyx-black focus:border-onyx-black" />
                    
                      <button
                      type="submit"
                      style={{ backgroundColor: '#C41E3A' }}
                      className="rounded-md px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-opacity hover:opacity-90 cursor-pointer">
                      
                        View recordings
                      </button>
                    </form>
                  }
                </div>
                <Link
                  href="https://background-agents.com/summit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-grey-800 hover:text-onyx-black transition-colors"
                  style={{ fontFamily: "'Martina Plantijn', serif", fontStyle: 'italic' }}>
                  
                  View all sessions…
                </Link>
              </div>
            </div>

            {/* Right column - Speakers */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-grey-800">Speakers included</span>
              <div className="flex flex-wrap gap-x-3 gap-y-4 sm:gap-x-4">
                {speakers.map((speaker) =>
                <div key={speaker.name} className="flex flex-col text-left" style={{ minWidth: '72px' }}>
                    <div className="relative" style={{ width: '72px', height: '72px' }}>
                      <img
                      src={speaker.image}
                      alt={speaker.name}
                      className="object-cover"
                      style={{ width: '72px', height: '72px', borderRadius: '12.96px' }} />
                    
                      <div
                      className="absolute"
                      style={{
                        bottom: '-12px',
                        right: '-12px',
                        padding: '2px',
                        background: 'var(--color-pistachio-green, #dbefdb)',
                        borderRadius: '7.36px'
                      }}>
                      
                        {speaker.logo}
                      </div>
                    </div>
                    <span className="mt-3 text-[12px] sm:text-[13px] font-semibold leading-tight text-onyx-black">{speaker.company}</span>
                    <span className="text-[11px] sm:text-[12px] leading-tight text-grey-800">{speaker.name}</span>
                  </div>
                )}
              </div>
              <Link
                href="https://background-agents.com/summit#sessions"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-grey-800 hover:text-onyx-black transition-colors mt-1"
                style={{ fontFamily: "'Martina Plantijn', serif", fontStyle: 'italic' }}>
                
                &amp; many more…
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>);

}