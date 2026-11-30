'use client';
import React, { useState } from 'react';
import Link from 'next/link';

const OnaLogo = () => (
  <svg className="h-7" fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 89 31">
    <path fillRule="evenodd" clipRule="evenodd" d="M18.849.293c.9 0 1.756.391 2.356 1.043L28.958 9.2c.6.608.985 1.434.985 2.39v7.865c0 .956-.385 1.781-.985 2.39l-7.753 7.865c-.6.652-1.457 1-2.356 1h-7.754a3.274 3.274 0 0 1-2.399-1L.942 21.846c-.6-.609-.942-1.434-.942-2.39v-7.865c0-.956.343-1.782.942-2.434l7.754-7.865C9.34.684 10.153.293 11.095.293h7.754Zm-8.406 7.204c-1.884 0-3.383 1.564-3.383 3.433v9.187a3.38 3.38 0 0 0 3.383 3.39H19.5c1.842 0 3.342-1.521 3.342-3.39V10.93c0-1.869-1.5-3.433-3.342-3.433h-9.057Z" fill="currentColor" />
    <g opacity="1">
      <path d="M39.97 1.11c.165 0 .319.09.401.235l9.585 16.913c.236.416.863.246.863-.235V1.578c0-.259.208-.469.463-.469h5.765c.255 0 .462.21.462.47v27.85c0 .259-.207.47-.462.47h-6.975a.463.463 0 0 1-.4-.234l-9.626-16.772c-.238-.414-.862-.243-.862.236v16.3c0 .259-.208.47-.463.47h-5.724a.467.467 0 0 1-.463-.47V1.579c0-.26.208-.47.463-.47h6.973Z" fill="currentColor" />
      <path fillRule="evenodd" clipRule="evenodd" d="M78.3 1.11c.193 0 .366.122.433.305l10.238 27.85a.469.469 0 0 1-.434.633h-5.861a.463.463 0 0 1-.435-.31l-1.725-4.85a.463.463 0 0 0-.436-.31H68.323a.462.462 0 0 0-.434.31l-1.726 4.85a.464.464 0 0 1-.435.31h-5.86a.468.468 0 0 1-.433-.633L69.71 1.415a.463.463 0 0 1 .433-.306H78.3Zm-3.662 6.95a.46.46 0 0 0-.871 0l-3.641 10.312a.469.469 0 0 0 .435.628h7.282c.32 0 .543-.322.435-.628L74.638 8.06Z" fill="currentColor" />
    </g>
  </svg>
);

const ChevronDown = () => (
  <svg className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 17">
    <path d="m5.332 7.167 2.667 2.666 2.666-2.666" stroke="currentColor" strokeLinecap="square" />
  </svg>
);

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="flex flex-col sticky top-0 z-[10] mt-0 bg-white/90 backdrop-blur-sm">
      <div className="max-w-[1440px] mx-auto w-full gap-x-4 lg:gap-x-5 items-center flex text-center py-4 lg:py-[2.125rem] px-4 lg:px-10">
        {/* Logo */}
        <Link href="/" aria-label="ONA logo" className="flex flex-shrink-0">
          <OnaLogo />
        </Link>

        {/* Desktop Nav */}
        <ul
          className="header-menu-glass hidden text-onyx-black text-sm lg:text-base px-[0.5625rem] md:flex rounded-lg ml-4"
        >
          {['Platform', 'Use cases', 'Resources']?.map((item) => (
            <li key={item} className="flex">
              <button className="px-[0.4375rem] py-[0.6875rem] flex items-center gap-0.5 text-sm hover:opacity-70 transition-opacity">
                {item}
                <ChevronDown />
              </button>
            </li>
          ))}
          {[{ label: 'Blog', href: '/stories' }, { label: 'Docs', href: '/docs' }, { label: 'Pricing', href: '/pricing' }]?.map((item) => (
            <li key={item?.label} className="flex">
              <Link href={item?.href} className="px-[0.4375rem] py-[0.6875rem] flex text-sm hover:opacity-70 transition-opacity">
                {item?.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex ml-auto text-onyx-black">
          <ul className="flex flex-row gap-x-1 text-base">
            <li>
              <Link
                href="https://app.gitpod.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-[0.625rem] py-[0.4375rem] rounded-lg border leading-none cursor-pointer bg-grey-400 border-grey-400 text-onyx-black text-sm transition-colors duration-300 hover:bg-[#e8e8e8] hover:border-[#e8e8e8]"
              >
                Sign in
              </Link>
            </li>
            <li>
              <Link
                href="/contact/demo"
                className="inline-flex items-center justify-center px-[0.625rem] py-[0.4375rem] rounded-lg border leading-none cursor-pointer bg-grey-400 border-grey-400 text-onyx-black text-sm transition-colors duration-300 hover:bg-[#e8e8e8] hover:border-[#e8e8e8]"
              >
                Request a demo
              </Link>
            </li>
          </ul>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden ml-auto">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex items-center justify-center px-2 py-2 rounded-md border leading-none cursor-pointer bg-onyx-black border-onyx-black text-white text-sm"
          >
            Menu
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-grey-500 px-4 py-4">
          <ul className="flex flex-col gap-y-3">
            {['Platform', 'Use cases', 'Resources', 'Blog', 'Docs', 'Pricing']?.map((item) => (
              <li key={item}>
                <button className="text-sm text-onyx-black py-1">{item}</button>
              </li>
            ))}
            <li className="pt-2 flex flex-col gap-2">
              <Link
                href="https://app.gitpod.io/"
                className="inline-flex items-center justify-center px-4 py-2 rounded-md border bg-grey-400 border-grey-400 text-onyx-black text-sm"
              >
                Sign in
              </Link>
              <Link
                href="/contact/demo"
                className="inline-flex items-center justify-center px-4 py-2 rounded-md border bg-onyx-black border-onyx-black text-white text-sm"
              >
                Request a demo
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
