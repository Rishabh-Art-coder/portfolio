export const PROFILE = {
  name: 'Rishabh Malviya',
  role: 'Full Stack / MERN Developer',
  location: 'Bhopal, Madhya Pradesh',
  phone: '+91-8839133524',
  email: 'rishabhmalviya147@gmail.com',
  githubUrl: 'https://github.com/Rishabh-Art-coder',
  githubHandle: 'github.com/Rishabh-Art-coder',
  linkedinUrl: 'https://www.linkedin.com/in/rishabh-malviya-dev',
  linkedinHandle: 'linkedin.com/in/rishabh-malviya-dev',
  leetcodeUrl: 'https://leetcode.com/u/rishabh_23-1/',
  leetcodeHandle: 'leetcode.com/u/rishabh_23-1',
  resumeUrl: '/Rishabh_Malviya_Resume.pdf',
  resumeFileName: 'Rishabh_Malviya_Resume.pdf',
  educationBadge: 'IES University • CGPA 8.25',
  availability: 'Open to Internships & Full-Stack Roles • B.Tech CSE (2027)',
  summary:
    'Final-year B.Tech CSE student (8.25 CGPA) with hands-on experience building end-to-end MERN applications focused on clean architecture, secure authentication, and practical AI integration. Skilled in RESTful API design, database modeling, and analytical problem-solving, with strong ownership from concept to live deployment. Highly adaptable with proven team-leading and communication skills, looking to contribute as a Full-Stack or Software Developer in a collaborative engineering team.',
  stats: [
    { value: 'MERN', label: 'Primary Stack' },
    { value: '8.25', label: 'B.Tech CGPA' },
    { value: '2', label: 'Full-Stack Apps' },
    { value: '4+', label: 'Certifications' }
  ]
};

export const NAV_ITEMS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Credentials', href: '#credentials', id: 'credentials' },
  { label: 'Contact', href: '#contact', id: 'contact' }
];

export const ENGINEERING_PILLARS = [
  {
    id: 'mern',
    title: 'MERN & Redux Architecture',
    description:
      'End-to-end full-stack development using MongoDB, Express.js, React.js, Node.js, Tailwind CSS, and Redux Toolkit for predictable client state.'
  },
  {
    id: 'mvc',
    title: 'Secure MVC & REST APIs',
    description:
      'Strict MVC code separation, optimized Mongoose schemas, JWT authentication, session management, OTP verification, and role-based access control.'
  },
  {
    id: 'llm',
    title: 'AI & LLM Integration',
    description:
      'Integrating AI and Large Language Models with structured prompt engineering to deliver context-aware product assistance and recommendations.'
  },
  {
    id: 'cs',
    title: 'CS Fundamentals & Java',
    description:
      'Solid problem-solving grounded in Core Java, Data Structures & Algorithms, Object-Oriented Programming, DBMS, and relational SQL queries.'
  }
];

export const SKILL_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & DB' },
  { id: 'languages', label: 'Languages & CS' },
  { id: 'tools', label: 'Tools & AI' },
  { id: 'soft', label: 'Soft Skills' }
];

export const SKILL_GROUPS = [
  {
    id: 'core-lang',
    category: 'languages',
    tag: 'Languages',
    title: 'Core Programming',
    items: ['Java', 'JavaScript (ES6+)', 'SQL', 'Python (Basics)']
  },
  {
    id: 'cs-concepts',
    category: 'languages',
    tag: 'Concepts',
    title: 'CS Foundations',
    items: ['Data Structures & Algorithms', 'OOPs', 'DBMS']
  },
  {
    id: 'frontend-ui',
    category: 'frontend',
    tag: 'Frontend',
    title: 'UI & State Management',
    items: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'HTML5', 'CSS3', 'Responsive UI', 'State Management']
  },
  {
    id: 'backend-api',
    category: 'backend',
    tag: 'Backend',
    title: 'APIs, Security & Architecture',
    items: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'CRUD Operations',
      'MVC Architecture',
      'Middleware',
      'JWT Authentication',
      'Session Management',
      'OTP Verification',
      'RBAC'
    ]
  },
  {
    id: 'database-layer',
    category: 'backend',
    tag: 'Database',
    title: 'Data Modeling',
    items: ['MongoDB', 'Mongoose', 'PostgreSQL', 'Schema Design', 'CRUD Operations']
  },
  {
    id: 'tools-cloud',
    category: 'tools',
    tag: 'Tools & Deployment',
    title: 'Workflow, Cloud & AI',
    items: ['Git', 'GitHub', 'Version Control', 'Vercel', 'Render', 'AI Integration', 'LLM Prompting', 'Debugging']
  },
  {
    id: 'soft-skills',
    category: 'soft',
    tag: 'Soft Skills',
    title: 'Team & Execution',
    items: ['Problem-Solving', 'Agile Collaboration', 'Adaptability & Continuous Learning', 'Fast Learner']
  }
];

/**
 * Add your deployed live URLs and individual GitHub repository URLs below.
 * Leaving liveUrl or repoUrl empty safely hides the broken button or falls back to your GitHub profile.
 */
export const PROJECTS = [
  {
    id: 'gen-axis',
    index: '01',
    badge: 'Full Stack E-Commerce + LLM',
    accent: 'emerald',
    featured: true,
    previewType: 'gen-axis',
    title: 'Gen-Axis',
    role: 'Full Stack MERN Developer',
    tagline: 'MERN E-Commerce Platform with Redux Toolkit & AI Product Assistance',
    liveUrl: 'https://gen-axis-topaz.vercel.app/',
    repoUrl: '', // Paste exact Gen-Axis GitHub repository URL here if you want a direct repo link
    displayDomain: 'gen-axis-topaz.vercel.app',
    description:
      'Scalable full-stack e-commerce web application built on the MERN stack (MongoDB, Express.js, React.js, Node.js) with centralized Redux Toolkit state management, JWT-protected APIs, and LLM-powered product assistance.',
    highlights: [
      'Developed RESTful APIs with Node.js and Express.js backed by MongoDB to handle catalog retrieval, cart persistence, and authenticated user actions.',
      'Centralized application state with Redux Toolkit and enforced protected routing and API access through JWT authentication middleware.',
      'Embedded an AI-powered shopping assistant using structured LLM prompting to surface relevant, context-aware product recommendations.'
    ],
    stack: ['React.js', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'AI Integration'],
    architectureModal: {
      eyebrow: 'Full Stack MERN + LLM E-Commerce',
      summary:
        'Scalable full-stack e-commerce web application built with the MERN stack, pairing centralized Redux Toolkit state management and JWT-authenticated RESTful APIs with LLM-powered product assistance.',
      points: [
        'Frontend built in React.js with Redux Toolkit managing cart, product catalog, and user session state predictably.',
        'Backend powered by Node.js and Express.js exposing RESTful APIs for product listings, cart operations, and user interactions.',
        'MongoDB persistence layer coupled with JWT-based authentication for secure route and API access.',
        'LLM-powered product assistance utilizing structured prompt engineering to deliver context-aware recommendations and enhance user engagement.'
      ],
      stack: [
        'React.js',
        'Redux Toolkit',
        'Node.js',
        'Express.js',
        'MongoDB',
        'JWT Authentication',
        'AI Integration / LLMs'
      ]
    }
  },
  {
    id: 'primestay',
    index: '02',
    badge: 'MVC Web Platform + RBAC',
    accent: 'cyan',
    featured: true,
    previewType: 'primestay',
    title: 'PrimeStay',
    role: 'Full Stack Backend & MVC Developer',
    tagline: 'Production-Ready Stay & Host Management Platform',
    liveUrl: 'https://prime-stay-bkqk.vercel.app/',
    repoUrl: '', // Paste exact PrimeStay GitHub repository URL here if you want a direct repo link
    displayDomain: 'prime-stay-bkqk.vercel.app',
    description:
      'Full-stack stay and host management platform engineered with strict Model-View-Controller (MVC) separation across routes, controllers, PostgreSQL models, and React.js components for clean maintainability and backend scalability.',
    highlights: [
      'Built RESTful CRUD APIs and structured PostgreSQL schemas supporting property listings, user accounts, and relational host management operations.',
      'Implemented multi-step authentication combining server-side session handling with OTP verification to safeguard account access.',
      'Enforced Role-Based Access Control (RBAC) middleware to isolate guest and host permissions across protected platform routes.'
    ],
    stack: ['Node.js', 'Express.js', 'React.js', 'PostgreSQL', 'Tailwind CSS', 'OTP & RBAC'],
    architectureModal: {
      eyebrow: 'Strict MVC Architecture + RBAC Platform',
      summary:
        'Full-stack PrimeStay web application engineered around strict Model-View-Controller (MVC) separation for backend scalability, secure authentication workflows, and production-ready user and host management.',
      points: [
        'Strict MVC code separation across Node.js, Express.js routes/controllers, PostgreSQL models, and React.js components styled with Tailwind CSS.',
        'High-performance REST APIs supporting streamlined CRUD operations with structured PostgreSQL schemas.',
        'Multi-step authentication workflows featuring server-side session management and OTP verification.',
        'Role-based access control (RBAC) enforcing clean permission boundaries between guests and hosts.'
      ],
      stack: [
        'Node.js',
        'Express.js',
        'React.js',
        'PostgreSQL',
        'Tailwind CSS',
        'MVC Architecture',
        'OTP Verification',
        'RBAC'
      ]
    }
  }
];

export const EDUCATION = [
  {
    period: '2023 – 2027 • Expected',
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'IES University, Bhopal',
    score: 'CGPA: 8.25 / 10.0'
  },
  {
    period: '2023',
    degree: 'Higher Secondary (Class XII)',
    institution: 'Bal Bharti Higher Secondary School',
    score: 'Percentage: 76%'
  },
  {
    period: '2021',
    degree: 'High School (Class X)',
    institution: 'Bal Bharti Higher Secondary School',
    score: 'Percentage: 70%'
  }
];

export const CERTIFICATIONS = [
  { title: 'Java Certified', issuer: 'HackerRank', tag: 'Core Java' },
  { title: 'Node.js Developer', issuer: 'Simplilearn', tag: 'Backend' },
  { title: 'Cybersecurity Bootcamp', issuer: 'ISEA - MANIT', tag: 'Security' },
  { title: 'React Development', issuer: 'WsCube Tech', tag: 'React.js' }
];

export const WORKSHOPS = [
  { title: 'Gen-AI Camp Certification', issuer: 'AlgoUniversity', tag: 'Generative AI' },
  { title: 'Navkalpana Hackathon', issuer: 'Participant', tag: 'Hackathon' },
  { title: '3-Day SQL Training Workshop', issuer: 'Relational Databases', tag: 'SQL' }
];
