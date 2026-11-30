import React from 'react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="flex w-full max-w-[1440px] mx-auto flex-col items-center justify-center px-5 md:px-10 lg:px-[6.25rem] text-onyx-black pt-8 md:pt-[3.6875rem]">
      {/* Heading */}
      <h1
        className="max-w-[20.9375rem] md:max-w-[50rem] text-center"
        style={{
          fontFamily: "'Martina Plantijn', Georgia, serif",
          fontWeight: 300,
          lineHeight: 0.98,
          letterSpacing: '-0.02em',
        }}
      >
        <span className="text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] xl:text-[4rem]">
          <span>
            The agency for
            <br />
          </span>
          <span>modern creator growth</span>
        </span>
      </h1>

      {/* Subtitle */}
      <div className="text-grey-800 text-base max-w-[42.1875rem] text-center mt-5">
        Launch high-converting influencer campaigns across TikTok, Instagram, and YouTube.
        <br className="hidden md:inline" /> Sourced, produced, and measured for real revenue.
      </div>

      {/* CTA Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mt-7 md:mt-6">
        <Link
          href="/contact?intent=campaign"
          className="inline-flex items-center justify-center px-[0.625rem] py-2 md:py-[0.4375rem] md:px-[0.625rem] rounded-md md:rounded-lg border leading-none cursor-pointer bg-onyx-black border-onyx-black text-white text-sm transition-colors duration-300 hover:bg-[#1a2030] hover:border-[#1a2030]"
        >
          Launch a campaign
        </Link>
        <Link
          href="/contact?intent=call"
          className="btn-outline inline-flex items-center justify-center px-[0.625rem] py-2 md:py-[0.4375rem] md:px-[0.625rem] rounded-md md:rounded-lg border border-onyx-black text-onyx-black leading-none cursor-pointer text-sm transition-colors duration-300"
        >
          Book a strategy call
        </Link>
      </div>
    </section>
  );
}
