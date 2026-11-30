export interface JournalPost {
  slug: string;
  title: string;
  excerpt: string;
  authors: { name: string; image: string }[];
  date: string;
  tag: string;
  body: string[];
}

export const journalPosts: JournalPost[] = [
  {
    slug: 'why-creator-whitelisting-outperforms-studio-ads',
    title: 'Why creator whitelisting outperforms brand studio ads by 3.2x',
    excerpt:
      'How growth teams are turning native TikTok and Reels creator hooks into scalable paid acquisition engines.',
    authors: [{ name: 'Camille Laurent', image: '/assets/images/speaker-elena.jpg' }],
    date: 'March 12, 2026',
    tag: 'Paid Social',
    body: [
      'Across 1,200+ creator campaigns run through Kora over the past year, one trend stood above every other channel shift: paid amplification from a creator handle consistently beats brand-handle studio ads on both CTR and blended CPA.',
      'Consumers scroll past polished studio transitions in under 400 milliseconds. Native creator hooks—shot in real daylight, anchored in an authentic personal problem, and delivered from a trusted handle—earn 2.8x longer 3-second hold rates.',
      'Our creative studio pairs organic seeding winners with structured hook variants so performance marketing teams never run out of winning ad creative.',
    ],
  },
  {
    slug: 'anatomy-of-a-viral-product-launch',
    title: 'Anatomy of a viral launch: 140 creators in 48 hours',
    excerpt:
      "Five days. Over 4.8M organic views. 31,000 waitlist signups. Here's how we orchestrated a synchronized multi-channel drop.",
    authors: [
      { name: 'Marcus Vance', image: '/assets/images/speaker-devon.jpg' },
      { name: 'Chloe Park', image: '/assets/images/speaker-maya.jpg' },
    ],
    date: 'April 18, 2026',
    tag: 'Campaigns',
    body: [
      'A product launch only feels effortless when the coordination behind it is rigorous. For our spring consumer-tech launch, Kora cast 140 creators across three tiers: 12 flagship YouTube & TikTok anchors, 48 mid-tier storytellers, and 80 niche community voices.',
      'Instead of shipping identical scripts, we built three cultural angles—morning routine, travel utility, and behind-the-scenes comparison—and sequenced posting windows within a tight 48-hour cultural spike.',
      'Within 72 hours, the product crossed 4.8M organic views, drove 31,000 waitlist signups, and sold out its initial production run.',
    ],
  },
  {
    slug: 'end-of-vanity-metrics-in-influencer-marketing',
    title: 'The end of vanity metrics in influencer marketing',
    excerpt:
      "The brands winning the creator economy didn't start with bigger budgets. They built full-funnel attribution and repeatable creator briefs.",
    authors: [{ name: 'Maya Lin', image: '/assets/images/speaker-maya.jpg' }],
    date: 'February 24, 2026',
    tag: 'Strategy',
    body: [
      'For a decade, influencer agencies sold brands on raw follower counts and inflated impression spreadsheets. Those days are over. CFOs expect creator channels to stand alongside paid search and paid social in incrementality and contribution margin.',
      'At Kora, every creator partnership is measured through three lenses: organic hold-rate & share velocity, trackable direct conversions via UTMs/codes, and post-whitelisting paid ROAS.',
      'When creative quality and clean attribution sit under one roof, creator marketing becomes your most predictable growth lever.',
    ],
  },
];
