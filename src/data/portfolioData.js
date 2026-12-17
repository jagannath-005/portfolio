export const PROFILE = {
  name: 'Jagannath B',
  shortName: 'Jagannath',
  initials: 'JB',
  role: 'Full-Stack & AI/ML Builder',
  tagline:
    '3rd-year B.Tech CSE student at MIT Bengaluru building clean full-stack web apps, practical ML models, and containerized systems.',
  location: 'Bengaluru, Karnataka',
  college: 'Manipal Institute of Technology, Bengaluru',
  degree: 'B.Tech in Computer Science & Engineering',
  graduation: '2024 – 2028 (Expected)',
  email: 'jagannathjb05@gmail.com',
  github: 'https://github.com/jagannath-005',
  linkedin: 'https://www.linkedin.com/in/jagannath-b-6b4a47376',
  avatarPath: './avatar-3d.jpg',
  languages: ['English', 'Malayalam', 'Hindi'],
};

export const HIGHLIGHTS = [
  {
    label: 'Education',
    value: '3rd Year CSE',
    sub: 'MIT Bengaluru (2024–2028)',
    category: 'Academic Track',
  },
  {
    label: 'Hackathon',
    value: '2nd Place',
    sub: 'NEXORA Hiring Hackathon · Internloom 2026',
    category: 'Competition',
  },
  {
    label: 'Internship',
    value: 'AI / ML Intern',
    sub: 'QSkill, SR India · Apr–May 2026',
    category: 'Experience',
  },
];

export const PROJECTS = [
  {
    id: 'findit',
    title: 'FindIt — Campus Lost & Found Portal',
    category: 'Full Stack · Group Project',
    badge: 'Collaborative Build',
    previewType: 'findit',
    summary:
      'Centralized, Docker-containerized campus registry enabling students and faculty to report, filter, and reunite lost belongings with persistent storage and photo uploads.',
    roleNote: 'Team Project — Contributor across Full-Stack UI, REST APIs, SQL & Docker',
    stack: ['React 19', 'Vite', 'Tailwind CSS', 'Python / Flask', 'SQLite', 'Docker', 'Nginx'],
    contributions: [
      'Collaborated with teammates to build responsive React UI workflows for reporting, searching, and live category/status filtering.',
      'Contributed to Python/Flask REST API integrations, SQLite relational schema persistence, and secure image upload validation.',
      'Worked within a containerized Docker Compose architecture (Nginx reverse proxy + backend + persistent volume) and Git workflow.',
    ],
    highlights: [
      'Real-time dashboard metrics (Total, Lost, Found, Reunited)',
      'Instant multi-filter search across item category, type, location, and status',
      'Zero-cloud local multi-container deployment via Docker Compose',
    ],
    githubUrl: 'https://github.com/jagannath-005/FindIt-Campus-Lost-Found-Portal',
    demoUrl: null,
  },
  {
    id: 'attendance-ml',
    title: 'ML-Based Student Attendance Prediction System',
    category: 'AI / Machine Learning',
    badge: 'ML Developer',
    previewType: 'ml',
    summary:
      'Machine learning toolkit combining classification and clustering models to forecast class cancellations, assess student attendance risk, and plan safe attendance targets.',
    roleNote: 'Machine Learning Developer',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
    contributions: [
      'Built and evaluated Random Forest, Logistic Regression, and K-Means clustering pipelines for cancellation prediction and student risk segmentation.',
      'Engineered attendance planning algorithms to calculate safe bunk limits, minimum required classes, and projected attendance scenarios.',
      'Handled data preprocessing and exploratory feature analysis using Pandas and NumPy.',
    ],
    highlights: [
      'Multi-model ML workflow: Random Forest + Logistic Regression + K-Means',
      'Actionable scenario calculator for safe margins & target recovery',
      'Structured Python codebase ready for experimentation and evaluation',
    ],
    githubUrl: 'https://github.com/jagannath-005/attendance-ml',
    demoUrl: null,
  },
  {
    id: 'simon-says',
    title: 'Simon Says Game',
    category: 'Frontend · Interactive JS',
    badge: 'DOM & Logic',
    previewType: 'simon',
    summary:
      'Interactive browser memory game featuring randomized color sequences, progressive level scaling, animated visual feedback, and strict user input validation.',
    roleNote: 'Solo Project',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation'],
    contributions: [
      'Designed state-driven sequence generation and step-by-step input matching logic in vanilla JavaScript.',
      'Built responsive keyframe visual animations, live score/high-score tracking, game-over detection, and instant reset flows.',
    ],
    highlights: [
      'Progressive multi-level sequence memory engine',
      'Crisp visual flash cues and clean game-state transitions',
    ],
    githubUrl: 'https://github.com/jagannath-005/Simons-game-js-mini-proj-',
    demoUrl: null,
  },
  {
    id: 'cat-facts',
    title: 'Random Cat Facts',
    category: 'Frontend · REST API',
    badge: 'Async JS',
    previewType: 'cat',
    summary:
      'Lightweight, responsive JavaScript web app that asynchronously fetches and renders random cat facts from a public REST API with smooth UI updates.',
    roleNote: 'Solo Project',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'REST API (Fetch)'],
    contributions: [
      'Implemented asynchronous REST API consumption using JavaScript Fetch API with clean loading and error-handling states.',
      'Styled a clean, responsive single-screen card interface with instant fact refresh interactions.',
    ],
    highlights: [
      'Non-blocking async/await API integration',
      'Minimalist, fast-loading responsive layout',
    ],
    githubUrl: 'https://github.com/jagannath-005/Random-cat-fact',
    demoUrl: null,
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Programming Languages',
    tag: 'Languages',
    iconKey: 'code',
    items: ['Java', 'Python', 'C', 'JavaScript'],
  },
  {
    title: 'Front-End Development',
    tag: 'Frontend',
    iconKey: 'layout',
    items: ['HTML', 'CSS', 'JavaScript (DOM manipulation)'],
  },
  {
    title: 'Back-End Development',
    tag: 'Backend',
    iconKey: 'server',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    title: 'AI and Data',
    tag: 'AI / ML',
    iconKey: 'cpu',
    items: [
      'Machine Learning Basics',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Data Analysis',
    ],
  },
  {
    title: 'Tools & Databases',
    tag: 'Tools & DB',
    iconKey: 'database',
    items: ['Git', 'Docker', 'SQL (MySQL)'],
  },
  {
    title: 'Fundamentals',
    tag: 'CS Core',
    iconKey: 'container',
    items: ['Object-Oriented Programming', 'Data Structures and Algorithms'],
  },
];

export const EXPERIENCE = [
  {
    period: 'Apr 2026 – May 2026',
    title: 'AI / ML Virtual Internship',
    org: 'QSkill, SR India',
    meta: 'Certificate ID: qsai2026041383',
    kind: 'Internship',
    points: [
      'Completed a focused one-month virtual internship on Artificial Intelligence and Machine Learning fundamentals.',
      'Applied ML tools, data workflows, and guided problem-solving techniques across structured mini-projects.',
    ],
  },
  {
    period: '2026',
    title: '2nd Place — NEXORA Hiring Hackathon',
    org: 'Internloom',
    meta: 'Achievement',
    kind: 'Hackathon',
    points: [
      'Secured 2nd position in a competitive hiring hackathon by collaborating under tight deadlines to deliver a working solution.',
    ],
  },
  {
    period: '2024 – 2028 (Expected)',
    title: 'B.Tech in Computer Science & Engineering',
    org: 'Manipal Institute of Technology, Bengaluru',
    meta: '3rd Year Undergraduate',
    kind: 'Education',
    points: [
      'Building a strong foundation in Data Structures & Algorithms, Object-Oriented Programming, Databases, and Full-Stack / AI-ML engineering.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Fundamentals of Java Programming',
    issuer: 'Coursera',
  },
  {
    title: 'Data Analytics Foundations',
    issuer: 'Coursera',
  },
];
