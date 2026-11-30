import React from 'react';
import Link from 'next/link';

const KoraIconMark = () => (
  <svg className="h-6 w-6 md:h-[3.125rem] md:w-[3.125rem]" fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
    <path
      d="M48.355 14.643C49.356 15.643 50 17 50 18.57V31.5c0 1.571-.644 2.929-1.645 3.929L35.408 48.357C34.406 49.43 32.976 50 31.474 50H18.526c-1.573 0-2.932-.571-4.005-1.643L1.574 35.43C.572 34.429 0 33.07 0 31.5V18.571c0-1.571.572-2.928 1.574-4L14.52 1.643C15.594.643 16.953 0 18.526 0h12.948c1.502 0 2.932.643 3.934 1.714l12.947 12.929ZM38.14 32.586v-15.1c0-3.072-2.504-5.644-5.58-5.644H17.44c-3.148 0-5.651 2.572-5.651 5.643v15.101c0 3.072 2.503 5.572 5.65 5.572h15.123c3.076 0 5.58-2.5 5.58-5.572Z"
      fill="currentColor"
    />
    <circle cx="25" cy="25" r="5.5" fill="currentColor" />
  </svg>
);

const footerLinks = {
  Services: [
    { label: 'Talent casting', href: '/cases/creator-casting' },
    { label: 'Campaigns', href: '/cases/campaign-orchestration' },
    { label: 'Creative studio', href: '/cases/creative-studio' },
    { label: 'Attribution & ROI', href: '/cases/attribution-roi' },
    { label: 'Pricing', href: '/pricing' },
  ],
  'Case studies': [
    { label: 'Creator seeding', href: '/cases/creator-seeding' },
    { label: 'Paid amplification', href: '/cases/paid-amplification' },
    { label: 'Flagship launches', href: '/cases/flagship-launches' },
    { label: 'Client stories', href: '/stories?tag=case-studies' },
  ],
  'Why Kora': [
    { label: 'In-house teams', href: '/pricing' },
    { label: 'Traditional PR', href: '/cases/creator-seeding' },
    { label: 'Creator marketplaces', href: '/cases/creator-casting' },
    { label: 'Talent agencies', href: '/cases/campaign-orchestration' },
    { label: 'Join roster', href: '/creators' },
  ],
  Resources: [
    { label: 'Journal', href: '/stories' },
    { label: 'Benchmark report', href: '/stories/end-of-vanity-metrics-in-influencer-marketing' },
    { label: 'Creator summit', href: '/#summit' },
    { label: 'Whitelisting guide', href: '/stories/why-creator-whitelisting-outperforms-studio-ads' },
    { label: 'Launch playbook', href: '/stories/anatomy-of-a-viral-product-launch' },
  ],
  Agency: [
    { label: 'About Kora', href: '/#services' },
    { label: 'Creators', href: '/creators' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Contact', href: '/contact' },
  ],
};

const aiProviders = [
  {
    name: 'ChatGPT',
    href: 'https://chatgpt.com/?q=Tell+me+about+Kora+influencer+marketing+agency',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 10.5a3 3 0 0 1 6 0c0 1.5-1.5 2-3 2.5v1.5M12 17.5h.01" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Claude',
    href: 'https://claude.ai/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Gemini',
    href: 'https://gemini.google.com/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M12 2c.7 5.2 4.8 9.3 10 10-5.2.7-9.3 4.8-10 10-.7-5.2-4.8-9.3-10-10 5.2-.7 9.3-4.8 10-10Z" />
      </svg>
    ),
  },
  {
    name: 'Perplexity',
    href: 'https://www.perplexity.ai/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 3v18M5 8l7-5 7 5v8l-7 5-7-5V8Z" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const InstagramIcon = () => (
  <svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" className="w-5 h-5">
    <rect x="2.5" y="2.5" width="15" height="15" rx="4.2" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="10" cy="10" r="3.4" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="14.3" cy="5.7" r="1" fill="currentColor" />
  </svg>
);

const TikTokIcon = () => (
  <svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" className="w-5 h-5">
    <path
      d="M12.2 2.5v10.1a3.2 3.2 0 1 1-2.5-3.1v2.1a1.3 1.3 0 1 0 1 1.2V2.5h1.5Zm1.5 1.8a3.8 3.8 0 0 0 3.3 2v1.6a5.4 5.4 0 0 1-3.3-1.2V4.3Z"
      fill="currentColor"
    />
  </svg>
);

const LinkedinIcon = () => (
  <svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" className="w-5 h-5">
    <path
      d="M16.375 2.5H3.625A1.125 1.125 0 0 0 2.5 3.625v12.75A1.125 1.125 0 0 0 3.625 17.5h12.75a1.125 1.125 0 0 0 1.125-1.125V3.625A1.125 1.125 0 0 0 16.375 2.5ZM7 15.25H4.75V8.5H7v6.75ZM5.875 7.187a1.313 1.313 0 1 1 1.35-1.312 1.335 1.335 0 0 1-1.35 1.313Zm9.375 8.063H13v-3.555c0-1.065-.45-1.447-1.035-1.447a1.304 1.304 0 0 0-1.215 1.395.498.498 0 0 0 0 .104v3.503H8.5V8.5h2.175v.975a2.332 2.332 0 0 1 2.025-1.05c1.163 0 2.52.645 2.52 2.745l.03 4.08Z"
      fill="currentColor"
    />
  </svg>
);

const YoutubeIcon = () => (
  <svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" className="w-5 h-5">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16.837 3.34c.753.233 1.345.918 1.547 1.789.364 1.577.366 4.87.366 4.87s0 3.294-.366 4.872c-.202.871-.794 1.556-1.547 1.789-1.364.423-6.837.423-6.837.423s-5.473 0-6.837-.423c-.753-.233-1.345-.918-1.547-1.79C1.25 13.294 1.25 10 1.25 10s0-3.294.366-4.871c.202-.871.794-1.556 1.547-1.79C4.527 2.918 10 2.918 10 2.918s5.473 0 6.837.423ZM12.927 10l-4.762 2.75v-5.5L12.928 10Z"
      fill="currentColor"
    />
  </svg>
);

const XIcon = () => (
  <svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" className="w-5 h-5">
    <path
      d="M14.503 2.917h2.401l-5.246 6 6.172 8.166h-4.833l-3.785-4.952-4.332 4.952H2.477l5.612-6.418-5.921-7.748h4.956l3.421 4.526 3.958-4.526Zm-.843 12.728h1.33L6.4 4.279H4.974l8.687 11.366Z"
      fill="currentColor"
    />
  </svg>
);

export default function Footer() {
  return (
    <footer
      aria-label="Footer navigation"
      className="relative mt-5 md:mt-10 px-5 md:px-10 pb-5 md:pb-10 max-w-[1440px] mx-auto w-full"
    >
      <div
        className="grid items-end grid-cols-3 md:grid-cols-20 p-5 md:p-6 rounded-xl gap-2.5 bg-white"
        style={{ boxShadow: '0 0 7.5rem 0 rgba(0, 0, 0, 0.07)' }}
      >
        {/* Logo */}
        <div className="order-1 md:mb-auto md:mt-0 mt-7 md:order-[unset] col-span-1 md:col-span-4 text-onyx-black">
          <KoraIconMark />
        </div>

        {/* Nav columns */}
        <div className="col-span-3 md:col-span-16 md:mt-0 mt-7 md:ml-auto grid grid-cols-2 md:grid-cols-5 gap-x-6 lg:gap-x-8 gap-y-8 order-3 lg:order-none">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="col-span-1">
              <h3 className="text-[0.75rem] opacity-60 mb-2 lg:mb-4 font-medium">{category}</h3>
              <ul className="text-[0.75rem] xl:text-base gap-y-2 lg:gap-y-4 flex flex-col">
                {links.map((link) => (
                  <li key={link.label} className="flex flex-col items-start">
                    <Link
                      href={link.href}
                      className="leading-[1] relative transition-colors duration-200 hover:opacity-70"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal links */}
        <div className="col-span-3 md:col-span-10 lg:col-span-10 mt-8 md:mt-12 order-4 lg:order-1">
          <ul className="footer-menu text-[0.75rem] sm:text-[0.725rem] lg:text-[0.75rem] gap-y-2 flex flex-col md:flex-row flex-wrap md:gap-x-[1em]">
            <li className="mb-2 md:mb-0 md:order-[-1]">
              <span className="opacity-60">&copy; 2026 Kora Agency</span>
            </li>
            {[
              { label: 'Creator terms', href: '/creators' },
              { label: 'FTC disclosure', href: '/contact' },
              { label: 'Imprint', href: '/contact' },
              { label: 'Terms of service', href: '/contact' },
              { label: 'Privacy policy', href: '/contact' },
              { label: 'Cookie policy', href: '/contact' },
            ].map((item) => (
              <li key={item.label} className="flex flex-col">
                <Link href={item.href} className="leading-[1] transition-colors duration-200 hover:opacity-70">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Ask AI */}
        <div className="col-span-3 md:col-span-10 lg:col-span-6 mt-8 mb-4 lg:mb-0 md:mt-12 order-2 lg:order-2 flex flex-col items-start lg:items-center gap-2">
          <span className="text-[0.75rem] opacity-60">Ask AI about Kora</span>
          <ul className="footer-menu flex gap-3">
            {aiProviders.map((provider) => (
              <li key={provider.name}>
                <Link
                  href={provider.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={provider.name}
                  title={`Ask ${provider.name} about Kora`}
                  className="flex flex-col opacity-60 hover:opacity-100 transition-opacity duration-200 text-onyx-black"
                >
                  {provider.icon}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social links */}
        <ul className="footer-menu col-span-3 md:col-span-20 lg:col-span-4 mt-8 md:mt-12 order-5 lg:order-3 flex gap-x-4 lg:justify-end">
          {[
            { label: 'Instagram', href: 'https://instagram.com', icon: <InstagramIcon /> },
            { label: 'TikTok', href: 'https://tiktok.com', icon: <TikTokIcon /> },
            { label: 'LinkedIn', href: 'https://linkedin.com', icon: <LinkedinIcon /> },
            { label: 'YouTube', href: 'https://youtube.com', icon: <YoutubeIcon /> },
            { label: 'X', href: 'https://x.com', icon: <XIcon /> },
          ].map((social) => (
            <li key={social.label}>
              <Link
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex flex-col opacity-60 hover:opacity-100 transition-opacity duration-200 text-onyx-black"
              >
                <i className="flex flex-col h-5 w-5">{social.icon}</i>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
