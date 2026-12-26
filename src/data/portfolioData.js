/**
 * CENTRALIZED PORTFOLIO CONTENT
 * -----------------------------------------------------------------------------
 * Replace any placeholder values inside this file with your real details.
 * No layout or styling files need to be edited when updating your content.
 *
 * For images: place your files in `/public/images/` and set `src` to e.g.
 *   "/images/profile.jpg"
 * When `image` is null/empty, a clean editorial placeholder frame is rendered.
 */

export const siteMeta = {
  fullName: 'APARNA MAITY',
  firstName: 'APARNA',
  lastName: 'MAITY',
  initials: 'AM',
  role: 'ASPIRING AI/ML ENGINEER',
  watermarkText: 'APARNA',
  year: new Date().getFullYear(),
  copyrightName: 'Aparna Maity',
  heroIntro:
    '[Short introduction placeholder — replace with 2–3 sentences describing who you are, what excites you about AI/ML, and what you are currently building or exploring.]',
  resumeUrl: '#resume-placeholder',
  profileImage: null, // e.g., '/images/profile.jpg'
  profileImageAlt: 'Aparna Maity profile photograph placeholder',
  aboutImages: [
    {
      src: null, // e.g., '/images/about-1.jpg'
      alt: 'Personal photo placeholder 01',
      label: 'PHOTO 01',
      hint: 'Add /public/images/about-1.jpg',
    },
    {
      src: null, // e.g., '/images/about-2.jpg'
      alt: 'Personal photo placeholder 02',
      label: 'PHOTO 02',
      hint: 'Add /public/images/about-2.jpg',
    },
  ],
};

export const navLinks = [
  { number: '01', label: 'ABOUT', href: '#about' },
  { number: '02', label: 'JOURNEY', href: '#journey' },
  { number: '03', label: 'PROJECTS', href: '#projects' },
  { number: '04', label: 'SKILLS', href: '#skills' },
  { number: '05', label: 'ACHIEVEMENTS', href: '#achievements' },
  { number: '06', label: 'CERTIFICATES', href: '#certificates' },
  { number: '07', label: 'CONTACT', href: '#contact' },
];

export const socialLinks = [
  { label: 'GitHub', key: 'github', href: 'https://github.com/your-username' },
  { label: 'LinkedIn', key: 'linkedin', href: 'https://linkedin.com/in/your-profile' },
  { label: 'Email', key: 'email', href: 'mailto:your.email@example.com' },
];

/**
 * Hero stat strip (horizontal bordered rows directly under hero CTAs).
 * Update `value` and `label` with your verified numbers.
 */
export const heroStats = [
  { value: '[X.X]', label: 'ACADEMIC SCORE' },
  { value: '[X]×', label: 'HACKATHON HIGHLIGHTS' },
  { value: '[XX]+', label: 'PROJECTS / MODELS' },
  { value: '[XXX]+', label: 'PROBLEMS / CONTRIBUTIONS' },
];

export const aboutContent = {
  eyebrow: 'ABOUT ME',
  headingLines: ['WHO', 'I AM.'],
  lead: '[Bold lead statement placeholder — summarize your curiosity for AI/ML and how you approach turning ideas into practical systems.]',
  paragraphs: [
    '[Paragraph 01 placeholder — Share your academic background, where you are studying, and what first drew you toward computer science, data, and machine learning.]',
    '[Paragraph 02 placeholder — Describe your developer journey so far: learning foundations, experimenting with projects, collaborating with peers, and areas you are eager to grow into.]',
  ],
  quote:
    '[Pull quote placeholder — Add a short line that captures your mindset, work ethic, or learning philosophy.]',
  closing:
    '[Closing note placeholder — Briefly mention what kind of internships, research projects, hackathons, or collaborations you are open to.]',
  educationSummary: [
    { label: 'DEGREE', value: '[Your Degree & Major]' },
    { label: 'INSTITUTION', value: '[Your College / University]' },
    { label: 'GRADUATION', value: '[Expected Year]' },
  ],
};

/**
 * Journey / Experience timeline entries.
 * Replace each item with real roles, hackathons, events, or milestones.
 */
export const journeyEntries = [
  {
    date: '[MONTH YYYY — PRESENT]',
    title: '[Role / Experience Title Placeholder]',
    organization: '[Organization / Lab / Club Name]',
    type: 'EXPERIENCE',
    shadow: 'black',
    bullets: [
      '[Describe a key responsibility, experiment, or contribution here.]',
      '[Highlight measurable impact, learning outcome, or collaboration.]',
    ],
    tags: ['[TAG 01]', '[TAG 02]', '[TAG 03]'],
  },
  {
    date: '[MONTH YYYY — MONTH YYYY]',
    title: '[Hackathon / Technical Event Placeholder]',
    organization: '[Event Host / Organizer Name]',
    type: 'HACKATHON',
    shadow: 'purple',
    bullets: [
      '[Outline the problem statement your team explored or built for.]',
      '[Mention your role in the team, prototype built, or final outcome.]',
    ],
    tags: ['[TAG 01]', '[TAG 02]', '[TAG 03]'],
  },
  {
    date: '[MONTH YYYY — MONTH YYYY]',
    title: '[Participation / Community Role Placeholder]',
    organization: '[Community / Workshop / Program Name]',
    type: 'COMMUNITY',
    shadow: 'black',
    bullets: [
      '[Share what you contributed, learned, or organized during this program.]',
      '[Add links or notable takeaways once finalized.]',
    ],
    tags: ['[TAG 01]', '[TAG 02]'],
  },
];

/**
 * Education cards displayed with solid black year header bar.
 */
export const educationEntries = [
  {
    period: '[20XX — 20XX]',
    degree: '[Bachelor Degree / Major Placeholder]',
    institution: '[University / Institute Name, City, State]',
    highlight: 'CGPA: [X.X / 10]',
    coursework: [
      '[COURSEWORK 01]',
      '[COURSEWORK 02]',
      '[COURSEWORK 03]',
      '[COURSEWORK 04]',
      '[COURSEWORK 05]',
      '[COURSEWORK 06]',
    ],
  },
  {
    period: '[20XX]',
    degree: '[Higher Secondary / School Qualification Placeholder]',
    institution: '[School Name, City, State]',
    highlight: 'Score: [XX%]',
    coursework: [],
  },
];

/**
 * Featured projects showcase.
 * Replace placeholders with real descriptions, tech stacks, images, and links.
 */
export const projects = [
  {
    index: '01',
    title: '[Project Title 01]',
    description:
      '[Concise one-to-two sentence overview explaining what this project does and who it is built for.]',
    problem:
      '[Briefly describe the core challenge or real-world gap this project addresses.]',
    solution:
      '[Explain the approach, model/architecture idea, or workflow you built to solve it.]',
    tags: ['[TECH 01]', '[TECH 02]', '[TECH 03]', '[TECH 04]'],
    image: null, // e.g., '/images/project-1.jpg'
    liveUrl: null, // e.g., 'https://your-live-demo.com'
    githubUrl: 'https://github.com/your-username/project-1',
    status: 'ADD LIVE LINK',
    shadow: 'black',
  },
  {
    index: '02',
    title: '[Project Title 02]',
    description:
      '[Concise one-to-two sentence overview explaining what this project does and what makes it interesting.]',
    problem:
      '[Briefly describe the problem statement or dataset challenge this project targets.]',
    solution:
      '[Explain your technical approach, evaluation plan, or key implementation details.]',
    tags: ['[TECH 01]', '[TECH 02]', '[TECH 03]'],
    image: null, // e.g., '/images/project-2.jpg'
    liveUrl: null,
    githubUrl: 'https://github.com/your-username/project-2',
    status: 'IN DEVELOPMENT',
    shadow: 'purple',
  },
  {
    index: '03',
    title: '[Project Title 03]',
    description:
      '[Concise one-to-two sentence overview explaining the goal, scope, and core capability of this project.]',
    problem:
      '[Briefly describe the bottleneck, user need, or research question behind this work.]',
    solution:
      '[Outline the pipeline, interface, or ML system you designed to address it.]',
    tags: ['[TECH 01]', '[TECH 02]', '[TECH 03]', '[TECH 04]'],
    image: null, // e.g., '/images/project-3.jpg'
    liveUrl: null,
    githubUrl: 'https://github.com/your-username/project-3',
    status: 'ADD LIVE LINK',
    shadow: 'black',
  },
];

/**
 * AI/ML Focus Area tiles ("INTELLIGENCE STACK.") matching reference 2-col/3-col grid.
 */
export const intelligenceFocus = [
  { icon: 'brain', label: '[FOCUS AREA 01]' },
  { icon: 'cpu', label: '[FOCUS AREA 02]' },
  { icon: 'eye', label: '[FOCUS AREA 03]' },
  { icon: 'message', label: '[FOCUS AREA 04]' },
  { icon: 'database', label: '[FOCUS AREA 05]' },
  { icon: 'layers', label: '[FOCUS AREA 06]' },
];

/**
 * Categorized Skills / Tool Belt cards with alternating black & purple offset shadows.
 */
export const skillCategories = [
  {
    title: 'PROGRAMMING LANGUAGES',
    icon: 'code',
    shadow: 'black',
    items: ['[Language 01]', '[Language 02]', '[Language 03]', '[Language 04]'],
  },
  {
    title: 'FRAMEWORKS & LIBRARIES',
    icon: 'layers',
    shadow: 'purple',
    items: ['[Framework 01]', '[Framework 02]', '[Library 01]', '[Library 02]'],
  },
  {
    title: 'AI / ML TECHNOLOGIES',
    icon: 'brain',
    shadow: 'black',
    items: ['[AI/ML Tool 01]', '[AI/ML Tool 02]', '[AI/ML Tool 03]', '[AI/ML Tool 04]'],
  },
  {
    title: 'DEVELOPER TOOLS',
    icon: 'wrench',
    shadow: 'purple',
    items: ['[Tool 01]', '[Tool 02]', '[Tool 03]', '[Tool 04]'],
  },
];

/**
 * Achievements section: honest milestone & highlight cards (no inflated stats grid).
 */
export const achievementsIntro = {
  eyebrow: 'ACHIEVEMENTS',
  headingLines: ['MILESTONES', '& GROWTH.'],
  subtitle:
    '[Subtitle placeholder — share hackathons, academic milestones, recognitions, or meaningful steps in your learning journey so far.]',
};

export const achievementCards = [
  {
    kind: 'HACKATHON',
    date: '[YEAR]',
    title: '[Hackathon Participation / Highlight Placeholder]',
    issuer: '[Event / Organizer Name]',
    description:
      '[Short placeholder describing the problem your team tackled, what you learned, or any recognition received.]',
    link: null,
  },
  {
    kind: 'MILESTONE',
    date: '[YEAR]',
    title: '[Personal / Academic Milestone Placeholder]',
    issuer: '[Institution / Community Name]',
    description:
      '[Short placeholder highlighting a project shipped, event volunteered at, or personal goal achieved.]',
    link: null,
  },
  {
    kind: 'RECOGNITION',
    date: '[YEAR]',
    title: '[Award / Recognition Title Placeholder]',
    issuer: '[Organization / Program Name]',
    description:
      '[Short placeholder describing why this highlight was earned or what stood out.]',
    link: null,
  },
];

/**
 * Certificates section: dedicated cards for courses, workshops & credentials.
 * Drop certificate images into `/public/images/` and set `image` to e.g. '/images/cert-1.jpg'.
 */
export const certificatesIntro = {
  eyebrow: 'CERTIFICATES',
  headingLines: ['LEARNING', '& CREDENTIALS.'],
  subtitle:
    '[Subtitle placeholder — verified courses, workshops, bootcamps, and hands-on programs completed along the way.]',
};

export const certificates = [
  {
    index: '01',
    date: '[MONTH YYYY]',
    title: '[Certificate Title 01 Placeholder]',
    issuer: '[Issuing Platform / Institution]',
    image: null, // e.g., '/images/cert-1.jpg'
    credentialId: '[ID Placeholder]',
    skills: ['[TOPIC 01]', '[TOPIC 02]'],
    credentialUrl: null,
    shadow: 'black',
  },
  {
    index: '02',
    date: '[MONTH YYYY]',
    title: '[Certificate Title 02 Placeholder]',
    issuer: '[Issuing Platform / Institution]',
    image: null, // e.g., '/images/cert-2.jpg'
    credentialId: '[ID Placeholder]',
    skills: ['[TOPIC 01]', '[TOPIC 02]'],
    credentialUrl: null,
    shadow: 'purple',
  },
  {
    index: '03',
    date: '[MONTH YYYY]',
    title: '[Certificate Title 03 Placeholder]',
    issuer: '[Issuing Platform / Institution]',
    image: null, // e.g., '/images/cert-3.jpg'
    credentialId: '[ID Placeholder]',
    skills: ['[TOPIC 01]', '[TOPIC 02]'],
    credentialUrl: null,
    shadow: 'black',
  },
];

export const codingProfiles = [
  { label: '[Platform 01]', href: '#' },
  { label: '[Platform 02]', href: '#' },
  { label: '[Platform 03]', href: '#' },
];

export const contactContent = {
  eyebrow: 'CONTACT',
  heading: "Let's Build Something Meaningful.",
  subtitle:
    '[Contact subtitle placeholder — let visitors know what opportunities, collaborations, or conversations you welcome.]',
  email: 'your.email@example.com',
  phone: '+91 [Phone Placeholder]',
  location: '[City, State, India]',
};

export const marqueeItems = [
  'APARNA MAITY',
  'ASPIRING AI/ML ENGINEER',
  'MACHINE LEARNING',
  'BUILD & LEARN',
  'OPEN TO COLLABORATION',
];
