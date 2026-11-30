'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-onyx-black p-4">
      <div className="text-center max-w-md">
        <h1
          className="text-8xl font-light text-onyx-black/15"
          style={{ fontFamily: "'Martina Plantijn', Georgia, serif" }}
        >
          404
        </h1>

        <h2 className="text-2xl font-medium text-onyx-black mb-2 mt-2">Page Not Found</h2>
        <p className="text-grey-800 mb-8">The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back.</p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => typeof window !== 'undefined' && window.history.back()}
            className="inline-flex items-center justify-center gap-2 bg-onyx-black text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#1a2030] transition-colors cursor-pointer"
          >
            <Icon name="ArrowLeftIcon" size={16} />
            Go Back
          </button>

          <button
            onClick={() => router.push('/')}
            className="btn-outline inline-flex items-center justify-center gap-2 border border-onyx-black text-onyx-black px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer"
          >
            <Icon name="HomeIcon" size={16} />
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
