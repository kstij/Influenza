import React from 'react';
import Link from 'next/link';

interface BlogPost {
  href: string;
  title: string;
  excerpt: string;
  authors: {name: string;image: string;}[];
  date: string;
  tag: string;
}

const posts: BlogPost[] = [
{
  href: '/stories/how-claude-code-escapes-its-own-denylist-and-sandbox',
  title: 'How Claude Code escapes its own denylist and sandbox',
  excerpt: "The adversary can reason now, and our security tools weren't built for that.",
  authors: [
  { name: 'Leonardo Di Donato', image: 'https://ona.com/images/content/sanity/leo-speaker.jpg' }],

  date: 'March 3, 2026',
  tag: 'Security'
},
{
  href: '/stories/building-a-software-factory-week-1',
  title: 'Building a software factory: Week 1, zero to product',
  excerpt: "Five days. Over 130 PRs merged. 12,202 lines of code. No human-written code. Here's what we learned in week one of the software factory livestream.",
  authors: [
  { name: 'Zacharias Malguitou', image: 'https://ona.com/images/avatars/zacharias.jpeg' },
  { name: 'Lou Bichard', image: 'https://ona.com/images/avatars/louis.jpeg' }],

  date: 'April 21, 2026',
  tag: 'AI'
},
{
  href: '/stories/the-last-year-of-localhost',
  title: 'The last year of localhost',
  excerpt: "The companies winning with background agents didn't start with better models. They standardized their development environments years ago — and now those environments run agents at scale.",
  authors: [
  { name: 'Johannes Landgraf', image: 'https://ona.com/images/avatars/johannes.jpeg' }],

  date: 'February 13, 2026',
  tag: 'AI'
}];


export default function BlogSection() {
  return (
    <>
      <div className="h-16 md:h-40" />
      <section className="max-w-[1440px] mx-auto w-full px-5 md:px-10">
        <h2 className="text-[1.375rem] md:text-[1.75rem] font-normal leading-[0.98] tracking-[-0.029em] text-center">
          Recent highlights from our{' '}
          <Link href="/stories" className="text-link-green hover:opacity-80 transition-opacity duration-300">
            blog
          </Link>
        </h2>

        <div className="flex flex-col gap-3 md:gap-4 mt-8 md:mt-10 max-w-[51rem] mx-auto">
          {posts.map((post) =>
          <Link
            key={post.href}
            href={post.href}
            className="blog-card flex flex-col group rounded-xl border border-grey-500 bg-white p-5 md:p-6 transition-shadow duration-200">
            
              <h3 className="text-[1.125rem] leading-[1.15] tracking-[-0.029em] group-hover:underline">
                {post.title}
              </h3>
              <p className="text-base text-grey-700 mt-2 line-clamp-2 leading-[1.6]">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between gap-x-3 mt-6">
                <div className="flex items-center gap-x-2 min-w-0">
                  <div className="flex items-center -space-x-1.5">
                    {post.authors.map((author) =>
                  <img
                    key={author.name}
                    src={author.image}
                    alt={author.name}
                    className="w-6 h-6 rounded-full object-cover flex-shrink-0 border-2 border-white" />

                  )}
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
          )}
        </div>
      </section>
    </>);

}