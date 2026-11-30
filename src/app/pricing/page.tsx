import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';

const plans = [
  {
    name: 'Seeding & Micro Engine',
    price: '$5,500',
    period: '/ month',
    description: 'Always-on creator gifting and organic UGC seeding for emerging DTC & consumer brands.',
    features: [
      '40–60 vetted micro creators seeded monthly',
      'End-to-end outreach, shipping & follow-ups',
      '15+ organic TikTok & Reels assets per month',
      'Live tracking dashboard for posts & EMV',
    ],
    cta: 'Start seeding',
    highlighted: false,
  },
  {
    name: 'Full-Service Growth',
    price: '$12,000',
    period: '/ month',
    description: 'Dedicated strategist, casting, contracting, creative direction, and paid social whitelisting.',
    features: [
      '15–25 contracted creators across TikTok, IG & YouTube',
      'Creative hook scripting & usage-rights negotiation',
      'Meta & TikTok Spark/Partnership Ad amplification',
      'Weekly ROAS, CPA & UTM conversion attribution',
    ],
    cta: 'Launch growth campaign',
    highlighted: true,
  },
  {
    name: 'Enterprise & Global',
    price: 'Custom',
    period: 'retainer',
    description: 'Multi-market flagship launches, macro talent management, and dedicated studio production.',
    features: [
      '40+ markets & localized creator rosters',
      'Macro celebrity & YouTube integration casting',
      'Brand-safety & FTC legal compliance sign-off',
      'Executive QBRs & custom BI data connectors',
    ],
    cta: 'Talk to leadership',
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white text-onyx-black flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="max-w-[1440px] mx-auto w-full px-5 md:px-10 pt-10 md:pt-16">
          <div className="max-w-[46rem] mx-auto text-center">
            <h1
              className="text-[2.25rem] md:text-[3.5rem] font-light leading-[0.98] tracking-[-0.02em]"
              style={{ fontFamily: "'Martina Plantijn', Georgia, serif" }}
            >
              Transparent agency retainers built for ROI
            </h1>
            <p className="text-grey-800 text-base md:text-lg mt-5">
              Flexible quarterly engagements with zero hidden media markups. Creator fees pass through at cost.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl p-7 md:p-8 flex flex-col justify-between border ${
                  plan.highlighted ? 'bg-pistachio-green border-link-green/30' : 'bg-grey-400 border-grey-500'
                }`}
              >
                <div>
                  <h2 className="text-lg font-medium text-onyx-black">{plan.name}</h2>
                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span
                      className="text-[2.5rem] font-light tracking-[-0.02em]"
                      style={{ fontFamily: "'Martina Plantijn', Georgia, serif" }}
                    >
                      {plan.price}
                    </span>
                    <span className="text-sm text-grey-700">{plan.period}</span>
                  </div>
                  <p className="text-sm text-grey-800 mt-3 leading-[1.5]">{plan.description}</p>
                  <ul className="mt-6 flex flex-col gap-3 text-sm text-grey-900">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="text-link-green font-semibold">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact?intent=campaign"
                  className={`mt-8 inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    plan.highlighted
                      ? 'bg-onyx-black text-white hover:bg-[#1a2030]'
                      : 'bg-white text-onyx-black border border-grey-500 hover:border-onyx-black'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
