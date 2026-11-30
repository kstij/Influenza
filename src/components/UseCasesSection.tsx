import React from 'react';
import Link from 'next/link';

interface UseCase {
  image: string;
  alt: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
  imageRight?: boolean;
}

const useCases: UseCase[] = [
  {
    image: '/assets/images/usecase-seeding.jpg',
    alt: 'Creator seeding and automated product gifting workflow',
    title: 'Always-on creator\nseeding & gifting',
    description:
      'Send product to hundreds of vetted micro and mid-tier creators automatically — tracked from shipment to Story, Reel, and TikTok post.',
    linkText: 'Learn more about creator seeding',
    href: '/cases/creator-seeding',
    imageRight: false,
  },
  {
    image: '/assets/images/usecase-paid-social.jpg',
    alt: 'Paid social and creator whitelisting performance showcase',
    title: 'Paid social &\ncreator whitelisting',
    description:
      "Kora doesn't just chase impressions — we turn top-performing organic creator posts into high-ROAS Meta and TikTok Partnership Ads.",
    linkText: 'Learn more about paid amplification',
    href: '/cases/paid-amplification',
    imageRight: true,
  },
  {
    image: '/assets/images/usecase-launches.jpg',
    alt: 'Flagship product launches and brand ambassador campaigns',
    title: 'Flagship launches &\nambassador programs',
    description:
      'Orchestrate coordinated product drops across macro talent, YouTube integrations, and live events — briefed, approved, and live on schedule.',
    linkText: 'Learn more about launches',
    href: '/cases/flagship-launches',
    imageRight: false,
  },
];

export default function UseCasesSection() {
  return (
    <>
      <div className="h-16 md:h-40" />
      <section id="case-studies" className="max-w-[1440px] mx-auto w-full px-5 md:px-10">
        <div className="flex flex-col gap-y-16 md:gap-y-16 lg:gap-y-20 xl:gap-y-28">
          {useCases.map((useCase) => (
            <div
              key={useCase.title}
              className="flex flex-col gap-y-6 md:gap-x-6 lg:gap-x-10 md:items-start md:flex-row"
            >
              <figure
                className={`md:w-1/2 flex-shrink-0 rounded-lg md:rounded-xl overflow-hidden relative bg-grey-400 order-1 ${
                  useCase.imageRight ? 'md:order-2' : 'md:order-1'
                }`}
                style={{ aspectRatio: '782/521' }}
              >
                <img
                  src={useCase.image}
                  alt={useCase.alt}
                  draggable={false}
                  className="object-cover absolute inset-0 w-full h-full"
                />
              </figure>
              <div
                className={`md:w-1/2 flex flex-col justify-center gap-y-3 md:gap-y-4 lg:gap-y-5 xl:gap-y-6 py-2 md:px-6 lg:px-10 xl:px-12 order-2 ${
                  useCase.imageRight ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <h3 className="text-[1.5rem] md:text-[1.875rem] lg:text-[2.25rem] xl:text-[2.5rem] leading-[0.98] tracking-[-0.029em] whitespace-pre-line">
                  {useCase.title}
                </h3>
                <p className="text-base md:text-[1.125rem] lg:text-[1.25rem] xl:text-[1.5rem] leading-[1.3] tracking-[-0.019em] text-grey-800">
                  {useCase.description}
                </p>
                <Link
                  href={useCase.href}
                  className="group inline-flex items-center gap-x-1.5 text-link-green text-sm md:text-base lg:text-[1.0625rem] xl:text-[1.125rem] hover:opacity-80 transition-opacity duration-300"
                >
                  {useCase.linkText}
                  <span aria-hidden="true" className="arrow-icon">
                    →
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
