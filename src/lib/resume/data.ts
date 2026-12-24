import { PORTFOLIO_PROJECTS, type PortfolioProject } from '@/lib/websasta/config';

export interface ResumeQuickFact {
  label: string;
  value: string;
  subnote?: string;
}

export interface ResumeHighlight {
  metric: string;
  text: string;
  period: string;
}

export interface ResumeEducationItem {
  year: string;
  degree: string;
  institution: string;
  details?: string;
}

export interface ResumeTimelineItem {
  id: string;
  kind: 'career' | 'education';
  monogram: string;
  startYear: string;
  dateRange: string;
  badgeLabel: string;
  title: string;
  organization: string;
  location: string;
  summary: string;
  highlightPrefix: string;
  highlightMark: string;
  highlightSuffix: string;
  miniStats?: Array<{ value: string; label: string }>;
  tags: string[];
}

export interface ResumeSkillRow {
  skill: string;
  sublabel: string;
  proofBadge: string;
  description: string;
  context: string;
  toolIds: ToolIconId[];
}

export type ToolIconId =
  | 'nextjs'
  | 'react'
  | 'typescript'
  | 'javascript'
  | 'html5'
  | 'css3'
  | 'tailwind'
  | 'framer'
  | 'vercel'
  | 'nodejs'
  | 'cloudflare'
  | 'github'
  | 'canva'
  | 'figma'
  | 'ai'
  | 'wordpress';

export interface ResumeToolItem {
  id: ToolIconId;
  name: string;
  category: 'Frontend' | 'Backend & Cloud' | 'Design & AI';
  accent: string;
}

export interface ResumeWorkflowCard {
  id: string;
  tag: string;
  title: string;
  summary: string;
  badge: string;
}

export interface ResumeProjectEntry extends PortfolioProject {
  year: string;
  roleLabel: string;
  highlightPill: string;
}

export const RESUME_PROFILE = {
  name: 'Owais Ahmad Mir',
  roleTitle: 'Full-Stack Web Developer & Product Designer',
  headline:
    'Frontend & Backend web builder, Framer & Canva designer — mostly using AI and vibe coding to ship fast, modern websites.',
  availability: 'Open to Frontend, Full-Stack & Design roles',
  location: 'Old Barzulla, Srinagar 190005 · Remote / On-site',
  shortLocation: 'Old Barzulla, Srinagar 190005',
  email: 'owaisusuf10@gmail.com',
  emailHref: 'mailto:owaisusuf10@gmail.com',
  phoneDisplay: '+91-9149691391',
  phoneHref: 'tel:+919149691391',
  whatsappDisplay: '+91 9149691391',
  whatsappHref: 'https://wa.me/919149691391',
  portfolioUrl: 'https://owaisism.in',
  portfolioDisplay: 'owaisism.in',
  cvPdfPath: '/owais-ahmad-mir-cv.pdf',
  cvPdfDownloadName: 'Owais-Ahmad-Mir-CV.pdf',
  languages: ['English', 'Urdu', 'Kashmiri', 'Hindi'],
  updatedLabel: 'Updated Dec 2026',
} as const;

export const RESUME_QUICK_FACTS: ResumeQuickFact[] = [
  {
    label: 'Primary Focus',
    value: 'Frontend, Backend & UI Design',
    subnote: 'Next.js, React, APIs, Framer & Canva',
  },
  {
    label: 'Build Approach',
    value: 'AI-Native & Vibe Coding',
    subnote: 'Turning ideas into production sites fast',
  },
  {
    label: 'Cloud & Backend',
    value: 'Vercel, Cloudflare & Node.js',
    subnote: 'Serverless APIs, Zod validation & email pipelines',
  },
  {
    label: 'Based in',
    value: 'Old Barzulla, Srinagar 190005',
    subnote: 'Kashmir, India · Open to remote',
  },
  {
    label: 'Education',
    value: 'BCA (2018 – 2021)',
    subnote: 'University of Kashmir · 12th (2017) · 10th (2015)',
  },
  {
    label: 'Languages',
    value: 'English · Urdu · Kashmiri · Hindi',
    subnote: 'Clear written & client communication',
  },
];

export const RESUME_HIGHLIGHTS: ResumeHighlight[] = [
  {
    metric: '5+',
    text: 'live production client websites shipped across travel, cab booking, solar, and branding',
    period: 'Live Portfolio · owaisism.in',
  },
  {
    metric: 'Full-Stack',
    text: 'modern frontend UI paired with serverless backend APIs, validation, and cloud deployment',
    period: 'Next.js · Node.js · Vercel · Cloudflare',
  },
  {
    metric: 'AI-First',
    text: 'vibe coding + Framer & Canva design workflow — delivering polished sites without bloat',
    period: 'Design · Frontend · Backend',
  },
];

export const RESUME_EDUCATION: ResumeEducationItem[] = [
  {
    year: '2018 – 2021',
    degree: "BCA — Bachelor's in Computer Application",
    institution: 'IITM College, affiliated with the University of Kashmir',
    details: 'Core computer science, programming foundations, databases, and web technologies',
  },
  {
    year: '2017',
    degree: '12th — Higher Secondary',
    institution: 'Candid Higher Secondary School',
    details: 'Completed senior secondary schooling in Srinagar',
  },
  {
    year: '2015',
    degree: '10th — Matriculation',
    institution: 'Islamia Model School',
    details: 'Completed secondary schooling in Srinagar',
  },
];

export const RESUME_TIMELINE: ResumeTimelineItem[] = [
  {
    id: 'websasta-studio',
    kind: 'career',
    monogram: 'W',
    startYear: '2025',
    dateRange: '2025 – Present',
    badgeLabel: 'Full-Stack & Design',
    title: 'Web Developer & AI Product Designer',
    organization: 'WebSasta (owaisism.in)',
    location: 'Srinagar · Remote',
    summary:
      'End-to-end delivery of modern client websites using Next.js, React, Tailwind CSS, Framer, and Canva — backed by serverless API endpoints, schema validation, and Vercel/Cloudflare deployment.',
    highlightPrefix: 'Shipped ',
    highlightMark: '5 live production websites',
    highlightSuffix: ' using AI-assisted vibe coding, responsive UI systems, and backend enquiry pipelines.',
    miniStats: [
      { value: 'Frontend + API', label: 'Next.js, Node & Cloudflare Functions' },
      { value: 'AI + Vibe', label: 'Rapid design-to-deployment workflow' },
    ],
    tags: ['Next.js', 'React', 'JavaScript', 'Vercel', 'Cloudflare', 'Framer', 'Canva', 'Vibe Coding'],
  },
  {
    id: 'edu-bca',
    kind: 'education',
    monogram: 'B',
    startYear: '2018',
    dateRange: '2018 – 2021',
    badgeLabel: 'Graduation',
    title: "BCA — Bachelor's in Computer Application",
    organization: 'IITM College · University of Kashmir',
    location: 'Srinagar',
    summary:
      'Undergraduate computer applications degree covering software fundamentals, web engineering concepts, database management, and problem-solving.',
    highlightPrefix: 'Graduated in ',
    highlightMark: 'Computer Applications',
    highlightSuffix: ' with strong technical and system foundations.',
    tags: ['BCA', 'University of Kashmir', 'Programming', 'Web Foundations'],
  },
  {
    id: 'edu-12th',
    kind: 'education',
    monogram: '12',
    startYear: '2017',
    dateRange: '2017',
    badgeLabel: '12th Grade',
    title: 'Higher Secondary (12th)',
    organization: 'Candid Higher Secondary School',
    location: 'Srinagar',
    summary:
      'Completed senior secondary schooling, building the foundation before pursuing Computer Applications.',
    highlightPrefix: 'Completed ',
    highlightMark: 'Class 12th',
    highlightSuffix: ' at Candid Higher Secondary School.',
    tags: ['Higher Secondary', 'Schooling', '2017'],
  },
  {
    id: 'edu-10th',
    kind: 'education',
    monogram: '10',
    startYear: '2015',
    dateRange: '2015',
    badgeLabel: '10th Grade',
    title: 'Matriculation (10th)',
    organization: 'Islamia Model School',
    location: 'Srinagar',
    summary:
      'Completed secondary school matriculation from Islamia Model School.',
    highlightPrefix: 'Completed ',
    highlightMark: 'Class 10th',
    highlightSuffix: ' at Islamia Model School.',
    tags: ['Matriculation', 'Schooling', '2015'],
  },
];

const PROJECT_DETAILS_BY_ID: Record<
  string,
  { year: string; roleLabel: string; highlightPill: string }
> = {
  'wonderway-travels': {
    year: '2026',
    roleLabel: 'Full-Stack & UI',
    highlightPill: 'Live Kashmir tour & booking site — wonderwaytravels.in',
  },
  'fm-cab-service': {
    year: '2025',
    roleLabel: 'Web & Graphics',
    highlightPill: 'Live cab booking & travel site — fmcabservice.in',
  },
  'map-advertisers': {
    year: '2025',
    roleLabel: 'Frontend & Branding',
    highlightPill: 'Live printing & branding showcase — mapadvertisers.in',
  },
  'kss-ventures': {
    year: '2025',
    roleLabel: 'Web Design',
    highlightPill: 'Live solar & clean energy presence — kssventures.com',
  },
  'the-lost-wonders': {
    year: '2025',
    roleLabel: 'Frontend & UI',
    highlightPill: 'Live Kashmir travel showcase — thelostwonders.in',
  },
};

const DR_TRAMBOO_PROJECT: ResumeProjectEntry = {
  id: 'dr-tramboo',
  number: '02',
  name: "Dr Tramboo's Dental Care",
  industry: 'Healthcare & Dental',
  description:
    'Currently working on this modern dental clinic website featuring treatment services, clinic overview, and direct WhatsApp appointment booking.',
  liveUrl: 'https://dr-tramboo.vercel.app',
  coverImage: '/websasta/projects/drtramboo/live.webp',
  liveScreenshot: '/websasta/projects/drtramboo/live.webp',
  width: 1440,
  height: 810,
  alt: "Dr Tramboo's Dental Care website preview currently in active development",
  artworkType: 'live screenshot',
  accentColor: '#1f63e0',
  themeSurface: '#eef4fd',
  displayOrder: 2,
  year: '2026',
  roleLabel: 'Work in Progress',
  highlightPill: 'Currently working on — preview on dr-tramboo.vercel.app',
};

const MAPPED_LIVE_PROJECTS: ResumeProjectEntry[] = PORTFOLIO_PROJECTS.map((project, idx) => {
  const extra = PROJECT_DETAILS_BY_ID[project.id] ?? {
    year: '2025',
    roleLabel: 'Web & Design',
    highlightPill: `Live website — ${project.liveUrl.replace('https://', '')}`,
  };
  return {
    ...project,
    number: String(idx === 0 ? 1 : idx + 2).padStart(2, '0'),
    displayOrder: idx === 0 ? 1 : idx + 2,
    ...extra,
  };
});

export const RESUME_PROJECTS: ResumeProjectEntry[] = [
  MAPPED_LIVE_PROJECTS[0],
  DR_TRAMBOO_PROJECT,
  ...MAPPED_LIVE_PROJECTS.slice(1),
];

export const RESUME_SKILLS: ResumeSkillRow[] = [
  {
    skill: 'Frontend Engineering',
    sublabel: 'HTML · CSS · JS · Next.js',
    proofBadge: 'Responsive, high-speed interfaces',
    description:
      'Building clean landing pages, multi-page Next.js & React applications, Tailwind layouts, and accessible mobile-first UI.',
    context: '5 live production client websites',
    toolIds: ['html5', 'css3', 'javascript', 'typescript', 'react', 'nextjs', 'tailwind', 'wordpress'],
  },
  {
    skill: 'Backend APIs & Cloud Deploy',
    sublabel: 'Node.js · Cloudflare · Vercel',
    proofBadge: 'End-to-end forms, validation & edge deploy',
    description:
      'Implementing REST/serverless endpoints, Zod input validation, rate limiting, email delivery pipelines, and automated deployments on Vercel & Cloudflare.',
    context: 'Production APIs & static-edge architecture',
    toolIds: ['nodejs', 'vercel', 'cloudflare', 'github'],
  },
  {
    skill: 'Design & AI Vibe Coding',
    sublabel: 'Canva · Framer · Figma · AI',
    proofBadge: 'Mostly using AI to create things',
    description:
      'Designing brand graphics and interactive layouts in Canva, Framer, and Figma — paired with AI-assisted vibe coding (my favorite workflow) to ship fast.',
    context: 'Daily creative & web engineering workflow',
    toolIds: ['framer', 'canva', 'figma', 'ai'],
  },
  {
    skill: 'Languages & Client Delivery',
    sublabel: 'Communication & SEO Setup',
    proofBadge: 'English · Urdu · Kashmiri · Hindi',
    description:
      'Clear requirements alignment, WordPress/DNS/SSL management, technical SEO setup, and dependable client handover across India & remote teams.',
    context: 'Remote & on-site ready',
    toolIds: [],
  },
];

export const RESUME_TOOL_STACK: ResumeToolItem[] = [
  { id: 'html5', name: 'HTML5', category: 'Frontend', accent: '#E34F26' },
  { id: 'css3', name: 'CSS3', category: 'Frontend', accent: '#1572B6' },
  { id: 'javascript', name: 'JavaScript', category: 'Frontend', accent: '#D4B81C' },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend', accent: '#3178C6' },
  { id: 'react', name: 'React', category: 'Frontend', accent: '#087EA4' },
  { id: 'nextjs', name: 'Next.js', category: 'Frontend', accent: '#142038' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', accent: '#06B6D4' },
  { id: 'framer', name: 'Framer', category: 'Design & AI', accent: '#0055FF' },
  { id: 'vercel', name: 'Vercel', category: 'Backend & Cloud', accent: '#142038' },
  { id: 'nodejs', name: 'Node.js', category: 'Backend & Cloud', accent: '#339933' },
  { id: 'cloudflare', name: 'Cloudflare', category: 'Backend & Cloud', accent: '#F38020' },
  { id: 'github', name: 'Git & GitHub', category: 'Backend & Cloud', accent: '#142038' },
  { id: 'canva', name: 'Canva', category: 'Design & AI', accent: '#00C4CC' },
  { id: 'figma', name: 'Figma', category: 'Design & AI', accent: '#A259FF' },
  { id: 'ai', name: 'AI & Vibe Coding', category: 'Design & AI', accent: '#1F63E0' },
  { id: 'wordpress', name: 'WordPress', category: 'Frontend', accent: '#21759B' },
];

export const RESUME_WORKFLOW: ResumeWorkflowCard[] = [
  {
    id: 'ai-vibe-coding',
    tag: 'Favorite',
    title: 'Mostly using AI to create things — vibe coding is my favorite',
    summary:
      'I combine strong visual direction with AI-assisted coding to go from concept to a live Next.js + API website without unnecessary friction.',
    badge: 'AI Workflow',
  },
  {
    id: 'framer-canva-design',
    tag: 'Design Systems',
    title: 'Framer, Figma & Canva for sharp, high-conversion visuals',
    summary:
      'From interactive Framer-style layouts to Canva brand kits and social creatives, every page looks cohesive on desktop and mobile.',
    badge: 'Design',
  },
  {
    id: 'fullstack-shipping',
    tag: 'Full-Stack Ship',
    title: 'Frontend UI + Backend APIs deployed on Vercel & Cloudflare',
    summary:
      'Responsive UI, serverless form/email pipelines, DNS/SSL setup, and clean Lighthouse performance built for real businesses.',
    badge: 'Live Sites',
  },
];
