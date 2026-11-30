'use client';
import React, { useState } from 'react';
import Link from 'next/link';

export default function AnnouncementBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none px-4">
      <div className="floating-pill flex items-center gap-4 p-2 pointer-events-auto rounded-xl text-white max-w-[min(40rem,calc(100vw-2rem))]">
        <Link
          href="/events/background-agents-virtual-summit"
          className="flex items-center gap-4 text-inherit no-underline cursor-pointer min-w-0"
        >
          {/* Icon */}
          <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-white text-onyx-black overflow-hidden">
            <img
              src="https://ona.com/images/banner-generic-image.webp"
              alt=""
              className="w-full h-full object-cover"
            />
          </span>
          {/* Text */}
          <span className="font-['ABC_Diatype',sans-serif] text-base font-normal tracking-[-0.019em] leading-[1.3] text-sm md:text-base">
            Background Agents summit is wrapped up. View recordings
          </span>
          {/* Arrow */}
          <span className="announcement-arrow flex-shrink-0 flex items-center opacity-60">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.167 10h11.666M10.833 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </Link>
        {/* Close */}
        <button
          type="button"
          aria-label="Close announcement"
          onClick={() => setVisible(false)}
          className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white opacity-70 cursor-pointer hover:bg-white/20 transition-all ml-[-0.25rem]"
        >
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="m1.75 1.75 8.5 8.5m0-8.5-8.5 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
          </svg>
        </button>
      </div>
    </div>
  );
}
