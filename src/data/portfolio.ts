export interface SocialLink {
  label: string;
  handle: string;
  href: string | null;
  available: boolean;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  image?: string;
  mobileImage?: string;
  category: string;
  liveUrl?: string;
  githubUrl?: string;
  inDevelopment?: boolean;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  highlights: string[];
}

export interface SkillGroup {
  code: string;
  title: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export const PROFILE_INFO = {
  name: 'Amirhossein Pourhassan',
  shortBrand: 'AP',
  title: 'Senior Frontend Developer',
  tagline:
    '7+ years engineering enterprise banking SPAs, high-speed BI dashboards, and modern React & Next.js interfaces augmented by AI workflows.',
  location: 'Yerevan, Armenia',
  coordinates: '40.1792° N, 44.4991° E',
  email: 'amir.frontdeveloper@gmail.com',
  phone: '+37455419052',
  cvUrl: '/Amirhossein-Pourhassan-CV.pdf',
  profileImage: '/images/profile.webp',
  logoImage: '/images/logo.png',
};

export const HERO_METRICS = [
  {
    code: '01',
    tag: 'CORE STACK',
    title: 'REACT / NEXT.JS / TS',
    desc: 'Type-safe component systems & SPA architecture.',
  },
  {
    code: '02',
    tag: 'EXPERIENCE',
    title: '7+ YEARS IN PROD',
    desc: 'Enterprise banking platforms & complex BI workflows.',
  },
  {
    code: '03',
    tag: 'PERFORMANCE',
    title: '60% FASTER UI',
    desc: 'Optimized state with Redux, Zustand & RxJS.',
  },
  {
    code: '04',
    tag: 'AI WORKFLOW',
    title: 'CLAUDE & CODEX',
    desc: 'Certified prompt engineering & agentic velocity.',
  },
];

export const FEATURE_STRIP = [
  {
    title: '7+ YEARS EXP',
    subtitle: 'ENTERPRISE & SPA',
    icon: 'globe',
  },
  {
    title: 'REACT & NEXT.JS',
    subtitle: 'TYPESCRIPT FIRST',
    icon: 'spark',
  },
  {
    title: 'AI-AUGMENTED',
    subtitle: 'CLAUDE & CODEX',
    icon: 'cpu',
  },
  {
    title: 'RESPONSIVE UI',
    subtitle: 'PIXEL PRECISION',
    icon: 'shield',
  },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sunap',
    index: '01',
    title: 'SUNAP',
    subtitle: 'Architecture & Design Studio Platform',
    image: '/images/project4.webp',
    mobileImage: '/images/sunap-mobile.png',
    category: 'NEXT.JS / LANDING & ADMIN',
    liveUrl: 'https://www.sunapstudio.com/',
  },
  {
    id: 'orbinex',
    index: '02',
    title: 'ORBINEX',
    subtitle: 'Modern React & TypeScript Admin Dashboard',
    image: '/images/orbinex.jpg',
    mobileImage: '/images/orbinex-mobile.png',
    category: 'REACT / TYPESCRIPT / ZUSTAND',
    liveUrl: 'https://orbinex-admin-dashboard.vercel.app/',
    githubUrl: 'https://github.com/a-pourhasan/react-admin-dashboard',
  },
  {
    id: 'datanest',
    index: '03',
    title: 'DATANEST',
    subtitle: 'Modern Angular Commerce & BI Dashboard',
    image: '/images/datanest.jpg',
    mobileImage: '/images/datanest-mobile.png',
    category: 'ANGULAR / TYPESCRIPT / RXJS',
    liveUrl: 'https://datanest-admin-dashboard.vercel.app/',
    githubUrl: 'https://github.com/a-pourhasan/angular-admin-dashboard',
  },
  {
    id: 'applens',
    index: '04',
    title: 'APPLENS',
    subtitle: 'Currently in active development',
    category: 'IN DEVELOPMENT // COMING SOON',
    inDevelopment: true,
  },
];

export const CORE_STACK_TILES = [
  { code: '01', label: 'REACT / NEXT', detail: 'SPA & SSR' },
  { code: '02', label: 'TYPESCRIPT', detail: 'STRICT MODE' },
  { code: '03', label: 'REDUX / ZUSTAND', detail: 'STATE ENGINE' },
  { code: '04', label: 'AI AGENTS', detail: 'CLAUDE & CODEX' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    code: '01',
    title: 'FRONTEND & FRAMEWORKS',
    items: ['React.js', 'Next.js', 'TypeScript', 'Angular', 'AngularJS', 'JavaScript (ES6+)', 'HTML5 / CSS3'],
  },
  {
    code: '02',
    title: 'STATE & STYLING',
    items: ['Redux Toolkit', 'Zustand', 'RxJS', 'Angular Signals', 'Tailwind CSS', 'Bootstrap', 'Responsive UI'],
  },
  {
    code: '03',
    title: 'ARCHITECTURE & DATA',
    items: ['SPA Architecture', 'Performance Tuning', 'BI Dashboards', 'REST APIs', 'ASP.NET MVC', 'Oracle / SQL'],
  },
  {
    code: '04',
    title: 'AI-ASSISTED DEV',
    items: ['Claude Code', 'Cursor', 'OpenAI Codex', 'Prompt Engineering', 'AI Coding Agents', 'Git / CI-CD'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: 'JUN 2026 – PRESENT',
    role: 'Co-Founder & Software Developer',
    company: 'SUNAP Studio',
    location: 'Yerevan, Armenia',
    highlights: [
      'Built and maintain the studio platform including client and admin dashboards, data management, and online ordering workflows.',
      'Engineer web-based solutions and AI-automated digital workflows supporting operations, SEO, and client delivery.',
    ],
  },
  {
    period: 'MAY 2024 – PRESENT',
    role: 'Front-End Developer',
    company: 'Freelance',
    location: 'Remote / Yerevan',
    highlights: [
      'Develop modern web applications using React, Next.js, Angular, and TypeScript.',
      'Improved data handling performance up to 30% with Redux, Zustand, RxJS, and built dashboards ~60% faster than legacy systems.',
    ],
  },
  {
    period: 'JAN 2019 – AUG 2025',
    role: 'Software Developer',
    company: 'TIDM | Banking & BI Software',
    location: 'Enterprise Systems',
    highlights: [
      'Built and maintained banking SPAs across 10+ business modules using AngularJS, Angular, and ASP.NET MVC.',
      'Delivered 7+ interactive BI dashboards for AML, FIU, Fraud Detection, and Data Warehousing, improving usability by ~35%.',
    ],
  },
  {
    period: 'NOV 2018 – JAN 2019',
    role: 'Web Developer Intern',
    company: 'Smart Trust for the Future',
    location: 'Frontend Engineering',
    highlights: [
      'Built responsive, interactive frontend components and layouts using React and AngularJS.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Prompt Engineering Certificate', issuer: 'Dubai Future Foundation', date: 'Jul 2026' },
  { title: 'ReactJS: From Beginner to Advanced', issuer: 'Specialization', date: 'Feb 2026' },
  { title: 'React Basics', issuer: 'Meta', date: 'Dec 2025' },
  { title: 'Programming with JavaScript', issuer: 'Meta', date: 'Apr 2024' },
  { title: 'HTML and CSS in Depth', issuer: 'Meta', date: 'Jul 2023' },
];

export const EDUCATION = [
  {
    degree: 'MSc in Computer Engineering',
    school: 'University of Isfahan',
    period: '2016 – 2019',
  },
  {
    degree: 'BSc in Computer Engineering',
    school: 'University of Guilan',
    period: '2012 – 2016',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GITHUB',
    handle: '@a-pourhasan',
    href: 'https://github.com/a-pourhasan',
    available: true,
  },
  {
    label: 'LINKEDIN',
    handle: 'in/a-pourhassan',
    href: 'https://www.linkedin.com/in/a-pourhassan',
    available: true,
  },
  {
    label: 'TELEGRAM',
    handle: '@amirpdev',
    href: 'https://t.me/amirpdev',
    available: true,
  },
  {
    label: 'INSTAGRAM',
    handle: '@amir.frontdev',
    href: 'https://www.instagram.com/amir.frontdev?bqrl=dXN1dGt1YWtobGxk',
    available: true,
  },
  {
    label: 'X / TWITTER',
    handle: 'COMING SOON',
    href: null,
    available: false,
  },
];
