import React from 'react';
import Link from 'next/link';

const stats = [
  { value: '4.6x', label: 'average blended ROAS on creator ads' },
  { value: '83%', label: 'lower CPA vs. traditional studio creative' },
  { value: '1,200+', label: 'creator campaigns launched in 6 months' },
];

export default function TestimonialsSection() {
  return (
    <>
      <div className="h-16 md:h-40" />
      <section className="max-w-[1440px] mx-auto w-full px-5 md:px-10">
        {/* Quote block */}
        <div className="bg-grey-450 rounded-xl px-6 py-12 md:px-12 md:py-16 lg:px-20 lg:py-20 text-center">
          <p className="text-base text-grey-700 mb-6 md:mb-8">Global DTC beauty &amp; skincare brand</p>
          <blockquote
            className="max-w-[70.5rem] mx-auto"
            style={{
              fontFamily: "'Martina Plantijn', Georgia, serif",
              fontWeight: 300,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}
          >
            <span className="text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] xl:text-[4rem]">
              &ldquo;90% of our highest-converting paid social creative now comes from Kora creators. Our CAC dropped in half within one quarter.&rdquo;
            </span>
          </blockquote>
          <Link
            href="/stories?tag=case-studies"
            className="group inline-flex items-center gap-x-1.5 text-link-green text-[1.125rem] hover:opacity-80 transition-opacity duration-300 mt-8 md:mt-10 lg:mt-12"
          >
            Read more client stories
            <span aria-hidden="true" className="arrow-icon">
              →
            </span>
          </Link>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 lg:gap-6 mt-4 md:mt-5 lg:mt-6">
          {stats.map((stat) => (
            <div key={stat.value} className="stat-card bg-grey-400 rounded-xl px-6 py-8 md:px-8 md:py-10">
              <p
                className="text-[2rem] md:text-[2.75rem] lg:text-[3.25rem] xl:text-[3.5rem]"
                style={{
                  fontFamily: "'Martina Plantijn', Georgia, serif",
                  fontWeight: 300,
                  lineHeight: 0.98,
                  letterSpacing: '-0.02em',
                }}
              >
                {stat.value}
              </p>
              <p className="text-base text-grey-700 mt-3 md:mt-4">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
