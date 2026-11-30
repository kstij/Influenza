import React from 'react';

export default function HeroVideo() {
  return (
    <section className="flex flex-col max-w-[1440px] mx-auto w-full px-5 md:px-10 pt-8 md:pt-[3.6875rem]">
      <div className="flex flex-col overflow-hidden">
        <figure
          className="relative overflow-hidden rounded-md md:rounded-lg mx-auto w-full bg-porcelain-grey"
          style={{ aspectRatio: '455/256' }}
        >
          <img
            src="/assets/images/hero-showcase.jpg"
            alt="Kora influencer marketing agency campaign command center and creator production studio"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
        </figure>
      </div>
    </section>
  );
}
