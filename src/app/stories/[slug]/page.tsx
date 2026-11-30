import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import { journalPosts } from '@/data/journal';

export function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export default async function StoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = journalPosts.find((p) => p.slug === slug) ?? journalPosts[0];

  return (
    <div className="min-h-screen bg-white text-onyx-black flex flex-col">
      <Navbar />
      <main className="flex-1">
        <article className="max-w-[48rem] mx-auto px-5 md:px-10 pt-10 md:pt-16">
          <Link href="/stories" className="text-sm text-link-green hover:opacity-80">
            ← Back to Journal
          </Link>
          <div className="mt-6 flex items-center gap-3 text-xs text-grey-700">
            <span className="bg-grey-400 px-2.5 py-1 rounded-md text-onyx-black">{post.tag}</span>
            <span>{post.date}</span>
          </div>
          <h1
            className="text-[2rem] md:text-[3rem] font-light leading-[1.02] tracking-[-0.02em] mt-4"
            style={{ fontFamily: "'Martina Plantijn', Georgia, serif" }}
          >
            {post.title}
          </h1>
          <div className="flex items-center gap-2.5 mt-6 pb-8 border-b border-grey-500">
            <div className="flex items-center -space-x-1.5">
              {post.authors.map((a) => (
                <img
                  key={a.name}
                  src={a.image}
                  alt={a.name}
                  className="w-7 h-7 rounded-full object-cover border-2 border-white"
                />
              ))}
            </div>
            <span className="text-sm text-grey-800">{post.authors.map((a) => a.name).join(', ')}</span>
          </div>
          <div className="mt-8 flex flex-col gap-6 text-base md:text-lg text-grey-900 leading-[1.7]">
            {post.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </article>
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
