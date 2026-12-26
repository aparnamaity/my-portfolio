/**
 * CENTRALIZED PORTFOLIO CONTENT
 * -----------------------------------------------------------------------------
 * Populated with verified public info from GitHub (@aparnamaity) and your
 * provided LinkedIn profile URL.
 *
 * Items wrapped in [brackets] are still placeholders waiting for your details
 * (LinkedIn profile details weren't publicly accessible to auto-import).
 *
 * For images: place files in `/public/images/` and set `image` / `src` to e.g.
 *   "/images/profile.jpg"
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
    'B.Tech CSE (AIML) student at Techno International New Town, Kolkata, who enjoys building software with Python and FastAPI—focused on clean backend architectures, responsive interfaces, and practical developer tools.',
  resumeUrl: '#resume-placeholder',
  profileImage: null, // e.g., '/images/profile.jpg'
  profileImageAlt: 'Aparna Maity portrait photograph',
  aboutImages: [
    {
      src: null, // e.g., '/images/about-1.jpg'
      alt: 'Aparna Maity photo placeholder 01',
      label: 'PHOTO 01',
      hint: 'Add /public/images/about-1.jpg',
    },
    {
      src: null, // e.g., '/images/about-2.jpg'
      alt: 'Aparna Maity photo placeholder 02',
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
  { label: 'GitHub', key: 'github', href: 'https://github.com/aparnamaity' },
  {
    label: 'LinkedIn',
    key: 'linkedin',
    href: 'https://www.linkedin.com/in/aparna-maity-693963432',
  },
  { label: 'Email', key: 'email', href: 'mailto:aparnamaity2609@gmail.com' },
];

/**
 * Hero stat strip (horizontal bordered rows directly under hero CTAs).
 * Uses verified public GitHub counts; update CGPA whenever ready.
 */
export const heroStats = [
  { value: '3', label: 'DEPLOYED APPS' },
  { value: '8', label: 'PUBLIC REPOS' },
  { value: 'AIML', label: 'B.TECH CSE TRACK' },
  { value: '[X.X]', label: 'CGPA [UPDATE]' },
];

export const aboutContent = {
  eyebrow: 'ABOUT ME',
  headingLines: ['WHO', 'I AM.'],
  lead: 'I am a B.Tech CSE (AIML) student at Techno International New Town who loves building software with Python and FastAPI.',
  paragraphs: [
    'Based in Kolkata, India, I focus on crafting clean backend architectures, responsive user interfaces, and aesthetic developer tools. So far I have built and deployed three full-stack web applications—Evently, PennyPetal, and ClubHub.',
    '[Add more about your journey — e.g., what sparked your interest in AI/ML, favorite topics you are exploring right now, and communities or clubs you participate in.]',
  ],
  quote:
    '[Pull quote placeholder — Add a short line that captures your mindset or learning philosophy.]',
  closing:
    'Open to collaborations, hackathons, discussions, and learning opportunities in AI/ML, Python backend development, and full-stack engineering.',
  educationSummary: [
    { label: 'DEGREE', value: 'B.Tech CSE (AIML)' },
    { label: 'INSTITUTION', value: 'Techno International New Town' },
    { label: 'GRADUATION', value: '[Expected Year]' },
  ],
};

/**
 * Journey / Experience timeline entries.
 * Replace placeholders with LinkedIn experience, roles, hackathons, or events.
 */
export const journeyEntries = [
  {
    date: '2026 – 2027',
    title: 'Campus Ambassador',
    organization: "Techkriti'27 – IIT Kanpur",
    type: 'CAMPUS AMBASSADOR',
    shadow: 'purple',
    bullets: [
      "Selected as a Campus Ambassador for Techkriti'27, the annual technical and entrepreneurial festival organized by IIT Kanpur.",
      'Secured Rank #15 among 3,000+ Campus Ambassadors/students.',
      "Representing Techkriti'27 at the campus level and promoting its events, competitions, workshops and initiatives.",
    ],
    tags: ['CAMPUS AMBASSADOR', 'LEADERSHIP', 'COMMUNITY'],
  },
  {
    date: '[MONTH YYYY — PRESENT]',
    title: 'B.Tech CSE (AIML) Student & Builder',
    organization: 'Techno International New Town, Kolkata',
    type: 'EDUCATION / BUILD',
    shadow: 'black',
    bullets: [
      'Built and deployed full-stack web applications using Python, FastAPI, SQLAlchemy, SQLite, React, and Tailwind CSS.',
      '[Add campus clubs, volunteering, labs, or technical events here.]',
    ],
    tags: ['PYTHON', 'FASTAPI', 'FULL-STACK'],
  },
  {
    date: '[MONTH YYYY — MONTH YYYY]',
    title: '[Hackathon / Technical Event Placeholder]',
    organization: '[Event Host / Organizer Name]',
    type: 'HACKATHON',
    shadow: 'purple',
    bullets: [
      '[Outline the problem statement your team explored or built for.]',
      '[Mention your role in the team, prototype built, or final takeaway.]',
    ],
    tags: ['[TAG 01]', '[TAG 02]'],
  },
  {
    date: '[MONTH YYYY — MONTH YYYY]',
    title: '[Experience / Community Role Placeholder]',
    organization: '[Organization / Community Name]',
    type: 'EXPERIENCE',
    shadow: 'black',
    bullets: [
      '[Share responsibilities, workshops, or contributions from LinkedIn.]',
      '[Highlight key learnings or collaborations.]',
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
    degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
    institution: 'Techno International New Town, Kolkata, West Bengal',
    highlight: 'CGPA: [Update CGPA]',
    coursework: [
      '[COURSEWORK 01]',
      '[COURSEWORK 02]',
      '[COURSEWORK 03]',
      '[COURSEWORK 04]',
    ],
  },
  {
    period: '[20XX]',
    degree: '[Higher Secondary (Class XII) Placeholder]',
    institution: '[School Name, City, State]',
    highlight: 'Score: [Update Score]',
    coursework: [],
  },
];

/**
 * Featured projects showcase populated directly from GitHub (@aparnamaity).
 * Drop screenshots into `/public/images/` and update `image` to show previews.
 */
export const projects = [
  {
    index: '01',
    title: 'Evently — Event Discovery & Ticket Booking',
    description:
      'Full-stack event discovery, interactive venue seat selection, and digital QR ticket-booking PWA featuring three role-isolated experiences for Customers, Organizers, and Administrators.',
    problem:
      'Live event discovery often splits seat selection, reservation locking, role permissions, and digital pass verification across disconnected tools.',
    solution:
      'Built an installable React + Vite + FastAPI + SQLAlchemy platform with dynamic venue seat maps, 15-minute atomic seat holds, scannable QR passes, and strict API role isolation.',
    tags: ['REACT', 'VITE', 'TAILWIND CSS', 'FASTAPI', 'PYTHON', 'SQLALCHEMY', 'PWA'],
    image: null, // e.g., '/images/evently.jpg'
    liveUrl: 'https://evently-frontend-vert.vercel.app',
    githubUrl: 'https://github.com/aparnamaity/evently',
    status: 'LIVE',
    shadow: 'black',
  },
  {
    index: '02',
    title: 'PennyPetal — Pastel Expense Tracker',
    description:
      'Responsive personal expense tracker and budget management app designed for students to record spending in Indian Rupees (₹), analyze category habits, and get monthly budget alerts.',
    problem:
      'Many finance apps feel cluttered or overly complex for students trying to track daily expenses and stay within a simple monthly budget.',
    solution:
      'Built a FastAPI + SQLite3 + Pydantic v2 backend paired with an interactive Chart.js dashboard, automated multi-tiered budget alerts, dual light/dark themes, and PWA support.',
    tags: ['PYTHON', 'FASTAPI', 'SQLITE', 'PYDANTIC V2', 'CHART.JS', 'JAVASCRIPT'],
    image: null, // e.g., '/images/pennypetal.jpg'
    liveUrl: 'https://pennypetal.onrender.com',
    githubUrl: 'https://github.com/aparnamaity/PennyPetal',
    status: 'LIVE',
    shadow: 'purple',
  },
  {
    index: '03',
    title: 'ClubHub — Smart Campus Platform',
    description:
      'Full-stack campus club management platform unifying extracurricular club applications, event ticketing with digital passes, collaboration feeds, and verifiable digital achievement badges.',
    problem:
      'Student club directories, membership approvals, event registrations, and achievement tracking are often fragmented across spreadsheets and forms.',
    solution:
      'Engineered a FastAPI + SQLAlchemy platform with bcrypt/JWT authentication, duplicate-safe club approval workflows, Swagger API docs, and a responsive multi-theme frontend.',
    tags: ['PYTHON', 'FASTAPI', 'SQLALCHEMY', 'SQLITE', 'JWT', 'JAVASCRIPT'],
    image: null, // e.g., '/images/clubhub.jpg'
    liveUrl: 'https://club-hub-inky.vercel.app/',
    githubUrl: 'https://github.com/aparnamaity/club-hub',
    status: 'LIVE',
    shadow: 'black',
  },
];

/**
 * Focus Area tiles ("INTELLIGENCE STACK.") — verified domains + editable ML placeholders.
 */
export const intelligenceFocus = [
  { icon: 'code', label: 'PYTHON & APIS' },
  { icon: 'layers', label: 'FULL-STACK WEB' },
  { icon: 'database', label: 'SQL & DATABASES' },
  { icon: 'brain', label: 'AI / ML TRACK' },
  { icon: 'cpu', label: '[ML FOCUS 01]' },
  { icon: 'eye', label: '[ML FOCUS 02]' },
];

/**
 * Categorized Skills / Tool Belt cards populated from verified GitHub repos.
 */
export const skillCategories = [
  {
    title: 'PROGRAMMING LANGUAGES',
    icon: 'code',
    shadow: 'black',
    items: ['Python', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SQL'],
  },
  {
    title: 'FRAMEWORKS & LIBRARIES',
    icon: 'layers',
    shadow: 'purple',
    items: ['FastAPI', 'React', 'Vite', 'Tailwind CSS', 'SQLAlchemy', 'Pydantic v2', 'Chart.js'],
  },
  {
    title: 'AI / ML & BACKEND',
    icon: 'brain',
    shadow: 'black',
    items: ['REST APIs', 'Uvicorn', 'JWT & bcrypt Auth', 'PWA', '[Add ML Libraries]'],
  },
  {
    title: 'DEVELOPER TOOLS',
    icon: 'wrench',
    shadow: 'purple',
    items: ['Git', 'GitHub', 'SQLite', 'Vercel', 'Render'],
  },
];

/**
 * Achievements section: honest milestone & highlight cards (no inflated stats grid).
 */
export const achievementsIntro = {
  eyebrow: 'ACHIEVEMENTS',
  headingLines: ['MILESTONES', '& GROWTH.'],
  subtitle:
    'Highlights and meaningful steps from building projects, learning full-stack fundamentals, and growing toward AI/ML engineering.',
};

export const achievementCards = [
  {
    kind: 'SHIPPED',
    date: '2026',
    title: 'Deployed 3 Full-Stack Web Apps',
    issuer: 'GitHub (@aparnamaity)',
    description:
      'Designed, built, and deployed Evently, PennyPetal, and ClubHub with Python/FastAPI backends live on Vercel and Render.',
    link: 'https://github.com/aparnamaity',
  },
  {
    kind: 'HACKATHON',
    date: '[YEAR]',
    title: '[Hackathon Participation / Highlight Placeholder]',
    issuer: '[Event / Organizer Name]',
    description:
      '[Short placeholder — share your LinkedIn hackathon experience, team role, or key learning here.]',
    link: null,
  },
  {
    kind: 'RECOGNITION',
    date: '[YEAR]',
    title: '[Award / Milestone Title Placeholder]',
    issuer: '[Institution / Organization Name]',
    description:
      '[Short placeholder — add any academic, club, or community recognition you would like featured.]',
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
    '[Share your certificates from LinkedIn or drop images in /public/images/ to showcase verified courses, workshops, and credentials here.]',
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
  { label: 'GitHub', href: 'https://github.com/aparnamaity' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aparna-maity-693963432' },
  { label: '[LeetCode / Other]', href: '#' },
];

export const contactContent = {
  eyebrow: 'CONTACT',
  heading: "Let's Build Something Meaningful.",
  subtitle:
    'Feel free to reach out for collaborations, hackathons, discussions, or just to say hi!',
  email: 'aparnamaity2609@gmail.com',
  phone: '+91 [Phone Placeholder]',
  location: 'Kolkata, West Bengal, India',
};

export const marqueeItems = [
  'APARNA MAITY',
  'ASPIRING AI/ML ENGINEER',
  'PYTHON & FASTAPI',
  'FULL-STACK BUILDER',
  'KOLKATA, INDIA',
];
