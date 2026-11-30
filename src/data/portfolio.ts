/**
 * Central portfolio data for Suthir Kumar.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Suthir Kumar M',
  displayName: 'Suthir Kumar',
  firstName: 'SUTHIR',
  seriesTag: 'THE AI ENGINEER',
  originalLabel: 'A SUTHIR ORIGINAL',

  role: 'AI / ML Engineer',
  tagline: [
    'Electrical Engineer',
    'AI / ML Enthusiast',
    'Data Analytics',
    'AI Engineer'
  ],

  intro:
    'An Electrical and Electronics Engineering graduate from KPRIET (2022–2026; CGPA 8.041), focused on AI/ML, Data Analytics, and intelligent applications for engineering systems. Building practical, data-driven solutions with Python, Machine Learning, and modern development technologies.',
  location: 'Tamil Nadu, India',

  email: 'suthirkumar5151@gmail.com',

  links: {
    linkedin: 'https://www.linkedin.com/in/suthirkumar/',
    github: 'https://github.com/suthirkumar',
  },

  resumePdf: '/assets/Suthir_Kumar_Resume.pdf',

  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Suthir Kumar',
  },

  interests: [
    'Artificial Intelligence & Machine Learning',
    'Electric Motor Automation',
    'Data Analytics',
    'Electric Vehicles Analysis',
    'Industrial Automation',
  ],
};

export const education = [
  {
    school: 'KPR Institute of Engineering and Technology',
    place: 'Coimbatore, Tamil Nadu',
    degree: 'B.E. Electrical and Electronics Engineering',
    period: '2022 – 2026',
    score: 'CGPA 8.041',
  },
  {
    school: 'Stanes School',
    place: 'Coimbatore, Tamil Nadu',
    degree: 'Class XII — ISC',
    period: 'March 2020',
    score: '83%',
  },
  {
    school: 'Stanes School',
    place: 'Coimbatore, Tamil Nadu',
    degree: 'Class X — ICSE',
    period: 'July 2018',
    score: '87.83%',
  },
];

export const experience = [
  {
    company: 'Cisco – AICTE',
    role: 'Networking Intern',
    place: 'Remote',
    period: 'May-2024 to June 2024',
    points: [
      'Completed an internship focused on computer networking through the Cisco–AICTE program.',
      'Gained hands-on experience building and configuring LANs, DHCP, and wireless networks.',
      'Learned IPv4/IPv6 addressing, Cisco IOS basics, and implemented security best practices.',
    ],
  },
  {
    company: 'Mahendra Pumps (P) Ltd',
    role: 'Student Intern',
    place: 'Coimbatore, India',
    period: 'July 2024 - August 2024',
    points: [
      'Assisted a testing support system for control panels, achieving fault identification in motor performance.',
      'Studied motor performance data and identified issues like voltage fluctuations and overheating.',
    ],
  },
  {
    company: 'Cispro',
    role: 'Artificial Intelligence & Machine Learning Intern',
    place: 'Coimbatore, Tamil Nadu',
    period: '3 Months',
    points: [
      'Completed a three-month internship focused on Artificial Intelligence and Machine Learning.',
      'Gained practical exposure to AI/ML concepts and their applications.',
    ],
  },
  {
    company: 'DATAMITES',
    role: 'Data Analyst Intern',
    place: 'India',
    period: 'Ongoing',
    points: [
      'Currently undertaking an internship focused on Data Analytics.',
      'Developing practical exposure to data analysis and analytical workflows.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'motor-guard-ai',
    title: 'MotorGuard AI',
    year: '2026',
    genre: 'AI • Machine Learning • Industrial Engineering',
    logline:
      'An AI-based predictive maintenance system for electric motors, combining bearing fault classification, vibration analytics and experimental anomaly detection.',
    stack: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Plotly',
      'Streamlit',
    ],
    build: [
      'Developed a machine learning system using the CWRU Bearing Dataset to classify electric motor bearing conditions into Normal and Outer Race Fault categories.',
      'Implemented vibration signal feature extraction, including RMS, standard deviation, kurtosis, skewness and crest factor.',
      'Explored NASA IMS bearing data using Isolation Forest for experimental anomaly detection and degradation monitoring.',
      'Built an interactive Streamlit dashboard for fault diagnosis, vibration analytics and model insights.',
    ],
    features: [
      'Electric motor bearing fault classification',
      'Vibration signal feature engineering',
      'NASA IMS anomaly detection',
      'Model evaluation and feature insights',
      'Interactive Streamlit dashboard',
    ],
    metrics: [],
    github:
      'https://github.com/suthirkumar/AI-Motor-Predictive-Maintenance',
    palette: {
      from: '#03151d',
      via: '#07566a',
      to: '#05090e',
      accent: '#16d9e8',
    },
    motif: 'shield',
  },
  {
    id: 'nova-ai',
    title: 'NOVA AI',
    year: '2026',
    genre: 'Generative AI • Agentic AI • RAG',
    logline:
      'A local-first intelligent AI assistant combining conversational AI, document intelligence, personal knowledge management and agent-based productivity tools.',
    stack: [
      'Python 3.12',
      'Flask',
      'Ollama',
      'Qwen3 0.6B',
      'Sentence Transformers',
      'ChromaDB',
      'SQLite',
      'PyPDF',
      'HTML / CSS / JavaScript',
    ],
    build: [
      'Developed a local-first AI assistant using Ollama and Qwen3 0.6B for locally running language model inference.',
      'Implemented Retrieval-Augmented Generation (RAG) to enable question answering over uploaded PDF and TXT documents.',
      'Integrated Sentence Transformers and ChromaDB for semantic embeddings and vector-based document retrieval.',
      'Built personal notes, memory and conversation history management features.',
      'Developed productivity tools including calculator, date-time and document utilities.',
      'Implemented reviewed, allowlisted agent actions and an activity analytics dashboard.',
    ],
    features: [
      'Local LLM-powered conversational AI',
      'PDF and TXT document intelligence',
      'Retrieval-Augmented Generation (RAG)',
      'Semantic search and vector retrieval',
      'Personal notes and memory',
      'AI agent with productivity tools',
      'Conversation history management',
      'Activity analytics dashboard',
    ],
    metrics: [],
    github: 'https://github.com/suthirkumar/NOVA-AI',
    palette: {
      from: '#100722',
      via: '#452080',
      to: '#070611',
      accent: '#a78bfa',
    },
    motif: 'flow',
  },
  {
    id: 'foot-ulcer-detection',
    title: 'AI-Based Foot Ulcer Detection',
    year: '2025–2026',
    genre: 'Deep Learning • Healthcare AI • Computer Vision',
    logline:
      'A deep learning-based healthcare application that analyzes thermal foot images for ulcer detection and severity assessment.',
    stack: [
      'Python',
      'PyTorch',
      'DeiT',
      'Deep Learning',
      'Streamlit',
      'Computer Vision',
    ],
    build: [
      'Developed a deep learning pipeline for classifying thermal foot images into ulcer and no-ulcer categories.',
      'Integrated a separate severity assessment model to classify ulcer cases into High, Medium and Low severity levels.',
      'Implemented a Streamlit application for uploading thermal images and displaying model predictions.',
      'Explored transformer-based image classification using the DeiT architecture.',
    ],
    features: [
      'Thermal foot image classification',
      'Ulcer vs No-Ulcer prediction',
      'High / Medium / Low severity assessment',
      'Deep learning model integration',
      'Interactive Streamlit interface',
    ],
    metrics: [],
    github:
      'https://github.com/suthirkumar/foot-ulcer-diagnosis-app',
    palette: {
      from: '#160b25',
      via: '#57318a',
      to: '#080710',
      accent: '#b98bff',
    },
    motif: 'flow',
  },
  {
    id: 'sportifyhub',
    title: 'SportifyHub',
    year: '2026',
    genre: 'Backend Development • Web Applications',
    logline:
      'A sports event management platform designed to organize and manage sports events through a structured backend application.',
    stack: [
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'REST APIs',
      'Maven',
    ],
    build: [
      'Developing a Spring Boot backend for a sports event management application.',
      'Implemented REST API endpoints for event-related operations.',
      'Integrated PostgreSQL for relational data storage and persistence.',
    ],
    features: [
      'Sports event management',
      'REST API development',
      'PostgreSQL database integration',
      'Backend application architecture',
    ],
    metrics: [],
    palette: {
      from: '#061b13',
      via: '#126044',
      to: '#060b09',
      accent: '#46e3a8',
    },
    motif: 'tenants',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'ieee-pels',
    title: 'Executive Committee Member',
    org: 'IEEE PELS Society – KPRIET',
    detail:
      'Served as an Executive Committee member, contributing to technical activities and student initiatives under the IEEE Power Electronics Society.',
    laurel: 'Technical Leadership',
  },
  {
    id: 'state-athletics',
    title: 'Two-Time Gold Medalist',
    org: 'State-Level ASICS Competition',
    detail:
      'Won gold medals in Shot Put and Discus Throw at a state-level athletics competition.',
    laurel: 'Sports Excellence',
  },
  {
    id: 'ngp-paper',
    title: 'Second Place – Paper Presentation',
    org: 'NGP College',
    detail:
      'Secured second place in a technical paper presentation competition.',
    laurel: 'Technical Achievement',
  },
  {
    id: 'mcut-workshop',
    title: 'Electronics Engineering with AI',
    org: 'MCUT, Taiwan',
    detail:
      'Completed a two-month international technical workshop focused on Electronics Engineering and Artificial Intelligence.',
    laurel: 'International Exposure',
  },
  {
    id: 'ncc',
    title: 'NCC Cadet',
    org: 'National Cadet Corps',
    detail:
      'Participated in NCC training and school-level activities during the 9th standard.',
    laurel: 'Discipline & Teamwork',
  },
  {
    id: 'celestia',
    title: 'Event Organizer',
    org: 'IEEE PELS – Celestia’25',
    detail:
      'Contributed to organizing Celestia’25, supporting technical event planning and coordination.',
    laurel: 'Event Management',
  },
  {
    id: 'british-english',
    title: 'Competition Participant',
    org: 'British English – School Level',
    detail:
      'Participated in a school-level British English competition.',
    laurel: 'Extracurricular',
  },
];

export type Certification = {
  issuer: string;
  name: string;
  link: string;
};

export const certifications: Certification[] = [
  {
    issuer: 'NPTEL',
    name: 'Sustainable Power Generation Systems',
    link: '',
  },
  {
    issuer: 'NPTEL',
    name: 'Introduction to Industry 4.0 and Industrial Internet of Things',
    link: '',
  },
  {
    issuer: 'NPTEL',
    name: 'Introduction to Internet of Things',
    link: '',
  },
  {
    issuer: 'Issuer to be confirmed',
    name: 'Embedded System Design – Overview',
    link: '',
  },
  {
    issuer: 'MathWorks',
    name: 'MATLAB Onramp – Course Completion',
    link: '',
  },
  {
    issuer: 'Cisco – AICTE',
    name: 'Virtual Internship – Networking Basics',
    link: '',
  },
  {
    issuer: 'MCUT, Taiwan',
    name: 'Electronics Engineering with AI Workshop',
    link: '',
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Building logic and applications',
    skills: [
      { name: 'Python', mono: 'Py' },
      { name: 'Java', mono: 'Jv' },
      { name: 'C', mono: 'C' },
      { name: 'SQL', mono: 'Sq' },
    ],
  },
  {
    id: 'aiml',
    title: 'Artificial Intelligence & Machine Learning',
    subtitle: 'Building intelligent systems',
    skills: [
      { name: 'Machine Learning', mono: 'ML' },
      { name: 'Deep Learning', mono: 'DL' },
      { name: 'FNNs', mono: 'FN' },
      { name: 'CNNs', mono: 'CN' },
      { name: 'RNNs', mono: 'RN' },
      { name: 'Natural Language Processing (NLP)', mono: 'NLP' },
      { name: 'OpenCV', mono: 'CV' },
      { name: 'K-Means Clustering', mono: 'KM' },
      { name: 'TensorFlow', mono: 'TF' },
      { name: 'PyTorch', mono: 'PT' },
      { name: 'Scikit-learn', mono: 'SK' },
    ],
  },
  {
    id: 'analytics',
    title: 'Data Analytics & Big Data',
    subtitle: 'Transforming data into intelligence',
    skills: [
      { name: 'Data Cleaning', mono: 'DC' },
      { name: 'Predictive Analytics with Machine Learning', mono: 'PA' },
      { name: 'Data Visualization', mono: 'DV' },
      { name: 'Power BI', mono: 'BI', note: 'Developing' },
      { name: 'Statistics', mono: 'ST' },
      { name: 'Big Data Fundamentals', mono: 'BD' },
    ],
  },
  {
    id: 'engineering',
    title: 'Electrical Engineering',
    subtitle: 'Core engineering foundation',
    skills: [
      { name: 'Electrical Machines', mono: 'EM' },
      { name: 'Motor Drives', mono: 'MD' },
      { name: 'Control Systems', mono: 'CS' },
      { name: 'MATLAB', mono: 'Mt' },
      { name: 'Simulink', mono: 'Sl' },
      { name: 'PLC / SCADA', mono: 'PS' },
    ],
  },
  {
    id: 'tools',
    title: 'Frameworks & Development Tools',
    subtitle: 'Development and deployment',
    skills: [
      { name: 'Streamlit', mono: 'St' },
      { name: 'Git / GitHub', mono: 'Gt' },
      { name: 'Jupyter Notebook', mono: 'Jn' },
      { name: 'VS Code', mono: 'VS' },
      { name: 'Spring Boot', mono: 'SB' },
      { name: 'AWS', mono: 'Aw' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Data storage and management',
    skills: [
      { name: 'MySQL', mono: 'MY' },
      { name: 'MongoDB', mono: 'MG' },
      { name: 'PostgreSQL', mono: 'PG' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  Python: [
    'MotorGuard AI',
    'Foot Ulcer Detection',
    'NOVA AI',
  ],

  Java: [
    'SportifyHub',
  ],

  'Machine Learning': [
    'MotorGuard AI',
  ],

  'Deep Learning': [
    'Foot Ulcer Detection',
  ],

  'Scikit-learn': [
    'MotorGuard AI',
  ],

  PyTorch: [
    'Foot Ulcer Detection',
  ],

  Pandas: [
    'MotorGuard AI',
  ],

  NumPy: [
    'MotorGuard AI',
  ],

  Streamlit: [
    'MotorGuard AI',
    'Foot Ulcer Detection',
  ],

  PostgreSQL: [
    'SportifyHub',
  ],

  'Git / GitHub': [
    'MotorGuard AI',
    'Foot Ulcer Detection',
  ],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const cyan: Palette = { from: '#03151d', via: '#07566a', to: '#05090e', accent: '#16d9e8' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Engineering Foundation',
    period: '2022 – 2026',
    synopsis:
      'The journey of an Electrical and Electronics Engineering student at KPR Institute of Engineering and Technology.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Electrical Engineer',
        description:
          'Pursuing Bachelor of Engineering in Electrical and Electronics Engineering at KPR Institute of Engineering and Technology, Coimbatore.',
        tags: ['B.E. EEE', 'KPRIET', 'CGPA 8.041'],
        runtime: '2022 – 2026',
        palette: ocean,
      },
      {
        code: 'S01 E02',
        title: 'The Core Foundation',
        description:
          'Building knowledge in Electrical Machines, Motor Drives, Control Systems and Electrical Engineering fundamentals.',
        tags: ['Electrical Machines', 'Motor Drives', 'Control Systems'],
        runtime: 'Engineering Studies',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Learning Beyond the Classroom',
    period: '2024 – Present',
    synopsis:
      'Exploring technology through internships, technical workshops and professional learning experiences.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Industry Explorer',
        description:
          'Gained industrial exposure through Mahendra Pumps, learning about pump manufacturing, motor testing, quality testing and assembly.',
        tags: ['Mahendra Pumps', 'Motor Testing', 'Manufacturing'],
        runtime: 'July 2024',
        palette: jade,
      },
      {
        code: 'S02 E02',
        title: 'The Networking Learner',
        description:
          'Completed the Cisco–AICTE Virtual Internship with exposure to networking fundamentals.',
        tags: ['Cisco', 'AICTE', 'Networking'],
        runtime: 'May – June 2024',
        palette: ocean,
      },
      {
        code: 'S02 E03',
        title: 'The AI Explorer',
        description:
          'Developed practical exposure to Artificial Intelligence and Machine Learning through internship training at Cispro.',
        tags: ['Artificial Intelligence', 'Machine Learning'],
        runtime: '3 Months',
        palette: violet,
      },
      {
        code: 'S02 E04',
        title: 'The International Learner',
        description:
          'Completed a two-month Electronics Engineering with AI workshop at MCUT, Taiwan.',
        tags: ['MCUT', 'Taiwan', 'Electronics Engineering', 'AI'],
        runtime: '2 Months',
        palette: amber,
      },
    ],
  },
  {
    number: 3,
    title: 'Engineering Meets Artificial Intelligence',
    period: '2025 – 2026',
    synopsis:
      'Applying AI and Machine Learning knowledge to practical engineering and healthcare problems.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Predictive Engineer',
        description:
          'Developed MotorGuard AI, an electric motor predictive maintenance project using vibration signals and machine learning.',
        tags: ['Python', 'Machine Learning', 'Electric Motors'],
        runtime: '2026',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'The Healthcare AI Developer',
        description:
          'Developed a deep learning-based foot ulcer diagnosis application using thermal foot images and severity classification.',
        tags: ['Deep Learning', 'PyTorch', 'Healthcare AI'],
        runtime: '2025 – 2026',
        palette: violet,
      },
      {
        code: 'S03 E03',
        title: 'The Backend Developer',
        description:
          'Working on SportifyHub, a sports event management backend application using Java, Spring Boot and PostgreSQL.',
        tags: ['Java', 'Spring Boot', 'PostgreSQL'],
        runtime: '2026',
        palette: jade,
      },
      {
        code: 'S03 E04',
        title: 'The AI Agent Developer',
        description:
          'Built NOVA AI, a local-first intelligent assistant integrating language models, Retrieval-Augmented Generation, semantic search and productivity tools.',
        tags: ['Generative AI', 'Ollama', 'RAG', 'Agentic AI'],
        runtime: '2026',
        palette: violet,
      },
    ],
  },
  {
    number: 4,
    title: 'Leadership & Recognition',
    period: 'Ongoing',
    synopsis:
      'Building a profile through technical leadership, certifications, sports and extracurricular achievements.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The IEEE Member',
        description:
          'Served as an Executive Committee Member of the IEEE PELS Society at KPRIET and contributed to Celestia’25.',
        tags: ['IEEE PELS', 'Leadership', 'Celestia’25'],
        runtime: 'April 2025',
        palette: ocean,
      },
      {
        code: 'S04 E02',
        title: 'The Athlete',
        description:
          'Won two state-level gold medals in Shot Put and Discus Throw.',
        tags: ['Shot Put', 'Discus Throw', 'Gold Medal'],
        runtime: 'State Level',
        palette: amber,
      },
      {
        code: 'S04 E03',
        title: 'The Technical Presenter',
        description:
          'Secured second place in a technical paper presentation at NGP College.',
        tags: ['Paper Presentation', 'Second Place'],
        runtime: 'Technical Achievement',
        palette: jade,
      },
    ],
  },
  {
    number: 5,
    title: 'The Next Chapter',
    period: 'Now Streaming',
    synopsis:
      'Continuing to explore the intersection of Electrical Engineering, Artificial Intelligence and Data Analytics.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The AI Engineer',
        description:
          'Building deeper expertise in Machine Learning, Deep Learning, predictive analytics and intelligent applications.',
        tags: ['AI', 'Machine Learning', 'Deep Learning'],
        runtime: 'In Progress',
        palette: violet,
      },
      {
        code: 'S05 E02',
        title: 'The Engineering Innovator',
        description:
          'Exploring applications of AI in electric motors, electric vehicles, industrial automation and engineering systems.',
        tags: ['EEE', 'EV', 'Industrial AI'],
        runtime: 'Future Focus',
        palette: ocean,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette; projectId?: string };

export const topPicks: TopPick[] = [
  {
    label: 'Engineering background',
    title: 'Electrical & Electronics',
    detail: 'B.E. – KPRIET · CGPA 8.041',
    palette: ocean,
  },
  {
    label: 'Featured project',
    title: 'MotorGuard AI',
    detail: 'Electric Motor Predictive Maintenance',
    palette: jade,
    projectId: 'motor-guard-ai',
  },
  {
    label: 'Featured project',
    title: 'NOVA AI',
    detail: 'Local AI Assistant · Agentic AI · RAG',
    palette: violet,
    projectId: 'nova-ai',
  },
  {
    label: 'Healthcare AI',
    title: 'Foot Ulcer Detection',
    detail: 'Deep Learning · Thermal Image Classification',
    palette: violet,
    projectId: 'foot-ulcer-detection',
  },
  {
    label: 'Development project',
    title: 'SportifyHub',
    detail: 'Java · Spring Boot · PostgreSQL',
    palette: amber,
    projectId: 'sportifyhub',
  },
  {
    label: 'Programming',
    title: 'Python & Java',
    detail: 'Programming and application development',
    palette: ocean,
  },
  {
    label: 'AI specialisation',
    title: 'Machine Learning',
    detail: 'Deep Learning · NLP · Computer Vision',
    palette: violet,
  },
  {
    label: 'Electrical engineering',
    title: 'Motor Drives',
    detail: 'Electrical Machines · Control Systems',
    palette: jade,
  },
  {
    label: 'Technical leadership',
    title: 'IEEE PELS',
    detail: 'Executive Committee Member · KPRIET',
    palette: amber,
  },
  {
    label: 'Sports achievement',
    title: 'Two Gold Medals',
    detail: 'State-Level Shot Put & Discus',
    palette: cyan,
  },
  {
    label: 'International exposure',
    title: 'MCUT Taiwan',
    detail: 'Electronics Engineering with AI Workshop',
    palette: ocean,
  },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Introduction',
    title: 'Meet Suthir Kumar.',
    lines: [
      'B.E. Electrical and Electronics Engineering · KPRIET',
      'Aspiring AI / ML Engineer · Data Analytics Enthusiast',
      'KPR Institute of Engineering and Technology',
    ],
    chips: ['EEE', 'AI / ML', 'Data Analytics'],
  },
  {
    kicker: 'Education',
    title: 'The Engineer.',
    lines: [
      'Bachelor of Engineering – Electrical and Electronics Engineering',
      'KPRIET · Coimbatore, Tamil Nadu',
      '2022 – 2026',
    ],
    chips: ['CGPA 8.041'],
  },
  {
    kicker: 'Technical Skills',
    title: 'Engineering meets AI.',
    lines: [
      'Python · Java · Machine Learning · Deep Learning',
      'PyTorch · TensorFlow · Scikit-learn · OpenCV',
      'Electrical Machines · Motor Drives · MATLAB · Simulink',
    ],
    chips: ['Python', 'Machine Learning', 'MATLAB', 'SQL'],
  },
  {
    kicker: 'Featured Projects',
    title: 'Building intelligent solutions.',
    lines: [
      'MotorGuard AI – Electric Motor Predictive Maintenance',
      'NOVA AI – Local Intelligent AI Assistant',
      'AI-Based Foot Ulcer Detection – Deep Learning',
      'SportifyHub – Java and Spring Boot Backend',
    ],
    chips: ['MotorGuard AI', 'NOVA AI', 'Healthcare AI', 'SportifyHub'],
  },
  {
    kicker: 'Experience',
    title: 'Learning through experience.',
    lines: [
      'Cisco–AICTE Virtual Internship – Networking',
      'Cispro – Artificial Intelligence & Machine Learning',
      'DATAMITES – Data Analyst Internship',
      'Mahendra Pumps – Industrial Engineering Exposure',
    ],
  },
  {
    kicker: 'Achievements',
    title: 'Beyond academics.',
    lines: [
      'Executive Committee Member – IEEE PELS, KPRIET',
      'Two State-Level Gold Medals – Shot Put & Discus',
      'Second Place – Technical Paper Presentation, NGP',
      'MCUT Taiwan – Electronics Engineering with AI Workshop',
    ],
  },
  {
    kicker: 'Certifications',
    title: 'Continuous learning.',
    lines: [
      'NPTEL – Power Generation Systems · Industry 4.0 · IoT',
      'MATLAB Onramp · Embedded System Design Overview',
      'Cisco–AICTE Networking Internship',
    ],
    chips: ['NPTEL', 'MATLAB', 'Cisco', 'MCUT'],
  },
  {
    kicker: 'Current Mission',
    title: 'The next chapter.',
    lines: [
      'Combining Electrical Engineering with Artificial Intelligence',
      'Exploring predictive analytics and intelligent engineering systems',
      'Building technology that solves real-world problems',
    ],
    chips: ['AI Engineering', 'Electrical Engineering', 'Innovation'],
  },
];

export type ProfileId = 'suthir' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'suthir',
    name: 'Suthir',
    blurb: 'The complete engineering journey',
    color: '#16d9e8',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2026`, palette: cyan },
  picks: {
    nav: 'Highlights',
    card: 'My Highlights',
    meta: 'Featured skills, projects & achievements',
    palette: jade,
  },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: cyan },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
