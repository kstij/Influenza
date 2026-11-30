import React from 'react';

interface Logo {
  src: string;
  alt: string;
  since: string;
  scale?: number;
}

const logos: Logo[] = [
{ src: 'https://ona.com/images/content/sanity/BNY_Logo.svg', alt: 'BNY logo', since: 'Since 2025' },
{ src: 'https://ona.com/images/content/sanity/GSR_Logo.svg', alt: 'GSR logo', since: 'Since 2024' },
{ src: 'https://ona.com/images/content/sanity/Vanta-logo.svg', alt: 'Vanta logo', since: 'Since 2026' },
{ src: 'https://ona.com/images/content/sanity/Pearson_Logo.svg', alt: 'Pearson logo', since: 'Since 2024' },
{ src: 'https://ona.com/images/content/sanity/EquipmentShare.svg', alt: 'EquipmentShare logo', since: 'Since 2023', scale: 1.3 },
{ src: 'https://ona.com/images/content/sanity/Hargreaves_Lansdown_Logo.svg', alt: 'Hargreaves Lansdown logo', since: 'Since 2024' }];


export default function LogosGrid() {
  return (
    <section className="max-w-[1440px] mx-auto w-full px-5 md:px-10 pt-16 md:pt-[8.125rem]">
      <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-4">
        {logos.map((logo) =>
        <figure
          key={logo.alt}
          className="logo-box relative flex items-center justify-center p-2 md:p-6 rounded-lg md:rounded-xl transition-colors duration-200 min-h-[44px] md:min-h-[72px] bg-white">
          
            <img
            src={logo.src}
            alt={logo.alt}
            draggable={false}
            className="max-h-4 md:max-h-10 w-auto max-w-[85%] object-contain"
            style={logo.scale ? { transform: `scale(${logo.scale})` } : undefined} />
          
            <span className="whitespace-nowrap text-[0.6875rem] absolute left-1/2 -translate-x-1/2 top-0 bg-grey-400 py-1.5 px-2.5 rounded-md z-10">
              {logo.since}
            </span>
          </figure>
        )}
      </div>
    </section>);

}