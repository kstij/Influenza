import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';

const casesData: Record<
  string,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    image?: string;
    metrics: { value: string; label: string }[];
    highlights: string[];
  }
> = {
  'creator-casting': {
    eyebrow: 'Service · Casting',
    title: 'Data-backed talent casting & vetting',
    subtitle:
      'Every creator is vetted for real audience geography, engagement authenticity, brand affinity, and historical conversion signals before reaching your shortlist.',
    metrics: [
      { value: '48h', label: 'turnaround for curated talent shortlists' },
      { value: '98.4%', label: 'verified real-audience score threshold' },
      { value: '8,500+', label: 'pre-vetted creators in Kora network' },
    ],
    highlights: [
      'Deep audience demographic & city-level verification across TikTok, Instagram, and YouTube.',
      'Automated fraud & engagement-pod screening so budget never leaks to fake reach.',
      'Custom cultural fit scoring aligned to your brand tone and visual identity.',
    ],
  },
  'campaign-orchestration': {
    eyebrow: 'Service · Execution',
    title: 'End-to-end campaign orchestration',
    subtitle:
      'From outreach and rate negotiation to contracts, briefs, draft reviews, and FTC compliance—your team reviews approvals while Kora handles every operational detail.',
    metrics: [
      { value: '100%', label: 'on-time deliverable SLA tracking' },
      { value: '0', label: 'manual spreadsheets for your marketing team' },
      { value: '15d', label: 'streamlined creator payout cycle' },
    ],
    highlights: [
      'Standardized talent agreements including clean perpetual or term-limited paid usage rights.',
      'Centralized creative review queue with frame-accurate feedback before publishing.',
      'Automated usage-window reminders, promo code provisioning, and FTC disclosure checks.',
    ],
  },
  'creative-studio': {
    eyebrow: 'Service · Creative',
    title: 'UGC & performance creative studio',
    subtitle:
      'We brief creators with proven first-3-second hooks, modular B-roll shot lists, and native editing patterns engineered for organic discovery and paid conversion.',
    metrics: [
      { value: '3.2x', label: 'higher thumbstop rate vs. studio ads' },
      { value: '5+', label: 'hook variations captured per creator shoot' },
      { value: '14d', label: 'brief-to-finished-asset delivery' },
    ],
    highlights: [
      'Hook scripting tailored by platform (TikTok native storytelling, IG Reels aesthetics, YouTube deep dives).',
      'Clean raw footage + edited aspect ratios delivered ready for Meta & TikTok Ads Manager.',
      'Continuous creative iteration loops driven by real hold-rate and CPA telemetry.',
    ],
  },
  'attribution-roi': {
    eyebrow: 'Service · Analytics',
    title: 'Full-funnel attribution & ROI tracking',
    subtitle:
      'Move beyond vanity impressions. Track Earned Media Value, unique link clicks, creator codes, post-purchase survey lift, and whitelisted ad ROAS in one view.',
    metrics: [
      { value: '4.6x', label: 'average blended ROAS across client retainers' },
      { value: '24/7', label: 'live campaign reporting portal' },
      { value: '100%', label: 'transparent creator fee pass-through' },
    ],
    highlights: [
      'Shopify, GA4, Northbeam, and Triple Whale compatible UTM & promo code tracking.',
      'Side-by-side organic vs. boosted creative efficiency benchmarks.',
      'Monthly cohort & incrementality insights informing your next casting wave.',
    ],
  },
  'creator-seeding': {
    eyebrow: 'Case Study · Seeding',
    title: 'Always-on creator seeding & gifting',
    subtitle:
      'Build continuous cultural momentum by placing your product into the hands of 50+ aligned micro creators every month—tracked automatically from warehouse dispatch to live post.',
    image: '/assets/images/usecase-seeding.jpg',
    metrics: [
      { value: '68%', label: 'average organic post-back rate' },
      { value: '42%', label: 'lower CPM compared to paid social reach' },
      { value: '150+', label: 'authentic UGC clips generated per quarter' },
    ],
    highlights: [
      'Custom curated unboxing moments designed to inspire unprompted Stories and TikToks.',
      'Automated Shopify/warehouse fulfillment sync and creator delivery confirmation.',
      'Seamless escalation of top organic performers into paid whitelisting partners.',
    ],
  },
  'paid-amplification': {
    eyebrow: 'Case Study · Paid Social',
    title: 'Paid social & creator whitelisting',
    subtitle:
      'Turn winning organic creator posts into high-velocity Meta Partnership Ads and TikTok Spark Ads that lower acquisition costs across cold prospecting.',
    image: '/assets/images/usecase-paid-social.jpg',
    metrics: [
      { value: '4.8x', label: 'peak whitelisted campaign ROAS' },
      { value: '50%', label: 'CAC reduction within 90 days' },
      { value: '83%', label: 'lower CPA than studio brand creative' },
    ],
    highlights: [
      'Spark Ad codes and Meta Partnership permissions secured upfront in every contract.',
      'Weekly creative fatigue monitoring with fresh hook swaps from our creator bench.',
      'Dedicated media-buying collaboration or direct handoff to your internal growth team.',
    ],
  },
  'flagship-launches': {
    eyebrow: 'Case Study · Launches',
    title: 'Flagship product launches & ambassadors',
    subtitle:
      'Synchronize macro talent, mid-tier storytellers, and niche community creators around a single high-impact launch window that dominates feeds.',
    image: '/assets/images/usecase-launches.jpg',
    metrics: [
      { value: '4.8M', label: 'organic views in first 48 hours' },
      { value: '140', label: 'coordinated creators per flagship drop' },
      { value: '31k+', label: 'waitlist & launch-day conversions' },
    ],
    highlights: [
      'Multi-wave embargo scheduling: teaser seeding, launch-day hero drops, and week-two social proof.',
      'Long-term brand ambassador retainers that build compounding audience trust.',
      'On-site creator studio production for major retail, pop-up, and press moments.',
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(casesData).map((slug) => ({ slug }));
}

export default async function CaseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = casesData[slug] ?? casesData['creator-casting'];

  return (
    <div className="min-h-screen bg-white text-onyx-black flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="max-w-[1440px] mx-auto w-full px-5 md:px-10 pt-10 md:pt-16">
          <div className="max-w-[54rem]">
            <span className="inline-flex items-center text-[11px] font-semibold uppercase tracking-[0.18em] text-link-green">
              {item.eyebrow}
            </span>
            <h1
              className="text-[2.25rem] md:text-[3.5rem] font-light leading-[0.98] tracking-[-0.02em] mt-4"
              style={{ fontFamily: "'Martina Plantijn', Georgia, serif" }}
            >
              {item.title}
            </h1>
            <p className="text-grey-800 text-base md:text-lg mt-5 leading-[1.55]">{item.subtitle}</p>
            <div className="flex flex-wrap gap-3 mt-7">
              <Link
                href="/contact?intent=campaign"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-onyx-black text-white text-sm hover:bg-[#1a2030] transition-colors"
              >
                Launch a campaign
              </Link>
              <Link
                href="/pricing"
                className="btn-outline inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-onyx-black text-onyx-black text-sm transition-colors"
              >
                View retainers
              </Link>
            </div>
          </div>

          {item.image && (
            <figure
              className="mt-10 rounded-xl overflow-hidden relative bg-grey-400 max-w-[60rem]"
              style={{ aspectRatio: '782/521' }}
            >
              <img src={item.image} alt={item.title} className="object-cover w-full h-full" />
            </figure>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-12">
            {item.metrics.map((m) => (
              <div key={m.label} className="stat-card bg-grey-400 rounded-xl px-6 py-8">
                <p
                  className="text-[2.25rem] md:text-[3rem] font-light leading-[0.98] tracking-[-0.02em]"
                  style={{ fontFamily: "'Martina Plantijn', Georgia, serif" }}
                >
                  {m.value}
                </p>
                <p className="text-sm text-grey-700 mt-3">{m.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-xl bg-grey-450 p-6 md:p-10 max-w-[54rem]">
            <h2 className="text-lg font-medium mb-4">What&apos;s included</h2>
            <ul className="flex flex-col gap-3 text-grey-900">
              {item.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-base leading-[1.5]">
                  <span className="text-link-green font-semibold">→</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
