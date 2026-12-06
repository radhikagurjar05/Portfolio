export const PERSONAL_INFO = {
  brandFirstLetter: 'R',
  brandRest: 'ADHIKA',
  fullName: 'Radhika Gurjar',
  firstName: 'RADHIKA',
  roleTitle: 'FULL STACK PYTHON DEVELOPER',
  tagline:
    'Full Stack Python Developer crafting scalable Flask & React web applications, RESTful APIs, SQL databases, and AI-powered products.',
  email: 'gurjarradhika06@gmail.com',
  phone: '+91 9691783862',
  phoneHref: 'tel:+919691783862',
  location: 'Indore, India',
  linkedin: 'https://www.linkedin.com/in/radhika-gurjar2005',
  linkedinLabel: 'radhika-gurjar2005',
  github: 'https://github.com/radhikagurjar05',
  githubLabel: '@radhikagurjar05',
  cgpa: '7.86',
  university: 'Medicaps University',
  dsaCount: '350+',
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'coding-profiles', label: 'Coding' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

export const MARQUEE_ITEMS = [
  'Full Stack Python',
  'Flask Backend',
  'RESTful APIs',
  'React & JavaScript',
  'MySQL & SQLite',
  'Authentication & Security',
  'TensorFlow / Keras',
  'GenAI Integration',
  'Core Java & DSA',
  'Alteryx Workflows',
]

export const ABOUT_CONTENT = {
  paragraphs: [
    'I am a Full Stack Python Developer and Computer Science Engineering undergraduate skilled in Python, Flask, React, JavaScript, SQL, and REST API development.',
    'I specialize in building complete end-to-end web applications — from designing Flask backends, authentication flows, and relational database schemas to integrating AI/ML models and responsive frontends, as demonstrated in JobBridge and LeafScan.',
    'Backed by strong CS fundamentals (350+ DSA problems solved on LeetCode, 5★ Java on HackerRank, and NPTEL Elite DBMS certification), I combine clean backend engineering with strong problem-solving and teamwork.',
  ],
  stats: [
    { value: '350+', label: 'DSA Problems Solved' },
    { value: '5★', label: 'HackerRank Java' },
    { value: '7.86', label: 'B.Tech CGPA' },
  ],
  differentiators: [
    'End-to-end Python full-stack delivery from Flask REST APIs & SQL databases to React & Bootstrap UIs',
    'Hands-on AI & ML model integration inside web apps using TensorFlow/Keras, CNNs, and GenAI',
    'Strong computer science core across DSA, OOP, DBMS, Operating Systems, and Computer Networks',
    'Practical data preparation and analytical workflow automation experience with Alteryx & PowerBI',
  ],
}

export const SKILL_CATEGORIES = [
  {
    id: 'backend',
    title: 'Python & Backend Engineering',
    icon: 'Server',
    skills: ['Python', 'Flask', 'REST API', 'Authentication', 'MySQL', 'SQLite', 'Core Java'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'Layout',
    skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
  },
  {
    id: 'tools',
    title: 'AI, Data & Developer Tools',
    icon: 'Wrench',
    skills: [
      'TensorFlow / Keras',
      'Machine Learning',
      'GenAI',
      'Git',
      'GitHub',
      'VS Code',
      'Jupyter Notebook',
      'PowerBI',
      'Alteryx',
      'MS Excel',
    ],
  },
  {
    id: 'concepts',
    title: 'Core CS Concepts',
    icon: 'Cpu',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
]

export const FOCUS_INTERESTS = [
  'Python Full-Stack Architecture',
  'Flask RESTful APIs',
  'AI & ML Web Integration',
  'Relational Database Design',
  'Competitive Coding & DSA',
]

export const EXPERIENCES = [
  {
    period: 'June 2026 – July 2026',
    role: 'Data Analytics Intern',
    company: 'Medicaps University · Indore',
    current: true,
    bullets: [
      'Completed a summer internship in Alteryx with hands-on exposure to data analytics and workflow automation.',
      'Gained practical understanding of data preparation, processing, and structured analytical workflows.',
      'Strengthened problem-solving, analytical thinking, and technical execution skills.',
    ],
  },
  {
    period: '2023 – Present',
    role: 'Full Stack Python Developer (Academic & Projects)',
    company: 'Medicaps University · Indore',
    current: false,
    bullets: [
      'Architected full-stack Python web apps (JobBridge & LeafScan) using Flask, React, SQLite/MySQL, secure authentication, and RESTful APIs.',
      'Solved 350+ Data Structures & Algorithms problems on LeetCode while earning 5★ in Java and 4★ in C on HackerRank.',
      'Earned NPTEL Elite certification in DBMS (IIT Kharagpur), NPTEL Cloud Computing, and Infosys Springboard HTML/CSS/JS credentials.',
    ],
  },
]

export const PROJECTS = [
  {
    id: 'jobbridge',
    featured: true,
    badge: 'FEATURED PYTHON FULL-STACK PROJECT',
    title: 'JobBridge',
    subtitle: 'AI Job Portal Web Application (Python · Flask · SQL)',
    image: '/project-jobbridge.png',
    imagePosition: 'object-top',
    problem:
      'Job applicants often struggle to gauge how well their resumes pass ATS screening, identify missing role-specific skills, and prepare targeted interview answers.',
    solution:
      'Built a full-stack Python & Flask web application featuring an AI-powered resume analyzer with ATS scoring, automated skill extraction, and resume evaluation. Implemented job-role prediction and skill-gap analysis across 25+ job categories, integrated with secure authentication, role-based interview questions, resume history, and result tracking.',
    tags: ['Python', 'Flask', 'REST API', 'Authentication', 'GenAI / ATS Scoring', 'SQL'],
    liveLabel: 'View Live',
    liveUrl: 'https://jobbridge-me79.onrender.com/',
    ctaLabel: 'View on GitHub',
    ctaUrl: 'https://github.com/radhikagurjar05/JobBridge',
  },
  {
    id: 'leafscan',
    featured: false,
    badge: 'PYTHON + REACT FULL-STACK AI APP',
    title: 'LeafScan',
    subtitle: 'Plant Disease Detection (React · Flask · TensorFlow)',
    image: '/project-leafscan.jpg',
    imagePosition: 'object-center',
    problem:
      'Early identification of crop leaf diseases is time-consuming and typically requires specialist expertise, delaying timely treatment.',
    solution:
      'Developed a full-stack AI-powered plant disease detection platform pairing a React frontend with a Python Flask backend, TensorFlow/Keras, and SQLite, trained on 15,500+ images of Chilli, Mango, and Potato plants using CNN and EfficientNet. Integrated disease prediction, secure authentication, image uploads, prediction history, treatment recommendations, and RESTful APIs.',
    tags: ['Python', 'Flask', 'React', 'TensorFlow / Keras', 'SQLite', 'RESTful APIs'],
    ctaLabel: 'View on GitHub',
    ctaUrl: 'https://github.com/radhikagurjar05/LeafScan-Plant-Disease-Detection',
  },
  {
    id: 'medicart',
    featured: false,
    badge: 'PYTHON FULL-STACK MARKETPLACE',
    title: 'MediCart',
    subtitle: 'Campus Marketplace Platform (Python · Flask · MySQL)',
    image: '/project-medicart-1.jpg',
    images: ['/project-medicart-1.jpg', '/project-medicart-2.jpg'],
    imagePosition: 'object-top',
    problem:
      'University students lacked a secure, campus-verified marketplace to buy, sell, or exchange textbooks, electronics, and essentials within their college community.',
    solution:
      'Engineered a production-ready Flask Application Factory marketplace featuring @medicaps.ac.in email & Google OAuth authentication, multi-faceted search & filters, product exchanges, AJAX wishlists, a Chart.js seller analytics dashboard, Pillow WebP image optimization, and an Admin moderation panel backed by SQLAlchemy & MySQL/SQLite.',
    tags: ['Python', 'Flask', 'SQLAlchemy', 'MySQL / SQLite', 'Google OAuth', 'Chart.js', 'JavaScript'],
    ctaLabel: 'View on GitHub',
    ctaUrl: 'https://github.com/radhikagurjar05/MediCart',
  },
]

// Update profile URLs below with your exact @username handles anytime
export const CODING_PROFILES = [
  {
    id: 'leetcode',
    platform: 'LeetCode',
    badge: '350+ DSA SOLVED',
    headline: '350+ Problems Solved',
    subtitle: 'Continuous Daily DSA Practice',
    highlights: [
      'Solved 350+ problems across Arrays, Strings, Trees, Graphs & Dynamic Programming',
      'Focus on optimal time/space complexity in Python & Java',
    ],
    tags: ['DSA', 'Algorithms', 'Python / Java'],
    url: 'https://leetcode.com/',
    ctaLabel: 'Visit LeetCode',
    accentColor: '#f59e0b',
  },
  {
    id: 'hackerrank',
    platform: 'HackerRank',
    badge: '5★ JAVA · 4★ C',
    headline: '5★ Java & 4★ C',
    subtitle: 'Verified Language & Problem Badges',
    highlights: [
      'Earned 5 Star Gold Badge in Core Java programming',
      'Earned 4 Star Badge in C & foundational problem solving',
    ],
    tags: ['5★ Java', '4★ C', 'Problem Solving'],
    url: 'https://www.hackerrank.com/',
    ctaLabel: 'Visit HackerRank',
    accentColor: '#10b981',
  },
  {
    id: 'gfg',
    platform: 'GeeksforGeeks',
    badge: 'DSA & CS CORE',
    headline: 'GFG Coding Profile',
    subtitle: 'Data Structures & Interview Prep',
    highlights: [
      'Practicing standard DSA patterns, SQL queries, and CS core fundamentals',
      'Strengthening OOP, DBMS, OS & Computer Networks concepts',
    ],
    tags: ['GFG Practice', 'DSA', 'CS Fundamentals'],
    url: 'https://www.geeksforgeeks.org/profile/gurjarrap680?tab=activity',
    ctaLabel: 'Visit GeeksforGeeks',
    accentColor: '#22c55e',
  },
]

export const ACHIEVEMENTS = [
  {
    badge: 'IIT KHARAGPUR · ELITE',
    title: 'DBMS Certification',
    issuer: 'NPTEL Elite Certification',
    detail: 'Database Management System credential demonstrating strong SQL, relational modeling, and indexing mastery.',
    accent: 'primary',
  },
  {
    badge: 'CLOUD COMPUTING',
    title: 'NPTEL Cloud Computing',
    issuer: 'NPTEL Certification',
    detail: 'Verified foundations in cloud architectures, virtualization, distributed systems, and service models.',
    accent: 'secondary',
  },
  {
    badge: 'WEB FUNDAMENTALS',
    title: 'HTML / CSS / JS',
    issuer: 'Infosys Springboard',
    detail: 'Certified proficiency across core frontend standards, responsive layout structure, and interactive JavaScript.',
    accent: 'primary',
  },
  {
    badge: 'COMPETITIVE CODING',
    title: '5★ Java & 4★ C',
    issuer: 'HackerRank',
    detail: 'Earned 5 Star badge in Core Java and 4 Star badge in C through algorithmic problem-solving challenges.',
    accent: 'secondary',
  },
  {
    badge: 'PROBLEM SOLVING',
    title: '350+ DSA Problems',
    issuer: 'LeetCode',
    detail: 'Solved 350+ Data Structures & Algorithms problems with continuous daily practice across trees, graphs, and DP.',
    accent: 'primary',
  },
]

export const EDUCATION = [
  {
    degree: 'B.Tech – Computer Science Engineering',
    institution: 'Medicaps University, Indore',
    period: '2023 – Present',
    score: 'CGPA: 7.86',
  },
  {
    degree: '12th MP Board',
    institution: 'Imperial Public School, Khirkiya',
    period: '2022 – 2023',
    score: '80.2%',
  },
  {
    degree: '10th MP Board',
    institution: "St. Jude's Co-ed School, Khirkiya",
    period: '2020 – 2021',
    score: '89%',
  },
]
