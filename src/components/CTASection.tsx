import React from 'react';
import Link from 'next/link';

export default function CTASection() {
  return (
    <>
      <div className="h-16 md:h-40" />
      <section className="flex flex-col items-center justify-center gap-y-[1.875rem] md:gap-y-10 px-5 md:px-0 pb-16 md:pb-[8.125rem]">
        <div className="flex flex-col items-center justify-center gap-y-3">
          <h2
            className="text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] font-light leading-[0.98] tracking-[-0.02em] text-center"
            style={{ fontFamily: "'Martina Plantijn', serif" }}
          >
            Start shipping with Ona
          </h2>
          <p className="text-base text-center text-grey-800 md:max-w-[46.1875rem]">
            No commitment. No setup. Just start.
          </p>
        </div>
        <div className="flex items-center justify-between gap-x-3 md:gap-x-4 mx-auto">
          <Link
            href="https://app.gitpod.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-[0.625rem] py-2 md:py-[0.4375rem] md:px-[0.625rem] rounded-md md:rounded-lg border leading-none cursor-pointer bg-onyx-black border-onyx-black text-white text-sm transition-colors duration-300 hover:bg-[#1a2030] hover:border-[#1a2030]"
          >
            Start for free
          </Link>
          <Link
            href="/contact/demo"
            className="btn-outline inline-flex items-center justify-center px-[0.625rem] py-2 md:py-[0.4375rem] md:px-[0.625rem] rounded-md md:rounded-lg border border-onyx-black text-onyx-black leading-none cursor-pointer text-sm transition-colors duration-300"
          >
            Request a demo
          </Link>
        </div>
      </section>
    </>
  );
}
