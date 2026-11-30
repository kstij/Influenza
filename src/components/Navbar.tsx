'use client';
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

const KoraLogo = () => (
  <svg className="h-7" fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 116 31">
    {/* Faceted geometric aperture mark matching original aesthetic */}
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M18.849.293c.9 0 1.756.391 2.356 1.043L28.958 9.2c.6.608.985 1.434.985 2.39v7.865c0 .956-.385 1.781-.985 2.39l-7.753 7.865c-.6.652-1.457 1-2.356 1h-7.754a3.274 3.274 0 0 1-2.399-1L.942 21.846c-.6-.609-.942-1.434-.942-2.39v-7.865c0-.956.343-1.782.942-2.434l7.754-7.865C9.34.684 10.153.293 11.095.293h7.754Zm-8.406 7.204c-1.884 0-3.383 1.564-3.383 3.433v9.187a3.38 3.38 0 0 0 3.383 3.39H19.5c1.842 0 3.342-1.521 3.342-3.39V10.93c0-1.869-1.5-3.433-3.342-3.433h-9.057Z"
      fill="currentColor"
    />
    <circle cx="14.97" cy="15.5" r="3.4" fill="currentColor" />
    <text
      x="38"
      y="23.5"
      fill="currentColor"
      style={{
        fontFamily: "'ABC Diatype', ui-sans-serif, system-ui, sans-serif",
        fontWeight: 700,
        fontSize: '23px',
        letterSpacing: '0.03em',
      }}
    >
      KORA
    </text>
  </svg>
);

const ChevronDown = ({ open }: { open?: boolean }) => (
  <svg
    className={`w-4 h-4 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 17"
  >
    <path d="m5.332 7.167 2.667 2.666 2.666-2.666" stroke="currentColor" strokeLinecap="square" />
  </svg>
);

const dropdownMenus: Record<string, { label: string; description: string; href: string }[]> = {
  Services: [
    { label: 'Talent casting & vetting', description: 'Data-backed creator discovery & audience audits', href: '/cases/creator-casting' },
    { label: 'Campaign orchestration', description: 'End-to-end briefs, contracts, and deliverables', href: '/cases/campaign-orchestration' },
    { label: 'UGC & creative studio', description: 'Performance hooks & native vertical edits', href: '/cases/creative-studio' },
    { label: 'Attribution & ROI', description: 'Live EMV, UTM sales & whitelisted ROAS', href: '/cases/attribution-roi' },
  ],
  'Case studies': [
    { label: 'Creator seeding & gifting', description: 'Automated product drops across 100s of micro creators', href: '/cases/creator-seeding' },
    { label: 'Paid social & whitelisting', description: 'Turning organic creator posts into Meta & TikTok ads', href: '/cases/paid-amplification' },
    { label: 'Flagship product launches', description: 'Synchronized multi-channel hero campaigns', href: '/cases/flagship-launches' },
  ],
  Resources: [
    { label: 'Creator Journal', description: 'Playbooks, teardowns, and benchmark research', href: '/stories' },
    { label: '2026 Creator Benchmark Report', description: 'Industry CPM, engagement & conversion data', href: '/stories/end-of-vanity-metrics-in-influencer-marketing' },
    { label: 'Creator Economy Summit', description: 'Watch talks from leading brand marketing teams', href: '/#summit' },
  ],
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="flex flex-col sticky top-0 z-[20] mt-0 bg-white/90 backdrop-blur-sm">
      <div
        ref={menuRef}
        className="max-w-[1440px] mx-auto w-full gap-x-4 lg:gap-x-5 items-center flex text-center py-4 lg:py-[2.125rem] px-4 lg:px-10 relative"
      >
        {/* Logo */}
        <Link href="/" aria-label="Kora Agency logo" className="flex flex-shrink-0 text-onyx-black">
          <KoraLogo />
        </Link>

        {/* Desktop Nav */}
        <ul className="header-menu-glass hidden text-onyx-black text-sm lg:text-base px-[0.5625rem] md:flex rounded-lg ml-4 relative">
          {(['Services', 'Case studies', 'Resources'] as const).map((item) => (
            <li key={item} className="flex relative">
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === item ? null : item)}
                className="px-[0.4375rem] py-[0.6875rem] flex items-center gap-0.5 text-sm hover:opacity-70 transition-opacity cursor-pointer"
              >
                {item}
                <ChevronDown open={activeMenu === item} />
              </button>
              {activeMenu === item && (
                <div className="absolute top-full left-0 mt-2 w-72 rounded-xl bg-white border border-grey-500 shadow-lg p-2 text-left z-50">
                  {dropdownMenus[item].map((sub) => (
                    <Link
                      key={sub.href + sub.label}
                      href={sub.href}
                      onClick={() => setActiveMenu(null)}
                      className="flex flex-col gap-0.5 px-3 py-2.5 rounded-lg hover:bg-grey-400 transition-colors"
                    >
                      <span className="text-sm font-medium text-onyx-black">{sub.label}</span>
                      <span className="text-xs text-grey-700 leading-snug">{sub.description}</span>
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
          {[
            { label: 'Journal', href: '/stories' },
            { label: 'Creators', href: '/creators' },
            { label: 'Pricing', href: '/pricing' },
          ].map((item) => (
            <li key={item.label} className="flex">
              <Link
                href={item.href}
                className="px-[0.4375rem] py-[0.6875rem] flex text-sm hover:opacity-70 transition-opacity"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex ml-auto text-onyx-black">
          <ul className="flex flex-row gap-x-1 text-base">
            <li>
              <Link
                href="/creators"
                className="inline-flex items-center justify-center px-[0.625rem] py-[0.4375rem] rounded-lg border leading-none cursor-pointer bg-grey-400 border-grey-400 text-onyx-black text-sm transition-colors duration-300 hover:bg-[#e8e8e8] hover:border-[#e8e8e8]"
              >
                Join creator roster
              </Link>
            </li>
            <li>
              <Link
                href="/contact?intent=call"
                className="inline-flex items-center justify-center px-[0.625rem] py-[0.4375rem] rounded-lg border leading-none cursor-pointer bg-grey-400 border-grey-400 text-onyx-black text-sm transition-colors duration-300 hover:bg-[#e8e8e8] hover:border-[#e8e8e8]"
              >
                Book a call
              </Link>
            </li>
          </ul>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden ml-auto">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex items-center justify-center px-2.5 py-2 rounded-md border leading-none cursor-pointer bg-onyx-black border-onyx-black text-white text-sm"
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-grey-500 px-4 py-4">
          <ul className="flex flex-col gap-y-3">
            {[
              { label: 'Services', href: '/#services' },
              { label: 'Case studies', href: '/#case-studies' },
              { label: 'Journal', href: '/stories' },
              { label: 'Creators', href: '/creators' },
              { label: 'Pricing', href: '/pricing' },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm text-onyx-black py-1"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 flex flex-col gap-2">
              <Link
                href="/creators"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center px-4 py-2 rounded-md border bg-grey-400 border-grey-400 text-onyx-black text-sm"
              >
                Join creator roster
              </Link>
              <Link
                href="/contact?intent=call"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center px-4 py-2 rounded-md border bg-onyx-black border-onyx-black text-white text-sm"
              >
                Book a call
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
