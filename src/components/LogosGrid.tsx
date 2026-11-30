import React from 'react';

interface BrandLogo {
  name: string;
  since: string;
  mark: React.ReactNode;
}

const logos: BrandLogo[] = [
  {
    name: 'Glossier.',
    since: 'Since 2023',
    mark: (
      <svg viewBox="0 0 140 36" className="h-5 md:h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text
          x="70"
          y="25"
          textAnchor="middle"
          fill="currentColor"
          style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontWeight: 700, fontSize: '23px', letterSpacing: '-0.03em' }}
        >
          Glossier.
        </text>
      </svg>
    ),
  },
  {
    name: 'OURA',
    since: 'Since 2024',
    mark: (
      <svg viewBox="0 0 130 36" className="h-4 md:h-6 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="40" y="5" width="16" height="2" rx="1" fill="currentColor" />
        <text
          x="65"
          y="26"
          textAnchor="middle"
          fill="currentColor"
          style={{ fontFamily: 'ui-sans-serif, system-ui, sans-serif', fontWeight: 500, fontSize: '20px', letterSpacing: '0.26em' }}
        >
          OURA
        </text>
      </svg>
    ),
  },
  {
    name: 'OLIPOP',
    since: 'Since 2025',
    mark: (
      <svg viewBox="0 0 140 36" className="h-5 md:h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text
          x="70"
          y="25"
          textAnchor="middle"
          fill="currentColor"
          style={{ fontFamily: 'ui-sans-serif, system-ui, sans-serif', fontWeight: 800, fontSize: '21px', letterSpacing: '0.06em' }}
        >
          OLIPOP
        </text>
      </svg>
    ),
  },
  {
    name: 'GYMSHARK',
    since: 'Since 2022',
    mark: (
      <svg viewBox="0 0 164 36" className="h-4 md:h-5 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text
          x="82"
          y="25"
          textAnchor="middle"
          fill="currentColor"
          style={{ fontFamily: 'ui-sans-serif, system-ui, sans-serif', fontWeight: 700, fontSize: '18px', letterSpacing: '0.12em' }}
        >
          GYMSHARK
        </text>
      </svg>
    ),
  },
  {
    name: 'Aēsop.',
    since: 'Since 2024',
    mark: (
      <svg viewBox="0 0 130 36" className="h-5 md:h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text
          x="65"
          y="25"
          textAnchor="middle"
          fill="currentColor"
          style={{ fontFamily: 'Georgia, serif', fontWeight: 400, fontSize: '23px', letterSpacing: '0.02em' }}
        >
          Aēsop.
        </text>
      </svg>
    ),
  },
  {
    name: 'RIMOWA',
    since: 'Since 2023',
    mark: (
      <svg viewBox="0 0 148 36" className="h-4 md:h-5 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text
          x="74"
          y="25"
          textAnchor="middle"
          fill="currentColor"
          style={{ fontFamily: 'ui-sans-serif, system-ui, sans-serif', fontWeight: 500, fontSize: '18px', letterSpacing: '0.24em' }}
        >
          RIMOWA
        </text>
      </svg>
    ),
  },
];

export default function LogosGrid() {
  return (
    <section className="max-w-[1440px] mx-auto w-full px-5 md:px-10 pt-16 md:pt-[8.125rem]">
      <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-4">
        {logos.map((logo) => (
          <figure
            key={logo.name}
            aria-label={`${logo.name} — client partner ${logo.since.toLowerCase()}`}
            className="logo-box relative flex items-center justify-center p-2 md:p-6 rounded-lg md:rounded-xl transition-colors duration-200 min-h-[44px] md:min-h-[72px] bg-white text-onyx-black"
          >
            <div className="opacity-65 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              {logo.mark}
            </div>

            <span className="whitespace-nowrap text-[0.6875rem] absolute left-1/2 -translate-x-1/2 top-0 bg-grey-400 py-1.5 px-2.5 rounded-md z-10 text-onyx-black">
              {logo.since}
            </span>
          </figure>
        ))}
      </div>
    </section>
  );
}
