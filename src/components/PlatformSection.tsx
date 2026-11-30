import React from 'react';
import Link from 'next/link';

interface PlatformCard {
  image: string;
  alt: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
}

const cards: PlatformCard[] = [
{
  image: 'https://ona.com/images/patterns/connect-dots-pattern-1.webp',
  alt: 'Background Agents pattern',
  title: 'Background agents',
  description: 'Task in, pull request out. Ona executes end-to-end in the background. Keep momentum from any device.',
  linkText: 'See how agents work',
  href: '/cases/background-agent'
},
{
  image: 'https://ona.com/images/patterns/connect-dots-pattern-2.webp',
  alt: 'Automations pattern',
  title: 'Automations',
  description: 'Agent fleets at scale. Triggered across your codebase with repeatable workflows that run on PRs, schedules, or webhooks.',
  linkText: 'Explore automations',
  href: '/cases/automations'
},
{
  image: 'https://ona.com/images/patterns/connect-dots-pattern-3.webp',
  alt: 'Connected environments pattern',
  title: 'Connected environments',
  description: 'More than a sandbox. Each agent gets a full cloud environment with your tools, network access, and permissions.',
  linkText: 'Explore environments',
  href: '/cases/ona-environments'
},
{
  image: 'https://ona.com/images/patterns/connect-dots-pattern-4.webp',
  alt: 'Governance with guarantees pattern',
  title: 'Governance with guarantees',
  description: 'Runs in your VPC with complete network control. Audit trails, scoped credentials, and kernel-level policy enforcement.',
  linkText: 'Learn about governance',
  href: '/cases/ona-guardrails'
}];


export default function PlatformSection() {
  return (
    <>
      <div className="h-16 md:h-40" />
      <section className="max-w-[1440px] mx-auto w-full px-5 md:px-10">
        <h2
          className="text-[1.375rem] md:text-[1.75rem] lg:text-[2rem] font-normal leading-[0.98] tracking-[-0.02em]">
          
          The AI engineering workforce.<br />
          <span className="text-grey-700">Set the direction. Ona runs the execution. Continuously and autonomously.</span>
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-5 lg:gap-6 mt-8 md:mt-10 lg:mt-12">
          {cards.map((card) =>
          <div key={card.title} className="flex flex-col">
              <figure
              className="rounded-lg md:rounded-xl overflow-hidden relative aspect-square"
              style={{ background: '#FAFAFA' }}>
              
                <img
                src={card.image}
                alt={card.alt}
                draggable={false}
                className="object-cover absolute inset-0 w-full h-full" />
              
              </figure>
              <div className="flex flex-col flex-1 pt-3 md:pt-5 lg:pt-7">
                <h3 className="text-[15px] lg:text-[18px] leading-[0.98] tracking-[-0.36px] text-grey-900 font-medium">
                  {card.title}
                </h3>
                <p className="text-[14px] md:text-[15px] lg:text-[17px] text-grey-800 mt-1.5 md:mt-3 lg:mt-5 leading-[1.35] tracking-[-0.36px]">
                  {card.description}
                </p>
                <Link
                href={card.href}
                className="group inline-flex items-center gap-x-1 lg:gap-x-1.5 text-link-green text-[13px] md:text-[15px] lg:text-[18px] leading-[0.98] tracking-[-0.36px] hover:opacity-80 transition-opacity duration-300 mt-auto pt-3 md:pt-5 lg:pt-7">
                
                  {card.linkText}
                  <span aria-hidden="true" className="arrow-icon">→</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>);

}