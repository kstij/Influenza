import React from 'react';
import Link from 'next/link';

interface PlatformCard {
  id: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
  graphic: React.ReactNode;
}

const CastingPattern = () => (
  <svg viewBox="0 0 320 320" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Subtle dot matrix background */}
    {Array.from({ length: 8 }).map((_, r) =>
      Array.from({ length: 8 }).map((__, c) => (
        <circle key={`${r}-${c}`} cx={44 + c * 33} cy={44 + r * 33} r="1.5" fill="#D8D8D8" />
      ))
    )}
    {/* Connected creator constellation */}
    <path
      d="M77 110 L143 77 L209 143 L143 209 L77 110 M143 77 L143 209 M143 143 L242 143"
      stroke="#0A0E19"
      strokeOpacity="0.18"
      strokeWidth="1.5"
      strokeDasharray="4 4"
    />
    <circle cx="77" cy="110" r="10" fill="#FFFFFF" stroke="#0A0E19" strokeWidth="1.5" />
    <circle cx="143" cy="77" r="14" fill="#DBEFDB" stroke="#397554" strokeWidth="1.5" />
    <circle cx="143" cy="77" r="4" fill="#1E3C2C" />
    <circle cx="209" cy="143" r="12" fill="#FFFFFF" stroke="#0A0E19" strokeWidth="1.5" />
    <circle cx="143" cy="209" r="16" fill="#0A0E19" />
    <circle cx="143" cy="209" r="5" fill="#DBEFDB" />
    <circle cx="242" cy="143" r="8" fill="#397554" />
    <circle cx="209" cy="242" r="7" fill="#FFFFFF" stroke="#CECECE" strokeWidth="1.5" />
  </svg>
);

const OrchestrationPattern = () => (
  <svg viewBox="0 0 320 320" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    {Array.from({ length: 8 }).map((_, r) =>
      Array.from({ length: 8 }).map((__, c) => (
        <circle key={`${r}-${c}`} cx={44 + c * 33} cy={44 + r * 33} r="1.5" fill="#D8D8D8" />
      ))
    )}
    {/* Synchronized campaign timeline lanes */}
    <line x1="60" y1="96" x2="260" y2="96" stroke="#E1E1E1" strokeWidth="1.5" />
    <line x1="60" y1="160" x2="260" y2="160" stroke="#E1E1E1" strokeWidth="1.5" />
    <line x1="60" y1="224" x2="260" y2="224" stroke="#E1E1E1" strokeWidth="1.5" />
    <rect x="72" y="80" width="94" height="32" rx="16" fill="#0A0E19" />
    <circle cx="88" cy="96" r="5" fill="#DBEFDB" />
    <rect x="132" y="144" width="116" height="32" rx="16" fill="#DBEFDB" stroke="#397554" strokeWidth="1.5" />
    <circle cx="148" cy="160" r="5" fill="#1E3C2C" />
    <rect x="92" y="208" width="102" height="32" rx="16" fill="#FFFFFF" stroke="#0A0E19" strokeWidth="1.5" />
    <circle cx="108" cy="224" r="5" fill="#397554" />
    <path d="M166 96 C190 96, 175 160, 190 160" stroke="#397554" strokeWidth="1.5" strokeDasharray="3 3" />
    <path d="M190 176 L190 208" stroke="#0A0E19" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="3 3" />
  </svg>
);

const StudioPattern = () => (
  <svg viewBox="0 0 320 320" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    {Array.from({ length: 8 }).map((_, r) =>
      Array.from({ length: 8 }).map((__, c) => (
        <circle key={`${r}-${c}`} cx={44 + c * 33} cy={44 + r * 33} r="1.5" fill="#D8D8D8" />
      ))
    )}
    {/* 9:16 vertical creator story frames */}
    <rect x="64" y="86" width="66" height="114" rx="12" fill="#FFFFFF" stroke="#CECECE" strokeWidth="1.5" />
    <rect x="127" y="64" width="76" height="132" rx="14" fill="#0A0E19" />
    <polygon points="159,118 159,142 179,130" fill="#DBEFDB" />
    <rect x="190" y="106" width="66" height="114" rx="12" fill="#DBEFDB" stroke="#397554" strokeWidth="1.5" />
    <circle cx="223" cy="150" r="12" fill="#FFFFFF" />
    <circle cx="223" cy="150" r="4" fill="#1E3C2C" />
    <line x1="80" y1="240" x2="240" y2="240" stroke="#0A0E19" strokeOpacity="0.2" strokeWidth="1.5" />
    <circle cx="165" cy="240" r="5" fill="#397554" />
  </svg>
);

const AttributionPattern = () => (
  <svg viewBox="0 0 320 320" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    {Array.from({ length: 8 }).map((_, r) =>
      Array.from({ length: 8 }).map((__, c) => (
        <circle key={`${r}-${c}`} cx={44 + c * 33} cy={44 + r * 33} r="1.5" fill="#D8D8D8" />
      ))
    )}
    {/* Dot-matrix growth curve & verified ROAS node */}
    <path
      d="M62 232 C108 228, 128 190, 162 162 C194 136, 214 96, 256 76"
      stroke="#0A0E19"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M62 232 C108 228, 128 190, 162 162 C194 136, 214 96, 256 76 L256 232 Z"
      fill="#DBEFDB"
      fillOpacity="0.45"
    />
    <circle cx="110" cy="212" r="5" fill="#FFFFFF" stroke="#0A0E19" strokeWidth="1.5" />
    <circle cx="162" cy="162" r="7" fill="#397554" />
    <circle cx="212" cy="112" r="5" fill="#FFFFFF" stroke="#0A0E19" strokeWidth="1.5" />
    <circle cx="256" cy="76" r="11" fill="#0A0E19" />
    <circle cx="256" cy="76" r="4" fill="#DBEFDB" />
  </svg>
);

const cards: PlatformCard[] = [
  {
    id: 'casting',
    title: 'Talent casting & vetting',
    description:
      'Brief in, vetted roster out. We match your brand with creators based on real audience demographics, fraud checks, and conversion history.',
    linkText: 'See how we cast',
    href: '/cases/creator-casting',
    graphic: <CastingPattern />,
  },
  {
    id: 'orchestration',
    title: 'Campaign orchestration',
    description:
      'Creator fleets at scale. Contracting, gifting, brief approvals, and usage-rights workflows managed seamlessly across hundreds of creators.',
    linkText: 'Explore orchestration',
    href: '/cases/campaign-orchestration',
    graphic: <OrchestrationPattern />,
  },
  {
    id: 'studio',
    title: 'UGC & creative studio',
    description:
      'More than one-off posts. Our creative directors shape hooks, scripts, and native edits built to win organic feeds and paid social.',
    linkText: 'Explore creative studio',
    href: '/cases/creative-studio',
    graphic: <StudioPattern />,
  },
  {
    id: 'attribution',
    title: 'Attribution & ROI',
    description:
      'Every dollar tracked with guarantees. Live EMV, UTM conversion tracking, creator promo codes, and paid ROAS reporting in one view.',
    linkText: 'Learn about attribution',
    href: '/cases/attribution-roi',
    graphic: <AttributionPattern />,
  },
];

export default function PlatformSection() {
  return (
    <>
      <div className="h-16 md:h-40" />
      <section id="services" className="max-w-[1440px] mx-auto w-full px-5 md:px-10">
        <h2 className="text-[1.375rem] md:text-[1.75rem] lg:text-[2rem] font-normal leading-[0.98] tracking-[-0.02em]">
          Your end-to-end creator team.
          <br />
          <span className="text-grey-700">
            Set the direction. Kora runs the execution. From casting to conversion.
          </span>
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-5 lg:gap-6 mt-8 md:mt-10 lg:mt-12">
          {cards.map((card) => (
            <div key={card.id} className="flex flex-col">
              <figure
                className="rounded-lg md:rounded-xl overflow-hidden relative aspect-square border border-black/[0.04]"
                style={{ background: '#FAFAFA' }}
              >
                {card.graphic}
              </figure>
              <div className="flex flex-col flex-1 pt-3 md:pt-5 lg:pt-7">
                <h3 className="text-[15px] lg:text-[18px] leading-[0.98] tracking-[-0.36px] text-grey-900 font-medium">
                  {card.title}
                </h3>
                <p className="text-[14px] md:text-[15px] lg:text-[17px] text-grey-800 mt-1.5 md:mt-3 lg:mt-5 leading-[1.35] tracking-[-0.36px]">
                  {card.description}
                </p>
                <Link
                  href={card.href}
                  className="group inline-flex items-center gap-x-1 lg:gap-x-1.5 text-link-green text-[13px] md:text-[15px] lg:text-[18px] leading-[0.98] tracking-[-0.36px] hover:opacity-80 transition-opacity duration-300 mt-auto pt-3 md:pt-5 lg:pt-7"
                >
                  {card.linkText}
                  <span aria-hidden="true" className="arrow-icon">
                    →
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
