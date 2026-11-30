import React from 'react';
import Link from 'next/link';

interface BlogPost {
  href: string;
  title: string;
  excerpt: string;
  authors: { name: string; image: string }[];
  date: string;
  tag: string;
}

const posts: BlogPost[] = [
  {
    href: '/stories/why-creator-whitelisting-outperforms-studio-ads',
    title: 'Why creator whitelisting outperforms brand studio ads by 3.2x',
    excerpt:
      'How growth teams are turning native TikTok and Reels creator hooks into scalable paid acquisition engines.',
    authors: [{ name: 'Camille Laurent', image: '/assets/images/speaker-elena.jpg' }],
    date: 'March 12, 2026',
    tag: 'Paid Social',
  },
  {
    href: '/stories/anatomy-of-a-viral-product-launch',
    title: 'Anatomy of a viral launch: 140 creators in 48 hours',
    excerpt:
      "Five days. Over 4.8M organic views. 31,000 waitlist signups. Here's how we orchestrated a synchronized multi-channel drop.",
    authors: [
      { name: 'Marcus Vance', image: '/assets/images/speaker-devon.jpg' },
      { name: 'Chloe Park', image: '/assets/images/speaker-maya.jpg' },
    ],
    date: 'April 18, 2026',
    tag: 'Campaigns',
  },
  {
    href: '/stories/end-of-vanity-metrics-in-influencer-marketing',
    title: 'The end of vanity metrics in influencer marketing',
    excerpt:
      "The brands winning the creator economy didn't start with bigger budgets. They built full-funnel attribution and repeatable creator briefs.",
    authors: [{ name: 'Maya Lin', image: '/assets/images/speaker-maya.jpg' }],
    date: 'February 24, 2026',
    tag: 'Strategy',
  },
];

export default function BlogSection() {
  return (
    <>
      <div className="h-16 md:h-40" />
      <section id="journal" className="max-w-[1440px] mx-auto w-full px-5 md:px-10">
        <h2 className="text-[1.375rem] md:text-[1.75rem] font-normal leading-[0.98] tracking-[-0.029em] text-center">
          Recent highlights from our{' '}
          <Link href="/stories" className="text-link-green hover:opacity-80 transition-opacity duration-300">
            journal
          </Link>
        </h2>

        <div className="flex flex-col gap-3 md:gap-4 mt-8 md:mt-10 max-w-[51rem] mx-auto">
          {posts.map((post) => (
            <Link
              key={post.href}
              href={post.href}
              className="blog-card flex flex-col group rounded-xl border border-grey-500 bg-white p-5 md:p-6 transition-shadow duration-200"
            >
              <h3 className="text-[1.125rem] leading-[1.15] tracking-[-0.029em] group-hover:underline">
                {post.title}
              </h3>
              <p className="text-base text-grey-700 mt-2 line-clamp-2 leading-[1.6]">{post.excerpt}</p>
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
                <div className="flex-shrink-0">
                  <span className="text-[0.6875rem] bg-grey-500 rounded-md px-2.5 py-1.5">{post.tag}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
