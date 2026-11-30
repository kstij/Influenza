import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import HeroVideo from '@/components/HeroVideo';
import LogosGrid from '@/components/LogosGrid';
import PlatformSection from '@/components/PlatformSection';
import SummitSection from '@/components/SummitSection';
import UseCasesSection from '@/components/UseCasesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import EnterpriseSection from '@/components/EnterpriseSection';
import BlogSection from '@/components/BlogSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import AnnouncementBanner from '@/components/AnnouncementBanner';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-onyx-black" style={{ fontFamily: "'ABC Diatype', ui-sans-serif, system-ui, sans-serif" }}>
      {/* Sticky Navigation */}
      <Navbar />

      {/* Main content */}
      <main className="overflow-y-clip">
        {/* Hero */}
        <HeroSection />

        {/* Hero Video */}
        <HeroVideo />

        {/* Customer Logos */}
        <LogosGrid />

        {/* Platform Features */}
        <PlatformSection />

        {/* Summit Section */}
        <SummitSection />

        {/* Use Cases */}
        <UseCasesSection />

        {/* Testimonials + Stats */}
        <TestimonialsSection />

        {/* Enterprise */}
        <EnterpriseSection />

        {/* Blog */}
        <BlogSection />

        {/* Final CTA */}
        <CTASection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Announcement Banner */}
      <AnnouncementBanner />
    </div>
  );
}
