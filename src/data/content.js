export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Education', href: '/education' },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
]

export const skillCategories = [
    {
        title: 'Programming Languages',
        description: 'Strong foundation in programming with deep experience in DSA, problem-solving, and competitive programming—especially with C++ and Java.',
        items: ['C / C++', 'Java', 'Python', 'JavaScript', 'SQL', 'HTML', 'CSS'],
    },
    {
        title: 'Backend Frameworks',
        description: 'Experienced in building scalable backend services, REST APIs, authentication, and production-ready microservices.',
        items: ['C++', 'Node.js', 'Express.js', 'Mongoose'],
    },
    {
        title: 'Frontend Frameworks',
        description: 'Skilled in building responsive, component-driven UIs with modern JavaScript frameworks.',
        items: ['React.js', 'Redux', 'Vue.js', 'Tailwind CSS', 'Bootstrap'],
    },
    {
        title: 'Databases',
        description: 'Designing schemas, writing optimized queries, and integrating databases efficiently with backend services.',
        items: ['MySQL', 'PostgreSQL', 'Oracle', 'MongoDB'],
    },
    {
        title: 'Developer Tools & Platforms',
        description: 'Comfortable with modern tooling, version control, API testing, and cloud-ready setups.',
        items: ['Git & GitHub', 'VS Code', 'IntelliJ IDEA', 'Eclipse', 'Postman', 'Docker', 'Stripe API', 'Kafka'],
    },
    {
        title: 'Computer Science Core Skills',
        description: 'Strong CS fundamentals, validated through 1700+ solved problems and hands-on projects.',
        items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Operating Systems', 'DBMS', 'Computer Networks', 'System Design (basic to intermediate)'],
    },
    {
        title: 'AI & Machine Learning',
        description: 'Experience in building and deploying AI/ML models with a focus on NLP, computer vision, and data analytics.',
        items: ['TensorFlow', 'PyTorch', 'Keras', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'NLP'],
    },
]

export const cpHighlights = {
  title: 'Problem Solving & Competitive Programming',
  description:
    'Strong analytical mindset with deep experience in algorithms, optimizations, and coding competitions.',
  bullets: [
    'Expert at Codeforces (Max Rating: 1852)',
    '4★ at CodeChef (Max Rating: 1832)',
    'Knight at LeetCode (Max Rating: 1937)',
    '1700+ problems solved across platforms',
    'Ranked 14th in college on GFG',
  ],
}

export const softSkills = {
  title: 'Soft Skills',
  description: 'Team-focused habits that keep work moving forward.',
  items: [
    'Communication',
    'Team Collaboration',
    'Leadership (Coding Club Technical Head)',
    'Mentoring & Guiding Juniors',
    'Time Management',
    'Ownership & Responsibility',
  ],
}

export const skillLevels = [
  { name: 'C++', level: 'Expert' },
  { name: 'Java', level: 'Expert' },
    { name: 'Spring Boot', level: 'Expert' },
  { name: 'JavaScript', level: 'Advanced' },
  { name: 'React', level: 'Advanced' }
]

export const projects = [
  {
    title: 'ShopHub E-commerce',
    description:
      'Full-stack commerce platform with dynamic deals, flash sales, premium subscriptions, gift cards, product comparison, wishlist, real-time notifications, and an admin analytics dashboard with revenue tracking.',
    tech: [
      'React',
      'Redux Toolkit',
      'Tailwind CSS',
      'Framer Motion',
      'React Router',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'bcrypt',
      'Cloudinary',
      'Razorpay',
      'Nodemailer',
    ],
    website: 'https://shophub-five.vercel.app/',
    gradient: 'from-amber-500 via-orange-500 to-rose-500',
    accentColor: 'amber',
    icon: '🛒',
    features: ['E-commerce', 'Payments', 'Dashboard'],
  },
  {
    title: 'PG International School',
    description:
      'World-class school website with glassmorphism UI, bilingual support (Hindi/English), comprehensive Admin CMS for non-technical staff, online admission system with multi-step forms, and 100% dynamic content management. Features 25+ RESTful API endpoints and Cloudinary integration for optimized media delivery.',
    tech: [
      'Next.js 14',
      'React 18',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'Tailwind CSS',
      'Framer Motion',
      'JWT',
      'Cloudinary',
      'REST API',
    ],
    website: 'https://pg-international-school-5wp5.vercel.app/',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
    accentColor: 'emerald',
    icon: '🎓',
    features: ['CMS', 'Bilingual', 'Admissions'],
  },
  {
    title: 'LifeOps - Personal Life Management Platform',
    description:
      'Comprehensive personal productivity platform featuring task management, habit tracking with streaks, goal milestones, daily journaling with autosave, mood analytics, and expense tracking with category-wise breakdowns.',
    tech: [
      'Next.js 14',
      'TypeScript',
      'Tailwind CSS',
      'React Query',
      'Zustand',
      'NestJS',
      'MongoDB',
      'JWT',
    ],
    website: 'https://life-ops-cyan.vercel.app/',
    gradient: 'from-purple-500 via-violet-500 to-indigo-500',
    accentColor: 'purple',
    icon: '📊',
    features: ['Tasks', 'Habits', 'Analytics'],
  },
  {
    title: 'CosmoScope - NASA Space Dashboard',
    description:
      'Interactive dashboard that pulls NASA open data—Astronomy Picture of the Day, Earth satellite imagery, asteroid tracking, and space weather—into a responsive, animated experience.',
    tech: ['React', 'Tailwind CSS', 'NASA APIs', 'Data Visualization'],
    website: 'https://cosmoscopes-ankitraj.netlify.app/',
    gradient: 'from-blue-500 via-indigo-500 to-purple-500',
    accentColor: 'blue',
    icon: '🚀',
    features: ['NASA API', 'Space Data', 'Visualizations'],
  },
]

export const experiences = [
    {
      role: 'Software Development Engineer',
      company: 'Adobe Private Limited',
      duration: 'July 2024 — Present',
      achievements: [
        'Worked across multiple desktop and web applications, contributing to both frontend and native components in a cross-platform environment.',
        'Developed and maintained frontend features using React with MVC architecture, focusing on performance, maintainability, and clean UI interactions.',
        'Contributed to hybrid applications involving React and C++, ensuring smooth communication between UI layers and native modules.',
        'Worked on desktop applications built using Qt and C++, implementing UI workflows, business logic, and platform-specific integrations.',
        'Debugged and fixed complex cross-platform issues on macOS and Windows, improving stability and user experience.',
        'Collaborated closely with designers, QA, and senior engineers to deliver features aligned with product requirements and timelines.',
        'Actively participated in code reviews, design discussions, and Agile ceremonies, following industry best practices.',
        'Handled build, integration, and runtime issues across different environments, improving overall development efficiency.',
      ],
    },
    {
      role: 'Software Development Engineer Intern',
      company: 'Adobe Private Limited',
      duration: 'January 2024 — June 2024',
      achievements: [
        'Designed and developed a Slack bot application to improve developer productivity and operational efficiency.',
        'Implemented automated conversation thread summarization to extract key insights from long-running discussions.',
        'Built alert-driven runbook generation to assist engineers during incident investigation and response.',
        'Implemented dynamic Splunk query generation to simplify log analysis and debugging workflows.',
        'Fine-tuned models on internal documentation using Azure IDE to improve accuracy and contextual relevance.',
        'Designed and implemented an end-to-end pipeline integrating data ingestion, model inference, and Slack-based responses.',
        'Worked with modern AI workflows including fine-tuning, prompt optimization, and pipeline orchestration.',
        'Collaborated with mentors and cross-functional teams, gaining hands-on experience in AI-driven product development.',
      ],
    },
    {
      role: 'Software Engineering Intern (Summer Intern)',
      company: 'Adobe Private Limited',
      duration: 'May 2023 — July 2023',
      achievements: [
        'Developed an auto code generation application tailored for private domains and confidential enterprise data.',
        'Fine-tuned language models on multiple internal repositories to adapt code generation to organization-specific standards and patterns.',
        'Significantly improved code generation accuracy through dataset curation, prompt tuning, and iterative evaluation.',
        'Implemented Retrieval-Augmented Generation (RAG) to ground code outputs using relevant internal knowledge sources.',
        'Designed secure data handling workflows to ensure confidentiality and compliance with internal data policies.',
        'Evaluated generated code quality for correctness, maintainability, and adherence to internal best practices.',
        'Gained hands-on experience with enterprise AI systems, model fine-tuning, and RAG-based architectures.',
      ],
    },
  ]
  

export const socialLinks = {
  github: 'https://github.com/SundaramVerma',
  linkedin: 'https://www.linkedin.com/in/sundaram-verma-273b55218/',
  twitter: 'https://x.com/ankitra14349112?s=21',
  instagram: 'https://www.instagram.com/sundaram_159/?hl=en',
  facebook: 'https://www.facebook.com/share/1FPZd4aku2/',
  email: 'mailto:sundramvarma7236@gmail.com',
  phone: '+91 7052955902',
}

export const education = [
  {
    school: 'National Institute of Technology, Silchar',
    location: 'Assam, India',
    credential: 'B.Tech, Computer Science and Engineering',
    duration: 'Dec 2020 — Jul 2024',
    detail: 'CGPA: 7.90 / 10',
    summary:
      'Built a strong foundation in core CS—Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks, and OOP—while growing a passion for competitive programming.',
    highlights: [
      'Practiced problem-solving on Codeforces, CodeChef, LeetCode, and GFG; reached Expert on Codeforces (1852 rating).',
      'Solved 1700+ DSA & CP problems, sharpening algorithmic thinking and coding accuracy.',
      'Technical Head of Coding Club—organized workshops, mentored juniors, and conducted coding contests.',
      'Completed projects in full-stack development using React, Node.js, Spring Boot, and MongoDB.',
      'Participated in hackathons and coding competitions, consistently ranking in top percentiles.',
      'Studied advanced topics: Machine Learning, Compiler Design, and Distributed Systems.',
    ],
    courses: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      "Artificial Intelligence",
      'Computer Networks',
      'Object-Oriented Programming',
      'Theory of Computation',
      'Compiler Design',
      'Machine Learning',
      'Software Engineering',
      'Distributed Systems',
    ],
    activities: [
      'Technical Head - Coding Club',
      'Competitive Programming Team',
      'Hackathon Participant',
      'Peer Mentor for DSA',
    ],
  },
  {
    school: 'Shri Gandhi Smarak Inter College, Jaunpur',
    location: 'Uttar Pradesh, India',
    credential: 'Class 12 (Intermediate)',
    duration: 'Apr 2016 — Mar 2018',
    detail: 'Percentage: 81.6%',
    summary:
      'Focused on core science subjects that strengthened logical and analytical skills and sparked interest in engineering and computation.',
    highlights: [
      'Specialized in Physics, Chemistry, and Mathematics (PCM) stream.',
      'Developed strong problem-solving skills through rigorous mathematics practice.',
      'Participated in science exhibitions and quiz competitions.',
      'Prepared for competitive engineering entrance exams (JEE).',
    ],
    courses: [
      'Physics',
      'Chemistry',
      'Mathematics',
      'English',
      'Hindi',
    ],
    activities: [
      'Science Exhibition Participant',
      "National Chiled Science Congress (NCSC) Participant- National Level",
      'Quiz Competition',
    ],
  },
  {
    school: 'S.S Montessary School, Jaunpur',
    location: 'Uttar Pradesh, India',
    credential: 'Class 10 (High School)',
    duration: 'Jul 2006 — Jun 2016',
    detail: '82%',
    summary:
      'Achieved a perfect grade, reflecting consistent discipline, strong academics, and early aptitude for analytical problem-solving.',
    highlights: [
      'Excelled in Mathematics and Science, developing a strong analytical foundation.',
      'Active participant in school-level competitions and cultural activities.',
      'Recognized for academic excellence with multiple awards and certificates.',
    ],
    courses: [
      'Mathematics',
      'Science',
      'Social Studies',
      'English',
      'Hindi',
      'Sanskrit',
    ],
    activities: [
      'Academic Excellence Award',
      'Science Olympiad',
      'Cultural Programs',
    ],
  },
]

export const resumeLink = '/resume.pdf?v=2'

export const techStackPreview = [
  // Languages
  'Java',
  'C++',
  'Python',
  'JavaScript',
  'TypeScript',
  'SQL',

  // Ai & ML
'TensorFlow',
'PyTorch',
'Keras',
'Pandas',
"Natural Language Processing (NLP)",
'NumPy',
'Matplotlib',

  // Backend
  'Spring Boot',
  'Node.js',
  'Express.js',
  'NestJS',
  'Kafka',
  'Rest Api',
  // Frontend
  'React',
  'Next.js',
  'Redux',
  'Tailwind CSS',
  'Framer Motion',
  // Databases
  'MongoDB',
  'PostgreSQL',
  'MySQL',
  'Redis',
  // DevOps & Cloud
  'Docker',
  'Git',
  'Azure',
  'AWS',
  // Tools
  'Postman',
  'JWT',
  'Cloudinary',
]

export const highlightStats = [
  { label: 'Years Coding', value: '5+' },
  { label: 'Projects', value: '20+' },
  { label: 'Contributions', value: '100+' },
]

export const codingProfiles = {
  leetcode: 'https://leetcode.com/u/smartwinner/',
  codeforces: 'https://codeforces.com/profile/smartwinner',
  gfg: 'https://www.geeksforgeeks.org/user/smartwinner/',
  codechef: 'https://www.codechef.com/users/smartwinner',
}

export const testimonials = [
  {
    quote: "Sundaram consistently delivers high-quality code with attention to detail. His problem-solving skills and ability to tackle complex challenges make him a valuable team member.",
    name: "Tech Lead",
    role: "Adobe",
    color: "cyan",
  },
  {
    quote: "An exceptional engineer who combines strong technical skills with great communication. Always willing to help teammates and share knowledge.",
    name: "Senior Engineer",
    role: "Colleague at Adobe",
    color: "purple",
  },
  {
    quote: "His competitive programming background shows in how he approaches problems - efficient, clean, and well-thought-out solutions every time.",
    name: "Team Member",
    role: "NIT Silchar Coding Club",
    color: "emerald",
  },
]

export const skillProficiency = [
  { name: 'Java', level: 95, color: 'from-amber-400 to-orange-500' },
  { name: 'C++', level: 92, color: 'from-blue-400 to-cyan-500' },
  { name: 'Spring Boot', level: 90, color: 'from-emerald-400 to-teal-500' },
  { name: 'React', level: 88, color: 'from-cyan-400 to-blue-500' },
  { name: 'JavaScript', level: 85, color: 'from-yellow-400 to-amber-500' },
  { name: 'Node.js', level: 82, color: 'from-green-400 to-emerald-500' },
  { name: 'MongoDB', level: 80, color: 'from-emerald-400 to-green-500' },
  { name: 'Python', level: 78, color: 'from-blue-400 to-indigo-500' },
  { name: 'TypeScript', level: 75, color: 'from-blue-500 to-indigo-600' },
  { name: 'Docker', level: 70, color: 'from-sky-400 to-blue-500' },
]
