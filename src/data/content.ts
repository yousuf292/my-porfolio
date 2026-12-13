import { type Project } from './types'

export const aboutCopy = {
  headline: ['MORE THAN', 'JUST A', 'CREATOR.'],
  paragraphs: [
    "I'm passionate about technology, design, and building things that bring ideas to life.",
    'From developing websites and digital products to editing videos and creating visual identities, I enjoy exploring different creative disciplines.',
    "I'm constantly learning, experimenting, and turning concepts into real projects.",
  ],
  facts: [
    { k: 'Student', v: 'Always learning' },
    { k: 'Creator', v: 'Video · Design · Photo' },
    { k: 'Developer', v: 'Web & digital products' },
  ],
}

export type Discipline = {
  id: string
  index: string
  title: string
  short: string
  blurb: string
  accent: string
  evidence?: { src: string; kind: 'image' | 'video'; label: string; poster?: string }
}

export const disciplines: Discipline[] = [
  {
    id: 'web',
    index: '01',
    title: 'Web Development',
    short: 'Web',
    blurb: 'Websites, web applications, frontend development, backend development, and digital products.',
    accent: '#2563EB',
    evidence: { src: '/media/images/vidunia-messages.webp', kind: 'image', label: 'VIDUNIA — messaging screen (demo data)' },
  },
  {
    id: 'video',
    index: '02',
    title: 'Video Editing',
    short: 'Video',
    blurb: 'Cinematic editing, storytelling, transitions, motion graphics, and visual content.',
    accent: '#06B6D4',
    evidence: { src: '/media/video/raw-to-edited-loop.mp4', kind: 'video', label: 'Raw → Edited', poster: '/media/video/raw-to-edited.webp' },
  },
  {
    id: 'graphic',
    index: '03',
    title: 'Graphic Design',
    short: 'Design',
    blurb: 'Visual identities, branding, social media graphics, and creative compositions.',
    accent: '#7C6CFF',
    evidence: { src: '/media/images/vidunia-lockups.webp', kind: 'image', label: 'VIDUNIA — lockups & variants' },
  },
  {
    id: 'marketing',
    index: '04',
    title: 'Digital Marketing',
    short: 'Marketing',
    blurb: 'Social media strategy, SEO, digital campaigns, and online growth.',
    accent: '#22D3A6',
  },
  {
    id: 'ai',
    index: '05',
    title: 'AI & Automation',
    short: 'AI',
    blurb: 'AI-powered workflows, intelligent tools, and automation experiments.',
    accent: '#38BDF8',
    evidence: { src: '/media/video/vidunia-ai-loop.mp4', kind: 'video', label: 'VIDUNIA AI — ask anything', poster: '/media/video/vidunia-ai.webp' },
  },
  {
    id: 'venture',
    index: '06',
    title: 'Entrepreneurship',
    short: 'Venture',
    blurb: 'Building projects, exploring ideas, developing products, and creating digital businesses.',
    accent: '#F5F7FA',
    evidence: { src: '/media/images/slide-projects.webp', kind: 'image', label: 'Real projects — DigiloomX & VIDUNIA' },
  },
]

export const projects: Project[] = [
  {
    id: 'vidunia',
    title: 'VIDUNIA',
    category: 'Educational technology platform',
    kind: 'Web platform',
    summary: 'An educational platform project for students and teachers.',
    description:
      'VIDUNIA is an educational platform built around students and their teachers: direct messaging between them, an AI helper for lesson questions, quizzes, results and rankings, a resource library, and a full administration area for approving teachers and moderating content. The interface is multi-language and supports light and dark themes. Screens shown here use demo data.',
    highlights: ['Student & teacher dashboards', 'VIDUNIA AI Q&A', 'Quizzes · Results · Rankings', 'Messaging', 'Admin & moderation', 'Multi-language UI'],
    cover: { type: 'video', src: '/media/video/vidunia-promo-loop.mp4', poster: '/media/video/vidunia-promo.webp' },
    media: [
      { type: 'video', src: '/media/video/vidunia-promo.mp4', poster: '/media/video/vidunia-promo.webp', caption: 'VIDUNIA — product promo' },
      { type: 'video', src: '/media/video/vidunia-ai.mp4', poster: '/media/video/vidunia-ai.webp', caption: 'VIDUNIA AI — ask anything' },
      { type: 'image', src: '/media/images/vidunia-messages.webp', caption: 'Messaging screen · demo data', w: 1440, h: 900 },
      { type: 'image', src: '/media/images/vidunia-admin.webp', caption: 'Administration overview · demo data', w: 1440, h: 945 },
    ],
    accent: '#2563EB',
  },
  {
    id: 'vidunia-identity',
    title: 'VIDUNIA — Identity',
    category: 'Branding & graphic design',
    kind: 'Brand identity',
    summary: 'Wordmark, monogram and a cut variant for the VIDUNIA brand.',
    description:
      'A compact identity system for VIDUNIA: a geometric wordmark with a signature full stop, a single-letter mark, and an expressive "cut" variant with a horizontal slit at 46% of the cap height, plus minimum-size rules for each lockup.',
    highlights: ['Wordmark', 'Monogram', 'Cut variant', 'Minimum-size rules'],
    cover: { type: 'image', src: '/media/images/vidunia-lockups.webp', w: 2000, h: 1433 },
    media: [{ type: 'image', src: '/media/images/vidunia-lockups.webp', caption: 'Lockups & variants', w: 2000, h: 1433 }],
    accent: '#F5F7FA',
  },
  {
    id: 'raw-to-edited',
    title: 'Raw → Edited',
    category: 'Video editing',
    kind: 'Video editing',
    summary: 'A before-and-after edit: captions, motion cards and pacing on talking-head footage.',
    description:
      'Raw talking-head footage shown side by side with the finished edit — styled captions, animated title cards and tightened pacing that turn a single camera angle into a story.',
    highlights: ['Captions', 'Motion cards', 'Pacing', 'Split-screen reveal'],
    cover: { type: 'video', src: '/media/video/raw-to-edited-loop.mp4', poster: '/media/video/raw-to-edited.webp' },
    media: [{ type: 'video', src: '/media/video/raw-to-edited.mp4', poster: '/media/video/raw-to-edited.webp', caption: 'Raw → Edited', w: 1080, h: 1080 }],
    accent: '#06B6D4',
  },
  {
    id: 'bing-chun',
    title: 'Bing Chun — More than just coffee',
    category: 'Motion graphics · vertical video',
    kind: 'Motion graphics',
    summary: 'A 15-second vertical brand film built from product, place and typography.',
    description:
      'A short vertical motion piece for a café brand: a floating cup, kinetic serif typography and framed photography moving through blue ribbons and ink-black florals. Silent by design — made to be read.',
    highlights: ['Kinetic typography', 'Vertical 9:16', 'Brand motion'],
    cover: { type: 'video', src: '/media/video/bing-chun-loop.mp4', poster: '/media/video/bing-chun.webp' },
    media: [{ type: 'video', src: '/media/video/bing-chun.mp4', poster: '/media/video/bing-chun.webp', caption: 'More than just coffee', w: 720, h: 1280, silent: true }],
    accent: '#2F6BFF',
  },
  {
    id: 'yousuf-editor',
    title: 'YOUSUF_EDITOR — Carousel',
    category: 'Graphic design · social media',
    kind: 'Social design',
    summary: 'A five-slide Instagram-format carousel introducing who I am and what I make.',
    description:
      'A five-slide carousel in a bold electric-blue system: portrait cover, a numbered list of disciplines, real projects, the journey so far, and a call to follow along. Designed as a consistent set with oversized type and generous negative space.',
    highlights: ['Carousel system', 'Editorial typography', 'Photo compositing'],
    cover: { type: 'image', src: '/media/images/slide-about.webp', w: 1080, h: 1080 },
    media: [
      { type: 'image', src: '/media/images/slide-about.webp', caption: '01 — A little about me', w: 1080, h: 1080 },
      { type: 'image', src: '/media/images/slide-create.webp', caption: '02 — I create things', w: 1080, h: 1080 },
      { type: 'image', src: '/media/images/slide-projects.webp', caption: '03 — Real projects', w: 1080, h: 1080 },
      { type: 'image', src: '/media/images/slide-journey.webp', caption: '04 — The journey', w: 1080, h: 1080 },
      { type: 'image', src: '/media/images/slide-beginning.webp', caption: '05 — Just the beginning', w: 1080, h: 1080 },
    ],
    accent: '#0A3BE0',
  },
  {
    id: 'digiloomx',
    title: 'DigiloomX',
    category: 'Digital creative & technology venture',
    kind: 'Venture',
    summary: 'My digital creative and technology venture.',
    description:
      'DigiloomX is my digital creative and technology venture — the home for the products, creative work and experiments I build. More of it will appear here as it ships.',
    highlights: ['Venture', 'Digital products', 'Creative work'],
    cover: { type: 'wordmark', text: 'DigiloomX' },
    media: [],
    accent: '#06B6D4',
  },
]

export const reel = [
  { id: 'promo', title: 'VIDUNIA — Product promo', tag: 'Promo · 16:9', src: '/media/video/vidunia-promo.mp4', poster: '/media/video/vidunia-promo.webp', preview: '/media/video/vidunia-promo-loop.mp4', w: 1280, h: 720, silent: false },
  { id: 'ai', title: 'VIDUNIA AI — Ask anything', tag: 'Product film · 16:9', src: '/media/video/vidunia-ai.mp4', poster: '/media/video/vidunia-ai.webp', preview: '/media/video/vidunia-ai-loop.mp4', w: 1280, h: 720, silent: false },
  { id: 'raw', title: 'Raw → Edited', tag: 'Video editing · 1:1', src: '/media/video/raw-to-edited.mp4', poster: '/media/video/raw-to-edited.webp', preview: '/media/video/raw-to-edited-loop.mp4', w: 720, h: 720, silent: false },
  { id: 'bing', title: 'Bing Chun — More than just coffee', tag: 'Motion graphics · 9:16', src: '/media/video/bing-chun.mp4', poster: '/media/video/bing-chun.webp', preview: '/media/video/bing-chun-loop.mp4', w: 720, h: 1280, silent: true },
]

export const processSteps = [
  { n: '01', title: 'Discover', text: 'Understanding the idea and identifying the problem.' },
  { n: '02', title: 'Explore', text: 'Researching possibilities and developing concepts.' },
  { n: '03', title: 'Design', text: 'Creating visual direction and user experiences.' },
  { n: '04', title: 'Build', text: 'Turning concepts into functional digital products.' },
  { n: '05', title: 'Refine', text: 'Testing, improving, and polishing the result.' },
]

/**
 * Journey chapters. Intentionally UNDATED — add `date: '2025'` only for milestones
 * you can confirm. "Working with clients" is left out until it can be evidenced.
 */
export const journey: { title: string; text: string; date?: string }[] = [
  { title: 'Learning technology', text: "Started from curiosity — and never stopped. I'm not here to pretend I've figured everything out; I'm here to learn new skills and improve through experience." },
  { title: 'Exploring web development', text: 'Building websites and digital experiences, from interface details to the systems behind them.' },
  { title: 'Creating digital content', text: 'Turning raw footage into visual stories — video editing, photography and videography, graphic design.' },
  { title: 'Building projects', text: 'Moving from ideas to things people can actually use: VIDUNIA, an educational platform, and DigiloomX, my digital creative and technology venture.' },
  { title: 'Developing brands', text: 'Creating meaningful visual identities — from the VIDUNIA wordmark system to my own YOUSUF_EDITOR look.' },
  { title: 'Experimenting with AI', text: 'Exploring AI, automation and digital solutions — including VIDUNIA AI, a study helper inside the platform.' },
]

export const behindScenes = [
  { id: 'b1', type: 'image', src: '/media/images/slide-about.webp', label: 'Design — carousel cover', w: 1080, h: 1080 },
  { id: 'b2', type: 'image', src: '/media/images/vidunia-messages.webp', label: 'Development — VIDUNIA messaging', w: 1440, h: 900 },
  { id: 'b3', type: 'video', src: '/media/video/raw-to-edited-loop.mp4', poster: '/media/video/raw-to-edited.webp', label: 'Editing — raw vs. edit', w: 720, h: 720 },
  { id: 'b4', type: 'image', src: '/media/images/vidunia-lockups.webp', label: 'Identity — lockups & variants', w: 2000, h: 1433 },
  { id: 'b5', type: 'image', src: '/media/images/vidunia-admin.webp', label: 'Development — admin overview', w: 1440, h: 945 },
  { id: 'b6', type: 'image', src: '/media/images/slide-create.webp', label: 'Design — what I create', w: 1080, h: 1080 },
  { id: 'b7', type: 'video', src: '/media/video/bing-chun-loop.mp4', poster: '/media/video/bing-chun.webp', label: 'Motion — brand film', w: 720, h: 1280 },
  { id: 'b8', type: 'image', src: '/media/images/slide-journey.webp', label: 'Design — the journey slide', w: 1080, h: 1080 },
  { id: 'b9', type: 'image', src: '/media/images/vidunia-messages-empty.webp', label: 'Development — empty states', w: 1440, h: 900 },
] as const
