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
  //resumeUrl: '#resume-placeholder',
  profileImage: null, // e.g., '/images/profile.jpg'
  profileImageAlt: 'Aparna Maity portrait photograph',
  aboutImages: [
    {
      src: '/images/about-1.jpg',
      alt: 'Aparna Maity photo 01',
      label: 'PHOTO 01',
      hint: 'Add /public/images/about-1.jpg',
    },
    // {
    //   src: '/images/about-2.jpg',
    //   alt: 'Aparna Maity photo 02',
    //   label: 'PHOTO 02',
    //   hint: 'Add /public/images/about-2.jpg',
    // },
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
 * Hero editorial focus strip directly under the hero section.
 */
export const heroStats = [
  { value: '01', label: 'PYTHON & FASTAPI', subtitle: 'REST APIs · Uvicorn · Pydantic v2' },
  { value: '02', label: 'AI / ML EXPLORER', subtitle: 'Prompt Engineering · NumPy' },
  { value: '03', label: 'CORE STACK & DATA', subtitle: 'C · HTML · CSS · SQLAlchemy · SQLite' },
  { value: '04', label: 'SHIP & COLLAB', subtitle: 'Git · GitHub · Vercel · Render' },
];

export const aboutContent = {
  eyebrow: 'ABOUT ME',
  headingLines: ['WHO', 'I AM.'],
  lead: 'I am a B.Tech CSE (AIML) student at Techno International New Town who loves building software with Python and FastAPI.',
  paragraphs: [
    "I'm a first-year CSE (AI & ML) student passionate about software development and exploring the world of AI. Currently, I'm building my development skills, learning modern frameworks, and exploring prompt engineering. My long-term interests lie in Machine Learning, Generative AI, LLMs, and RAG. I enjoy learning by building projects, experimenting with new technologies, and turning ideas into practical solutions.",
  ],
  quote:
    'per aspera ad astra.',
  closing:
    'Open to collaborations, hackathons, discussions, and learning opportunities in AI/ML, Python backend development, and full-stack engineering.',
  educationSummary: [
    { label: 'DEGREE', value: 'B.Tech CSE (AIML)' },
    { label: 'INSTITUTION', value: 'Techno International New Town' },
    { label: 'GRADUATION', value: '2030' },
  ],
};

/**
 * Journey / Experience timeline entries.
 * Replace placeholders with LinkedIn experience, roles, hackathons, or events.
 */
export const journeyEntries = [
  {
    date: "Dec'26 – Present",
    title: 'Campus Ambassador',
    organization: "Techkriti'27 – IIT Kanpur",
    type: 'CAMPUS AMBASSADOR',
    shadow: 'purple',
    bullets: [
      "Selected as a Campus Ambassador for Techkriti'27, the annual technical and entrepreneurial festival organized by IIT Kanpur.",
      'Secured Rank #15 among 3,000+ Campus Ambassadors.',
      "Representing Techkriti'27 at the campus level and promoting its events, competitions, workshops and initiatives.",
    ],
    tags: ['CAMPUS AMBASSADOR', 'LEADERSHIP', 'COMMUNITY'],
  },
];

/**
 * Education cards displayed with solid black year header bar.
 */
export const educationEntries = [
  // {
  //   period: '[2026 — 2030]',
  //   degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
  //   institution: 'Techno International New Town, Kolkata, West Bengal',
  //   highlight: ['CGPA: [Update CGPA]'],
  //   coursework: [
  //     '[COURSEWORK 01]',
  //     '[COURSEWORK 02]',
  //     '[COURSEWORK 03]',
  //     '[COURSEWORK 04]',
  //   ],
  // },
  {
    period: "[Mar'24 — Feb'26]",
    degree: '[Higher Secondary (Class XII) ]',
    institution: '[Bidhannagar Government High School, Kolkata, West Bengal]',
    highlight: ['Percentage: 89%', 'Mathematics: 92', 'Physics: 88'],
    coursework: ["Maintained a strong academic record, especially in Mathematics, Physics."],
  },
  {
    period: "[Jan'19 — Feb'24]",
    degree: '[Madhyamik (Class X) ]',
    institution: '[Laban Hrad Vidyapith For Girls, Kolkata, West Bengal]',
    highlight: ['Percentage: 87%'],
    coursework: ['Achieved 1st rank in Madhyamik in school - Honoured by The Times of India',
      'Maintained a strong academic record, especially in Mathematics, Physics.'],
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
    image: '/images/evently.jpg',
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
    image: '/images/pennypetal.jpg',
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
    image: '/images/clubhub.jpg',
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
  {
    icon: 'writing',
    label: 'PROMPT ENGINEERING',
    description:
      'Crafting structured prompts and system instructions for accurate, reliable LLM outputs.',
  },
  {
    icon: 'code',
    label: 'NUMPY',
    description:
      'Fast numerical computing and multi-dimensional array manipulation for ML workflows.',
  },
  // { icon: 'layers', label: 'FULL-STACK WEB' },
  // { icon: 'database', label: 'SQL & DATABASES' },
  // { icon: 'brain', label: 'AI / ML TRACK' },
  // { icon: 'cpu', label: '[ML FOCUS 01]' },
  // { icon: 'eye', label: '[ML FOCUS 02]' },
];

/**
 * Categorized Skills / Tool Belt cards populated from verified GitHub repos.
 */
export const skillCategories = [
  {
    title: 'PROGRAMMING LANGUAGES',
    icon: 'code',
    shadow: 'black',
    items: ['Python', 'C', 'HTML', 'CSS'],
  },
  {
    title: 'FRAMEWORKS & LIBRARIES',
    icon: 'layers',
    shadow: 'purple',
    items: ['FastAPI', 'SQLAlchemy', 'Pydantic v2'],
  },
  {
    title: 'BACKEND',
    icon: 'brain',
    shadow: 'black',
    items: ['REST APIs', 'Uvicorn', 'JWT & bcrypt Auth'],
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
  // {
  //   kind: 'SHIPPED',
  //   date: '2026',
  //   title: 'Deployed 3 Full-Stack Web Apps',
  //   issuer: 'GitHub (@aparnamaity)',
  //   description:
  //     'Designed, built, and deployed Evently, PennyPetal, and ClubHub with Python/FastAPI backends live on Vercel and Render.',
  //   link: 'https://github.com/aparnamaity',
  // },
  // {
  //   kind: 'HACKATHON',
  //   date: '[YEAR]',
  //   title: '[Hackathon Participation / Highlight Placeholder]',
  //   issuer: '[Event / Organizer Name]',
  //   description:
  //     '[Short placeholder — share your LinkedIn hackathon experience, team role, or key learning here.]',
  //   link: null,
  // },
  {
    kind: 'RECOGNITION',
    date: '2026',
    title: 'Winner at GDG NSEC DOOMSNIGHT ML SPRINT 2026',
    issuer: 'Google Developer Group (GDG) On Campus, NSEC',
    description:
      'Won the Machine Learning project showcasing competition as Team 1CPA, featuring hands-on ML challenges, project development, and final project presentations.',
    //link: null,
  },
];

/**
 * Learning & Credentials section:
 * - `featuredCredentials`: competition wins & major recognitions.
 * - `certificates`: compact participation & course credentials linked to PDFs in `/public/certificates/`.
 *   To add more certificates later, copy the file into `/public/certificates/` and append an object here.
 */
export const certificatesIntro = {
  eyebrow: 'CERTIFICATES',
  headingLines: ['LEARNING', '& CREDENTIALS.'],
  subtitle:
    'Selected recognitions and verified participation certificates. Open any credential directly to inspect the original document.',
};

//export const featuredCredentials = [
//   {
//     id: 'doomsnight-ml-sprint-2026',
//     badge: 'WINNER',
//     date: '2026',
//     title: 'Winner at GDG NSEC DOOMSNIGHT ML SPRINT 2026',
//     issuer: 'Google Developer Group (GDG) On Campus, NSEC',
//     description:
//       'Won the Machine Learning project showcasing competition as Team 1CPA, featuring hands-on ML challenges, project development, and final project presentations.',
//     file: null, // Add PDF/image path under /public/certificates/ when available
//   },
// ];

export const certificates = [
  {
    id: 'techkriti-27-ca',
    index: '01',
    date: 'DECEMBER 2026',
    title: "Techkriti'27 Campus Ambassador Program",
    issuer: 'IIT Kanpur',
    description:
      "Campus Ambassador Program of Techkriti'27, the annual technical and entrepreneurial festival of IIT Kanpur.",
    credentialId: null,
    file: '/certificates/techkriti-27-campus-ambassador.pdf',
  },
  {
    id: 'launchx-esummit-26',
    index: '02',
    date: 'DECEMBER 2026',
    title: "LaunchX – E-Summit'26",
    issuer: 'Unstop, Jadavpur University',
    description:
      "Participated in LaunchX of E-Summit'26 organized by Jadavpur University, Kolkata, as Team 1CPA.",
    credentialId: null,
    file: '/certificates/launchx-esummit-26.pdf',
  },
  {
    id: 'kolkata-tech-workshop-kshitij',
    index: '03',
    date: 'November 2026',
    title: 'Kolkata Tech Workshop',
    issuer: 'Kshitij, IIT Kharagpur',
    description:
      'Attended the Kolkata Tech Workshop organized by Kshitij, the techno-management fest of IIT Kharagpur.',
    credentialId: null,
    file: '/certificates/kolkata-tech-workshop-kshitij.pdf',
  },
  {
    id: 'codesphere-v2',
    index: '04',
    date: 'October 2026',
    title: 'Codesphere V2.0',
    issuer: 'TINT ACM Student Chapter',
    description:
      'GitHub Workshop and Coding Competition in association with IIC TINT at Techno International New Town.',
    credentialId: 'ACMCDSH26/099/047/E',
    file: '/certificates/codesphere-v2.pdf',
  },
  {
    id: 'game-on-imagine-the-impossible',
    index: '05',
    date: 'November 2026',
    title: 'Game On: Imagine the Impossible',
    issuer: 'Google Student Ambassadors (India)',
    description:
      'Product Trial under the Google Student Ambassador Program 2026 creating an original game concept using Gemini and Nano Banana.',
    credentialId: null,
    file: '/certificates/game-on-imagine-the-impossible.pdf',
  },
];

export const codingProfiles = [
  {
    label: 'Instagram Post 01',
    href: 'https://www.instagram.com/p/DhKSqKuK7Lt/?dmpr=MWdkcGdkM3JncjJjdg==',
  },
  {
    label: 'Instagram Post 02',
    href: 'https://www.instagram.com/p/DhXrlKpqcxB/?avpt=MXZjMjZ0dXJtYmRrdQ==',
  },
];

export const contactContent = {
  eyebrow: 'CONTACT',
  heading: "Let's Build Something Meaningful.",
  subtitle:
    'Feel free to reach out for collaborations, hackathons, discussions, or just to say hi!',
  email: 'aparnamaity2609@gmail.com',
  location: 'Kolkata, West Bengal, India',
};

export const marqueeItems = [
  'APARNA MAITY',
  'AI & MACHINE LEARNING',
  'NEURAL NETWORKS',
  'PYTHON & FASTAPI',
  'FULL-STACK BUILDER',
  'KOLKATA, INDIA',
];
