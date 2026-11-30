import React from 'react';

const badges = [
  {
    key: 'FTC',
    content: (
      <div className="flex flex-col items-center gap-1.5 text-grey-800">
        <svg className="w-8 h-8 md:w-10 md:h-10" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M18 3L30 7.8V16.8C30 24.4 24.9 30.8 18 33C11.1 30.8 6 24.4 6 16.8V7.8L18 3Z"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M13 18.2L16.4 21.5L23.2 14.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-[0.75rem] font-medium tracking-[0.08em] uppercase">FTC Verified</span>
      </div>
    ),
  },
  {
    key: 'BrandSafety',
    content: (
      <span className="text-grey-800 text-[1.25rem] md:text-[1.5rem] font-medium text-center leading-tight whitespace-pre-line">
        {`Brand\nSafe`}
      </span>
    ),
  },
  {
    key: 'Fortune500',
    content: (
      <span className="text-grey-800 text-[1.25rem] md:text-[1.5rem] font-medium text-center leading-tight whitespace-pre-line">
        {`Fortune\n500`}
      </span>
    ),
  },
  {
    key: 'GlobalTalent',
    content: (
      <div className="flex flex-col items-center gap-1.5 text-grey-800">
        <svg className="w-8 h-8 md:w-10 md:h-10" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="18" r="13" stroke="currentColor" strokeWidth="1.75" />
          <ellipse cx="18" cy="18" rx="6" ry="13" stroke="currentColor" strokeWidth="1.5" />
          <line x1="5.5" y1="18" x2="30.5" y2="18" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="text-[0.75rem] font-medium tracking-[0.08em] uppercase">40+ Markets</span>
      </div>
    ),
  },
];

export default function EnterpriseSection() {
  return (
    <>
      <div className="h-16 md:h-40" />
      <section className="max-w-[1440px] mx-auto w-full px-5 md:px-10">
        <div className="flex flex-col gap-y-6 md:gap-y-8">
          <h2 className="text-[1.125rem] md:text-[1.375rem] font-normal tracking-[-0.029em] leading-[0.98]">
            Enterprise-ready.
            <br />
            <span className="text-grey-700">
              FTC-compliant, brand-safe, and trusted by category-leading consumer brands.
            </span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {badges.map((badge) => (
              <div key={badge.key} className="flex flex-col gap-y-3">
                <figure className="enterprise-card w-full flex-1 overflow-hidden rounded-xl lg:rounded-2xl bg-white flex items-center justify-center px-7 py-[43px] border border-black/[0.08]">
                  {badge.content}
                </figure>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
