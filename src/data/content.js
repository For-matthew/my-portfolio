// ─────────────────────────────────────────────────────────────
// All portfolio content lives here. Edit text, links, and images
// in this file — the components only handle layout and animation.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Matthew Fajardo',
  fullName: 'Gabrielle Matthew Fajardo',
  role: 'Web Developer',
  location: 'Las Piñas City, Philippines',
  email: 'gabriellematthewfajardo@gmail.com',
  phone: '+63 968-218-9099',
  phoneHref: 'tel:+639682189099',
  github: 'https://github.com/For-matthew',
  linkedin: 'https://www.linkedin.com/in/matthew-fajardo/',
  site: 'https://matthew-fajardo-frontend-web-developer.vercel.app',
  motto: 'while (alive) { code(); coffee(); }',
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'card', label: 'Card' },
  { id: 'contact', label: 'Contact' },
]

export const marqueeWords = [
  'Web Development', 'UI / UX Design', 'React', 'JavaScript', 'Node.js',
  'Serverless APIs', 'PostgreSQL', 'GSAP Animation', 'Responsive Design', 'WordPress',
]

export const services = [
  {
    icon: 'globe',
    title: 'Website Development',
    desc: 'Business sites, portfolios, and landing pages that load fast, look sharp on every screen, and are ready for search engines.',
    points: ['Responsive layouts', 'SEO basics', 'Accessible markup'],
  },
  {
    icon: 'spark',
    title: 'Web Apps & Interactive Experiences',
    desc: 'React apps, learning tools, and browser games with smooth, purposeful animation that keeps people engaged.',
    points: ['React + Vite', 'GSAP & Framer Motion', 'Games & quizzes'],
  },
  {
    icon: 'server',
    title: 'Backend & Integrations',
    desc: 'Serverless APIs, databases, contact forms, email delivery, and workflow automation that connect your site to real data.',
    points: ['Node.js / PHP', 'PostgreSQL / MySQL', 'Google Apps Script'],
  },
  {
    icon: 'wrench',
    title: 'Maintenance & Support',
    desc: 'Content updates, bug fixes, performance tuning, and hosting so your site keeps running smoothly after launch.',
    points: ['Vercel deploys', 'WordPress', 'Troubleshooting'],
  },
]

export const process = [
  { step: '01', title: 'Discover', desc: 'We talk about your goals, your audience, and what success looks like. I gather content and references.' },
  { step: '02', title: 'Design', desc: 'I sketch the structure, then design the interface in Figma so you can see it before a single line of code.' },
  { step: '03', title: 'Build', desc: 'I develop a responsive, accessible site with clean code, testing it on phones, tablets, and desktops.' },
  { step: '04', title: 'Launch & Support', desc: 'I deploy, connect your domain, and stay on hand for updates, fixes, and improvements.' },
]

export const projectFilters = ['All', 'CWS Games', 'Capstone', 'freeCodeCamp']

export const projects = [
  {
    id: 'match-it-right',
    category: 'CWS Games',
    title: 'Match It Right!',
    tagline: 'Bilingual matching game for kids',
    desc: 'A Tagalog and English matching game for CWS activities. Kids connect Column A to Column B over three rounds; every correct pair draws an animated line, and each round ends with confetti and a star rating.',
    role: 'Design, development, and deployment',
    stack: ['React 19', 'Vite', 'Tailwind CSS v4', 'GSAP', 'Magic UI', 'canvas-confetti'],
    images: ['/images/projects/matchit-desktop.png', '/images/projects/matchit-board.png'],
    live: 'https://match-it-right.vercel.app/',
    featured: true,
  },
  {
    id: 'complete-the-words',
    category: 'CWS Games',
    title: 'Complete The Words',
    tagline: 'Fill-in-the-letters Bible quiz',
    desc: 'A quiz-bee style game where kids answer lesson questions by filling in missing letters. It includes clues, tap-to-undo letter tiles, English and Filipino modes, and a confetti finish.',
    role: 'Design, development, and deployment',
    stack: ['React', 'Vite', 'Tailwind CSS', 'canvas-confetti'],
    images: ['/images/projects/quizbee-desktop.png', '/images/projects/quizbee-play.png'],
    live: 'https://complete-the-word-cws.vercel.app/',
  },
  {
    id: 'cws-word-search',
    category: 'CWS Games',
    title: 'CWS Word Search',
    tagline: 'Visitation activity word hunt',
    desc: 'An interactive word search for visitation activities. Players select words on a 12 × 12 grid while the word list updates live, with a reset for the next group of kids.',
    role: 'Design, development, and deployment',
    stack: ['React', 'Vite', 'react-confetti'],
    images: ['/images/projects/wordsearch-desktop.png'],
    live: 'https://word-search-henna.vercel.app/',
  },
  {
    id: 'learnease',
    category: 'Capstone',
    title: 'LearnEase',
    tagline: 'AI-powered e-learning platform',
    desc: 'My capstone: a learning platform with an AI tutor, AI-generated quizzes, progress analytics, and separate student and teacher experiences. I led frontend design, system planning, documentation, and data-flow modeling. Thesis grade: 1.25 (Excellent).',
    role: 'Frontend design, system planning, documentation',
    stack: ['PHP', 'MySQL', 'AI-assisted learning'],
    images: [
      '/images/capstone/landing-hero.png',
      '/images/capstone/features.png',
      '/images/capstone/ai-tutor.png',
      '/images/capstone/review-materials.png',
      '/images/capstone/profile.png',
    ],
    featured: true,
  },
  {
    id: 'product-landing-page',
    category: 'freeCodeCamp',
    title: 'Product Landing Page',
    tagline: 'Responsive Web Design',
    desc: 'A coffee-brand landing page with a fixed nav, hero, and a responsive feature grid.',
    stack: ['HTML', 'CSS'],
    images: ['/images/fcc/product-landing-page.png'],
    live: '/projects/product-landing-page.html',
  },
  {
    id: 'survey-form',
    category: 'freeCodeCamp',
    title: 'Survey Form',
    tagline: 'Responsive Web Design',
    desc: 'A multi-field form with validation, radio groups, checkboxes, and a select menu.',
    stack: ['HTML', 'CSS'],
    images: ['/images/fcc/survey-form.png'],
    live: '/projects/survey-form.html',
  },
  {
    id: 'technical-documentation',
    category: 'freeCodeCamp',
    title: 'Technical Documentation',
    tagline: 'Responsive Web Design',
    desc: 'A sticky-sidebar reference doc covering HTML, CSS, JavaScript, and workflow basics.',
    stack: ['HTML', 'CSS'],
    images: ['/images/fcc/technical-documentation.png'],
    live: '/projects/technical-documentation.html',
  },
  {
    id: 'drum-machine',
    category: 'freeCodeCamp',
    title: 'Drum Machine',
    tagline: 'JavaScript',
    desc: 'A playable drum pad with keyboard support, active-state feedback, and a live display.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    images: ['/images/fcc/drum-machine.png'],
    live: '/projects/drum-machine.html',
  },
  {
    id: 'weather-app',
    category: 'freeCodeCamp',
    title: 'Weather App',
    tagline: 'JavaScript',
    desc: 'A city-based weather lookup using a live API, showing temperature, humidity, wind, and conditions.',
    stack: ['JavaScript', 'REST API'],
    images: ['/images/fcc/weather-app.png'],
    live: '/projects/weather-app.html',
  },
  {
    id: 'photography-exhibit',
    category: 'freeCodeCamp',
    title: 'Photography Exhibit',
    tagline: 'Front End Development Libraries',
    desc: 'A responsive photo gallery grid built with Tailwind CSS utility classes.',
    stack: ['Tailwind CSS', 'HTML'],
    images: ['/images/fcc/photography-exhibit.png'],
    live: '/projects/photography-exhibit.html',
  },
]

// [label, short mark, icon slug from skillIcons.jsx (optional)]
export const skillGroups = [
  {
    title: 'Frontend',
    items: [
      ['HTML5', 'HTML', 'html5'], ['CSS3', 'CSS', 'css3'], ['JavaScript', 'JS', 'javascript'],
      ['React', 'React', 'react'], ['Tailwind CSS', 'TW', 'tailwind'], ['Bootstrap', 'BS', 'bootstrap'],
      ['GSAP', 'GS'], ['Framer Motion', 'FM'],
    ],
  },
  {
    title: 'Backend & Data',
    items: [
      ['Node.js', 'Node', 'nodejs'], ['PHP', 'PHP', 'php'], ['PostgreSQL', 'PG'], ['MySQL', 'SQL'],
      ['Serverless APIs', 'API'], ['Google Apps Script', 'GAS'],
    ],
  },
  {
    title: 'Tools & Platforms',
    items: [
      ['Git / GitHub', 'Git', 'git'], ['Vercel', 'V', 'vercel'], ['VS Code', 'VS'], ['Figma', 'Fig', 'figma'],
      ['WordPress', 'WP', 'wordpress'], ['Canva', 'Ca'], ['EdrawMax', 'ED'],
    ],
  },
  {
    title: 'AI Tools',
    items: [
      ['Claude', 'CL', 'claude'], ['ChatGPT', 'AI'], ['Gemini', 'GE', 'gemini'],
      ['GitHub Copilot', 'CP', 'copilot'], ['Cursor', 'CU', 'cursor'],
    ],
  },
  {
    title: 'Practices',
    items: [
      ['Responsive Design', 'RWD'], ['UI / UX', 'UX'], ['Basic SEO', 'SEO'], ['Cross-Browser Testing', 'QA'],
      ['Systems Analysis', 'SA'], ['Debugging', 'DBG'],
    ],
  },
  {
    title: 'Soft Skills',
    items: [
      ['Problem-solving', 'PS'], ['Teamwork', 'TM'], ['Communication', 'COM'], ['Adaptability', 'AD'],
      ['Content Creation', 'CC'], ['Social Media', 'SM'],
    ],
  },
]

export const journey = [
  {
    type: 'Volunteer',
    period: 'Ongoing',
    title: 'Volunteer Web Developer',
    org: 'CWS — Ecclesiastical District of Metro Manila South',
    points: [
      'Design and build bilingual learning games used by children during CWS activities.',
      'Ship each game end to end: idea, UI, animation, testing on phones, and deployment on Vercel.',
    ],
    tags: ['React', 'GSAP', 'Tailwind CSS', 'Vercel'],
  },
  {
    type: 'Internship',
    period: 'Jan 2026 – May 2026',
    title: 'Web Development & Digital Marketing Intern',
    org: 'Getmeds Philippines, Inc. — Manila',
    points: [
      'Contributed to the design and front-end development of company websites: visual design, content updates, maintenance, and technical improvements.',
      'Digitalized and automated manual departmental workflows with AI tools, Google Workspace, and Google Apps Script.',
      'Provided technical support across departments for system, software, and hardware concerns.',
      'Managed social media and created content, marketing copy, and ad copy aligned with brand voice and platform compliance.',
    ],
    tags: ['Web Development', 'Automation', 'IT Support', 'Content'],
  },
  {
    type: 'Education',
    period: '2022 – 2026',
    title: 'BS Information Systems',
    org: 'Dr. Filemon C. Aguilar Memorial College of Las Piñas',
    points: [
      'Thesis: “AI E-Learning Platform — Study Anywhere, Anytime” (LearnEase), graded 1.25 (Excellent).',
      'Coursework: Systems Analysis & Design, Web Development, Data Structures & Algorithms, HCI, Information Security, AI.',
    ],
    tags: ["Dean's Lister"],
  },
]

export const certifications = [
  { title: 'Responsive Web Design', issuer: 'freeCodeCamp', image: '/images/certs/responsive-web-design.png', href: 'https://www.freecodecamp.org/certification/gabriellematthewfajardo/responsive-web-design-v9' },
  { title: 'JavaScript', issuer: 'freeCodeCamp', image: '/images/certs/javascript.png', href: 'https://www.freecodecamp.org/certification/gabriellematthewfajardo/javascript-v9' },
  { title: 'Front End Development Libraries', issuer: 'freeCodeCamp', image: '/images/certs/front-end-development-libraries.png', href: 'https://www.freecodecamp.org/certification/gabriellematthewfajardo/front-end-development-libraries-v9' },
  { title: 'A2 English for Developers', issuer: 'freeCodeCamp', image: '/images/certs/a2-english-for-developers.png', href: 'https://www.freecodecamp.org/certification/gabriellematthewfajardo/a2-english-for-developers' },
  { title: 'B1 English for Developers', issuer: 'freeCodeCamp', image: '/images/certs/b1-english-for-developers.png', href: 'https://www.freecodecamp.org/certification/gabriellematthewfajardo/b1-english-for-developers' },
  { title: 'Claude 101', issuer: 'Anthropic', image: '/images/certs/claude-101.png' },
  { title: 'Claude Code in Action', issuer: 'Anthropic', image: '/images/certs/claude-code-in-action.png' },
  { title: 'Cookery NC II & Bread and Pastry NC II', issuer: 'TESDA · Certificate of Completion', image: '/images/cookery-nc-ii.png', note: 'Off the clock: discipline, precision, and patience from the kitchen.' },
]

export const nfc = {
  front: '/images/nfc/personal-card.png',
  finishes: [
    { id: 'black', label: 'Matte Black', image: '/images/nfc/onetap-black.png', swatch: '#111214' },
    { id: 'white', label: 'Pearl White', image: '/images/nfc/onetap-white.png', swatch: '#ECECEC' },
    { id: 'carbon', label: 'Carbon', image: '/images/nfc/onetap-carbon.png', swatch: 'repeating-linear-gradient(45deg,#1a1a1a 0 3px,#2a2a2a 3px 6px)' },
    { id: 'silver', label: 'Silver Weave', image: '/images/nfc/onetap-silver.png', swatch: 'repeating-linear-gradient(45deg,#d9d9d9 0 3px,#f2f2f2 3px 6px)' },
  ],
}
