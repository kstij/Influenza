import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import { journalPosts } from '@/data/journal';

export default function StoriesPage() {
  return (
    <div className="min-h-screen bg-white text-onyx-black flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="max-w-[1440px] mx-auto w-full px-5 md:px-10 pt-10 md:pt-16">
          <div className="max-w-[51rem] mx-auto">
            <h1
              className="text-[2.25rem] md:text-[3.5rem] font-light leading-[0.98] tracking-[-0.02em]"
              style={{ fontFamily: "'Martina Plantijn', Georgia, serif" }}
            >
              The Kora Journal
            </h1>
            <p className="text-grey-800 text-base md:text-lg mt-4">
              Playbooks, benchmark data, and campaign breakdowns from our strategy and creative teams.
            </p>

            <div className="flex flex-col gap-4 mt-10">
              {journalPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/stories/${post.slug}`}
                  className="blog-card flex flex-col group rounded-xl border border-grey-500 bg-white p-6 transition-shadow duration-200"
                >
                  <h2 className="text-[1.25rem] leading-[1.15] tracking-[-0.029em] group-hover:underline">
                    {post.title}
                  </h2>
                  <p className="text-base text-grey-700 mt-2 leading-[1.6]">{post.excerpt}</p>
                  <div className="flex items-center justify-between gap-x-3 mt-6">
                    <div className="flex items-center gap-x-2 min-w-0">
                      <div className="flex items-center -space-x-1.5">
                        {post.authors.map((author) => (
                          <img
                            key={author.name}
                            src={author.image}
                            alt={author.name}
                            className="w-6 h-6 rounded-full object-cover flex-shrink-0 border-2 border-white"
                          />
                        ))}
                      </div>
                      <span className="text-[0.6875rem] text-grey-800 truncate">
                        {post.authors.map((a) => a.name).join(', ')}
                      </span>
                      <span className="text-[0.6875rem] text-grey-800 flex-shrink-0">&bull;</span>
                      <span className="text-[0.6875rem] text-grey-800 whitespace-nowrap">{post.date}</span>
                    </div>
                    <span className="text-[0.6875rem] bg-grey-500 rounded-md px-2.5 py-1.5">{post.tag}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
