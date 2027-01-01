import type { ExperienceItem, ProficiencySkill, SkillLevel, TimelineEvent, TimelineKind } from './types';

export const PROFILE = {
  name: 'Arjun PV',
  monogram: 'AP',
  role: 'Aspiring AI Engineer · B.Tech AI & DS',
  headline: 'Engineering AI, LLM & Full-Stack Systems',
  lead: 'Targeting AI Engineer roles — building LLM workflows, agentic tools, NLP pipelines, and full-stack AI web applications with Python, TypeScript, FastAPI, Flask, Celery/Redis, and the Gemini API.',
  location: 'Palakkad, Kerala, India',
  email: 'pvarjun527@gmail.com',
  headshot: '/assets/aistudio/linkedin_pic_1777799493638_dec68d51.webp',
  resumePage: '/resume.html',
  github: 'https://github.com/arjunpv1312',
  linkedin: 'https://www.linkedin.com/in/arjun-pv1312',
  metrics: [
    {
      value: '#57',
      label: 'National Rank',
      context: 'Career Readiness Challenge 2026 — Top 1% of 5,000+ participants',
    },
    {
      value: '1st / 23',
      label: 'Tech for Good 2026',
      context: 'Most Deployable Project · Ulavan Connect',
    },
    {
      value: '40,000+',
      label: 'Buildathon Participants',
      context: 'India AI Impact Buildathon · Participation only (no rank claimed)',
    },
    {
      value: '94.2%',
      label: 'Best Model F1',
      context: 'Lumiq NLP · 0.964 ROC-AUC',
    },
  ],
  elevatorPitch:
    'I am a B.Tech AI & Data Science student at JCT College of Engineering and Technology targeting AI Engineer roles — turning LLMs, agentic workflows, and ML models into deployed web applications. Ranked #57 nationally, top 1% of 5,000+ participants, Career Readiness Challenge 2026, and winner of Most Deployable Project at Tech for Good 2026 across 23 teams.',
  valueProps: [
    {
      title: 'End-to-end AI engineering',
      detail: 'Builds containerized APIs, async Celery/Redis queues, rate limiting, and deployed cloud demos instead of notebook-only experiments.',
    },
    {
      title: 'Production LLM & model reliability',
      detail: 'Validates classifiers with stratified cross-validation and builds multi-model Gemini fallback chains to handle HTTP 429 quota limits.',
    },
    {
      title: 'Documented track record',
      detail: 'Completed Semester 1 as a Google Student Ambassador, a 6-month GeeksforGeeks Campus Mantri tenure, and hands-on AI & web internships.',
    },
  ],
  quickFacts: [
    { label: 'Target Role', value: 'AI Engineer · LLM & GenAI' },
    { label: 'Location', value: 'Palakkad, Kerala' },
    { label: 'Degree', value: 'B.Tech AI & DS (2024–2028)' },
    { label: 'CGPA', value: '8.01 / 10.0' },
  ],
  education: [
    {
      degree: 'B.Tech, Artificial Intelligence & Data Science',
      institution: 'JCT College of Engineering and Technology, Coimbatore',
      period: '2024 – 2028',
      score: 'CGPA: 8.01 / 10',
    },
    {
      degree: 'Higher Secondary Education (HSE — Science)',
      institution: 'Government Higher Secondary School, Kadambur, Kerala',
      period: '2022 – 2024',
      score: '87.1%',
    },
    {
      degree: 'Secondary School Leaving Certificate (SSLC)',
      institution: 'Government Higher Secondary School, Kadambur, Kerala',
      period: '2022',
      score: '79%',
    },
  ],
  skills: [
    {
      category: 'Languages',
      items: 'Python · TypeScript · JavaScript · SQL · HTML5 · CSS3',
      detail: 'Primary stack for ML backends, REST services, and typed React frontends.',
    },
    {
      category: 'AI & Machine Learning',
      items: 'Scikit-learn · Pandas · TF-IDF · NLTK · VADER · Plotly · FPDF2 · Stratified k-Fold CV · ROC-AUC',
      detail: 'End-to-end NLP classification pipelines with reproducible validation splits.',
    },
    {
      category: 'Generative AI',
      items: 'Gemini API · Prompt Engineering · Few-Shot Prompting · LLM Fallback Design · Rate-Limit Handling · Google AI Studio',
      detail: 'Multi-model orchestration designed around latency and quota limits.',
    },
    {
      category: 'Web, Data & Cloud',
      items: 'Flask · FastAPI · Express · React 19 · Next.js · Node.js · MCP · Celery · Redis · PostgreSQL · Supabase · Docker · Google Cloud Run · Render · Netlify',
      detail: 'Containerized deployments, async workers, real-time progress streaming, Model Context Protocol tools, and row-level security.',
    },
  ],
};

export const MARQUEE_ITEMS = [
  'AI Interview Coach',
  'AI Resume Analyzer Pro',
  'Lumiq NLP Platform',
  'Ulavan Connect',
  'TallySync Portal',
  'Advfiction Private Limited',
  'Horizon TechX',
  'InAmigos Foundation',
  'GeeksforGeeks Campus Mantri',
  'Google Student Ambassador',
  'Tech for Good 2026 Winner',
  'Rank #57 · Top 1% of 5,000+',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'advfiction',
    role: 'AI Automation Developer Intern',
    organization: 'Advfiction Private Limited',
    period: 'Nov 2026 – Present',
    mode: 'Remote',
    summary:
      'Building a member management and WhatsApp birthday automation system in a team of three, connecting a responsive admin frontend to a FastAPI backend.',
    highlights: [
      'Built the admin dashboard frontend in HTML, CSS, and JavaScript for managing member records and scheduled WhatsApp greetings.',
      'Integrated the frontend with the FastAPI backend and deployed a live demo using Netlify (frontend) and Render (backend).',
    ],
    stack: 'HTML5 · CSS3 · JavaScript · FastAPI · Netlify · Render',
    proofs: [],
  },
  {
    id: 'horizon-techx',
    role: 'AI & Data Science Intern',
    organization: 'Horizon TechX',
    period: 'May 27 – Jun 28, 2026',
    mode: 'Remote · Virtual Internship',
    summary:
      'Built Lumiq, a Flask and Scikit-learn web app automating exploratory data analysis, sentiment classification, and PDF/Excel report generation for uploaded CSV datasets.',
    highlights: [
      'Benchmarked four TF-IDF classifiers (Complement Naive Bayes, Logistic Regression, SGD, Linear SVM) under stratified 3-fold cross-validation; best model reached 94.2% weighted F1 and 0.964 ROC-AUC on an 80/20 stratified split, served via /predict.',
      'Built an asynchronous Celery + Redis job pipeline on PostgreSQL 16 with Alembic migrations and Flask-SocketIO live progress streaming.',
      'Packaged with multi-stage Docker on Render, adding CSRF protection, per-endpoint rate limiting, and UptimeRobot monitoring.',
    ],
    stack: 'Flask · Pandas · Scikit-learn · NLTK/VADER · Plotly · FPDF2 · Celery · Redis · Docker',
    proofs: [
      {
        label: 'Completion Certificate',
        title: 'Horizon TechX Virtual Internship Completion',
        issuer: 'Horizon TechX',
        date: 'May 27 – Jun 28, 2026',
        type: 'pdf',
        src: '/assets/aistudio/CERTIFICATE_1784734858212_12567511.pdf',
        credentialId: 'HTX-2025/251',
      },
      {
        label: 'Letter of Recommendation',
        title: 'Horizon TechX Letter of Recommendation',
        issuer: 'Horizon TechX',
        date: 'Jun 28, 2026',
        type: 'pdf',
        src: '/assets/aistudio/LOR_1782367625288_2b7e2573.pdf',
      },
    ],
  },
  {
    id: 'inamigos-web',
    role: 'Web Development Intern',
    organization: 'InAmigos Foundation',
    period: 'May 20 – Jun 3, 2026',
    mode: 'Remote · Two-Week Sprint',
    summary:
      'Built and deployed AI Interview Coach — a Gemini-powered mock interview web app on Google Cloud Run supporting scored feedback across 11 company question banks.',
    highlights: [
      'Delivered a React 19 / TypeScript frontend paired with an Express backend on Google Cloud Run inside a two-week sprint.',
      'Implemented a 5-model Gemini fallback chain with API-key rotation on HTTP 429 rate-limit responses.',
    ],
    stack: 'React 19 · TypeScript · Express · Gemini API · Google Cloud Run',
    proofs: [
      {
        label: 'Completion Certificate',
        title: 'InAmigos Foundation Web Development Internship',
        issuer: 'InAmigos Foundation',
        date: 'Jun 21, 2026',
        type: 'image',
        src: '/assets/aistudio/image_1784734858200_1d1fbb5a.webp',
      },
      {
        label: 'Certificate of Appreciation',
        title: 'InAmigos Foundation Certificate of Appreciation',
        issuer: 'InAmigos Foundation',
        date: 'Jun 21, 2026',
        type: 'image',
        src: '/assets/aistudio/image__1__1784734858198_e95c3693.webp',
      },
    ],
  },
  {
    id: 'inamigos-writing',
    role: 'Content Writing Intern',
    organization: 'InAmigos Foundation',
    period: 'Jun 27 – Jul 10, 2026',
    mode: 'Remote',
    summary:
      'Completed a two-week content writing internship focused on structured technical and outreach writing for social-impact initiatives.',
    highlights: [
      'Authored concise, audience-ready written deliverables within scheduled campaign deadlines.',
    ],
    stack: 'Technical Writing · Content Strategy',
    proofs: [
      {
        label: 'Completion Certificate',
        title: 'InAmigos Foundation Content Writing Internship',
        issuer: 'InAmigos Foundation',
        date: 'Jul 25, 2026',
        type: 'pdf',
        src: '/assets/aistudio/ARJUN_PV__Writing_bed7c396.pdf',
      },
    ],
  },
  {
    id: 'gfg-campus-mantri',
    role: 'Campus Mantri',
    organization: 'GeeksforGeeks',
    period: 'Jan – Jun 2026 · 6-Month Tenure',
    mode: 'JCT College of Engineering & Technology',
    summary:
      'Represented GeeksforGeeks on campus during a completed 6-month tenure, supporting peer coding initiatives, technical events, and student learning resources.',
    highlights: [
      'Served as campus liaison between GeeksforGeeks and student developers at JCT College.',
      'Received formal Completion Certificate and Letter of Recommendation for the January–June 2026 tenure.',
    ],
    stack: 'Community Leadership · Events · Developer Advocacy',
    proofs: [
      {
        label: 'Completion Certificate',
        title: 'GeeksforGeeks Campus Mantri Completion Certificate',
        issuer: 'GeeksforGeeks',
        date: '2026 · 6-Month Tenure',
        type: 'image',
        src: '/assets/aistudio/gfg_certifcate_29b3a030.webp',
        credentialId: 'serenakyat',
      },
      {
        label: 'Letter of Recommendation',
        title: 'GeeksforGeeks Campus Mantri Letter of Recommendation',
        issuer: 'GeeksforGeeks',
        date: 'Jan – Jun 2026',
        type: 'image',
        src: '/assets/aistudio/gfg_LOR_29d11937.webp',
      },
    ],
  },
  {
    id: 'google-student-ambassador',
    role: 'Google Student Ambassador',
    organization: 'Communique × Google',
    period: 'May 2026 – Present · Sem 1 Completed',
    mode: 'Hybrid · JCT College',
    summary:
      'Completed Semester 1 of the Google Student Ambassador Program 2026, hosting live sessions and sharing practical Gemini demonstrations with peers.',
    highlights: [
      'Completed Semester 1 program requirements certified on November 4, 2026.',
      'Hosted peer learning sessions and demo reels introducing Gemini workflows to students.',
    ],
    stack: 'Google Gemini · AI Workshops · Developer Community',
    proofs: [
      {
        label: 'Sem 1 Completion',
        title: 'Google Student Ambassador Program 2026 — Semester 1',
        issuer: 'Communique × Google',
        date: 'Nov 4, 2026',
        type: 'pdf',
        src: '/assets/aistudio/GSA_Semester1_Completion_Certificate_Arjun_08ff4ae0.pdf',
      },
    ],
  },
  {
    id: 'aws-sbcl-programme',
    role: 'AWS SBCL 6-Week Programme (Completed)',
    organization: 'AWS · JCT College (Guided by Reya Bhatt)',
    period: '2026 · 6-Week Programme',
    mode: 'Campus Community Programme',
    summary:
      'Completed the 6-week AWS SBCL campus programme focused on cloud and AI awareness and peer learning at JCT College of Engineering and Technology.',
    highlights: [
      'Earned official Completion Certificate for the AWS SBCL 6-Week Programme under the guidance of Reya Bhatt.',
      'Contributed to campus cloud and AI awareness initiatives (listed accurately as programme completion, not an employment role).',
    ],
    stack: 'AWS Cloud Concepts · AI Awareness · Peer Community',
    proofs: [
      {
        label: 'Completion Certificate',
        title: 'AWS SBCL 6-Week Programme Completion',
        issuer: 'AWS · JCT College',
        date: '2026',
        type: 'pdf',
        src: '/assets/aistudio/Arjun_PV_AWS_SBCL_d83a2a0d.pdf',
      },
    ],
  },
];


export const AWARDS = [
  {
    rank: '#57',
    title: 'Career Readiness Challenge 2026 — National Rank',
    detail: 'Ranked #57 nationally, top 1% of 5,000+ participants, Career Readiness Challenge 2026 (conducted by upDt Education Technology).',
  },
  {
    rank: '1st / 23',
    title: 'Most Deployable Project — Tech for Good 2026',
    detail: 'Awarded for Ulavan Connect, a Tamil WhatsApp AI price verification tool for turmeric farmers powered by Gemini and FastAPI.',
  },
  {
    rank: 'Top 400',
    title: 'PromptWars Virtual — Challenge 3 Leaderboard',
    detail: 'Earned a Top 400 leaderboard position in Google for Developers × Hack2skill PromptWars Virtual (Aug 11, 2026).',
  },
  {
    rank: '40,000+',
    title: 'India AI Impact Buildathon 2026 (Participation)',
    detail: 'Participated alongside 40,000+ participants in HCL GUVI’s nationwide challenge at the India AI Impact Summit — participation only, no rank claimed.',
  },
];

export const PROFICIENCY_SKILLS: ProficiencySkill[] = [
  { name: 'Python', category: 'Languages', level: 'Advanced', percent: 90, note: 'ML pipelines, Flask, FastAPI, Celery & data tooling' },
  { name: 'HTML5 / CSS3', category: 'Languages', level: 'Advanced', percent: 88, note: 'Responsive layouts, Tailwind CSS & accessibility' },
  { name: 'TypeScript / JavaScript', category: 'Languages', level: 'Intermediate', percent: 78, note: 'React 19 / Next.js frontends & Express APIs' },
  { name: 'SQL', category: 'Languages', level: 'Intermediate', percent: 74, note: 'PostgreSQL 16, Supabase RLS, SQLite & Alembic' },
  { name: 'Scikit-learn & TF-IDF', category: 'AI & ML', level: 'Advanced', percent: 84, note: 'Benchmarked classifiers, 3-fold CV & ROC-AUC (94.2% F1)' },
  { name: 'Pandas, NLTK & VADER', category: 'AI & ML', level: 'Intermediate', percent: 76, note: 'EDA, NLP preprocessing & sentiment pipelines' },
  { name: 'Plotly & FPDF2', category: 'AI & ML', level: 'Intermediate', percent: 74, note: 'Interactive charts & automated PDF report exports' },
  { name: 'Gemini API & Prompting', category: 'Generative AI', level: 'Advanced', percent: 86, note: 'Few-shot prompt chains & Google AI Studio apps' },
  { name: 'LLM Fallback & Rate Limits', category: 'Generative AI', level: 'Intermediate', percent: 78, note: '5-model fallback routing & HTTP 429 key rotation' },
  { name: 'AI Agent Workflows', category: 'Generative AI', level: 'Hands-On', percent: 68, note: 'Anthropic Claude Code & reusable agent skills' },
  { name: 'Flask & FastAPI', category: 'Web, Data & Cloud', level: 'Advanced', percent: 85, note: 'REST APIs, /predict inference & WhatsApp webhooks' },
  { name: 'React 19, Next.js & Express', category: 'Web, Data & Cloud', level: 'Intermediate', percent: 78, note: 'Full-stack web apps with 14+ REST endpoints' },
  { name: 'Celery, Redis & WebSockets', category: 'Web, Data & Cloud', level: 'Intermediate', percent: 72, note: 'Async job queues & Flask-SocketIO live updates' },
  { name: 'Docker, Render & Cloud Run', category: 'Web, Data & Cloud', level: 'Intermediate', percent: 74, note: 'Multi-stage containers, Netlify & Cloud Run demos' },
  { name: 'Git / GitHub & Tesseract OCR', category: 'Web, Data & Cloud', level: 'Hands-On', percent: 72, note: 'Version control & scanned PDF OCR fallback' },
];





export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'tl-btech',
    date: '2024 – 2028 (Expected)',
    title: 'B.Tech in Artificial Intelligence & Data Science',
    subtitle: 'JCT College of Engineering and Technology, Coimbatore · CGPA 8.01/10',
    kind: 'education',
    detail: 'Pursuing undergraduate engineering specializing in machine learning, algorithms, NLP, and Generative AI projects.',
  },
  {
    id: 'tl-advfiction',
    date: 'Nov 2026 – Present',
    title: 'AI Automation Developer Intern — Advfiction Private Limited',
    subtitle: 'Remote · Team of 3',
    kind: 'experience',
    detail: 'Building a member management and WhatsApp birthday automation system with an HTML/CSS/JS frontend and FastAPI backend.',
  },
  {
    id: 'tl-gsa',
    date: 'Nov 4, 2026',
    title: 'Google Student Ambassador — Semester 1 Completed',
    subtitle: 'Communique × Google',
    kind: 'milestone',
    detail: 'Completed Semester 1 requirements including live sessions and demo reels on campus.',
    proofId: 'gsa-sem1',
  },
  {
    id: 'tl-promptwars',
    date: 'Aug 11, 2026',
    title: 'PromptWars Virtual — Top 400 Leaderboard',
    subtitle: 'Google for Developers × Hack2skill · Challenge 3',
    kind: 'milestone',
    detail: 'Placed inside the Top 400 leaderboard for Challenge 3 building functional Generative AI apps.',
    proofId: 'promptwars-top400',
  },
  {
    id: 'tl-aws-sbcl',
    date: '2026',
    title: 'AWS SBCL 6-Week Programme Completed',
    subtitle: 'AWS · JCT College (Guided by Reya Bhatt)',
    kind: 'milestone',
    detail: 'Completed the 6-week campus cloud and AI awareness programme with verified completion certificate.',
    proofId: 'aws-sbcl-6wk',
  },
  {
    id: 'tl-inamigos-writing',
    date: 'Jun – Jul 2026',
    title: 'Content Writing Intern — InAmigos Foundation',
    subtitle: 'Remote · Completed',
    kind: 'experience',
    detail: 'Completed two-week content writing internship (Jun 27 – Jul 10, 2026).',
    proofId: 'inamigos-writing-cert',
  },
  {
    id: 'tl-gfg',
    date: 'Jan – Jun 2026',
    title: 'GeeksforGeeks Campus Mantri (Completed)',
    subtitle: '6-Month Tenure · Certificate & LOR',
    kind: 'experience',
    detail: 'Supported campus coding initiatives and peer events at JCT College; received formal completion cert and LOR.',
    proofId: 'gfg-completion',
  },
  {
    id: 'tl-horizon',
    date: 'May – Jun 2026',
    title: 'AI & Data Science Intern — Horizon TechX',
    subtitle: 'Remote · Built Lumiq NLP Platform',
    kind: 'experience',
    detail: 'Built containerized Flask + Scikit-learn + Celery/Redis dashboard reaching 94.2% F1 and 0.964 ROC-AUC.',
    proofId: 'horizon-techx-cert',
  },
  {
    id: 'tl-inamigos',
    date: 'May – Jun 2026',
    title: 'Web Development Intern — InAmigos Foundation',
    subtitle: 'Remote · Built AI Interview Coach',
    kind: 'experience',
    detail: 'Delivered a Gemini-powered mock interview web app on Google Cloud Run with a 5-model fallback chain.',
    proofId: 'inamigos-web-cert',
  },
  {
    id: 'tl-anthropic',
    date: 'May 3, 2026',
    title: 'Anthropic Dual Completion',
    subtitle: 'Claude Code 101 & Introduction to Agent Skills',
    kind: 'milestone',
    detail: 'Completed two official Anthropic courses on agentic coding and reusable AI agent skills.',
    proofId: 'anthropic-claude-code-101',
  },
  {
    id: 'tl-tech-for-good',
    date: '2026',
    title: 'Most Deployable Project — Tech for Good 2026',
    subtitle: 'Ulavan Connect · 1st among 23 Teams',
    kind: 'milestone',
    detail: 'Built Tamil WhatsApp AI price verification for turmeric farmers powered by Gemini, FastAPI, and AGMARKNET.',
  },
  {
    id: 'tl-crc',
    date: 'Feb 28, 2026',
    title: 'National Rank #57 — Career Readiness Challenge 2026',
    subtitle: 'Top 1% of 5,000+ participants · upDt Education Technology',
    kind: 'milestone',
    detail: 'Cleared all national aptitude and technical readiness phases in the top 1%.',
    proofId: 'crc-2026',
  },
  {
    id: 'tl-buildathon',
    date: 'Feb 16, 2026',
    title: 'India AI Impact Buildathon (Participation)',
    subtitle: 'HCL GUVI · 40,000+ Participants (No rank claimed)',
    kind: 'milestone',
    detail: 'Participated nationwide in AI problem-solving at the India AI Impact Summit 2026.',
    proofId: 'india-ai-buildathon',
  },
  {
    id: 'tl-hse',
    date: '2022 – 2024',
    title: 'Higher Secondary Education (HSE — Science)',
    subtitle: 'GHSS Kadambur, Kerala · 87.1%',
    kind: 'education',
    detail: 'Built analytical foundations in mathematics, physics, and computer science.',
  },
  {
    id: 'tl-sslc',
    date: '2022',
    title: 'Secondary School Leaving Certificate (SSLC)',
    subtitle: 'GHSS Kadambur, Kerala · 79%',
    kind: 'education',
    detail: 'Completed secondary schooling in Kerala.',
  },
];
