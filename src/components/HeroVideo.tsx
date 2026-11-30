import React from 'react';

export default function HeroVideo() {
  return (
    <section className="flex flex-col max-w-[1440px] mx-auto w-full px-5 md:px-10 pt-8 md:pt-[3.6875rem]">
      <div className="flex flex-col overflow-hidden">
        <figure
          className="relative overflow-hidden rounded-md md:rounded-lg mx-auto w-full"
          style={{ aspectRatio: '455/256' }}>
          
          {/* Poster image fallback */}
          <img
            src="https://ona.com/images/content/sanity/be9e51124e0f8ee6db80d47b3e8623feb335f90a-1920x1080.png"
            alt="Ona product demo"
            className="absolute inset-0 w-full h-full object-cover" />
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
        </figure>
      </div>
    </section>);

}