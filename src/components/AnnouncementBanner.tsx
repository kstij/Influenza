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
          href="/stories/end-of-vanity-metrics-in-influencer-marketing"
          className="flex items-center gap-4 text-inherit no-underline cursor-pointer min-w-0"
        >
          {/* Icon */}
          <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-pistachio-green text-onyx-black overflow-hidden">
            <svg viewBox="0 0 40 40" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" fill="#DBEFDB" />
              <path
                d="M11 26L17.5 19.5L22 23L29 14"
                stroke="#0A0E19"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="29" cy="14" r="2.5" fill="#397554" />
            </svg>
          </span>
          {/* Text */}
          <span className="font-['ABC_Diatype',sans-serif] text-base font-normal tracking-[-0.019em] leading-[1.3] text-sm md:text-base">
            2026 Creator Economy Benchmark Report is out. Read findings
          </span>
          {/* Arrow */}
          <span className="announcement-arrow flex-shrink-0 flex items-center opacity-60">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M4.167 10h11.666M10.833 5l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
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
