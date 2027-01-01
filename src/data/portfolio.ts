export type DocType = 'image' | 'pdf';

export type CredentialCategory =
  | 'all'
  | 'ai'
  | 'data'
  | 'internships'
  | 'competitions';

export type CredentialTier = 'verified' | 'course';

export interface ProofDocument {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CredentialCategory, 'all'>;
  tier: CredentialTier;
  type: DocType;
  src: string;
  credentialId?: string;
  summary: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  mode: string;
  summary: string;
  highlights: string[];
  stack: string;
  proofs: {
    label: string;
    title: string;
    issuer: string;
    date: string;
    type: DocType;
    src: string;
    credentialId?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  award?: string;
  featured?: boolean;
  stack: string;
  problem: string;
  solution: string;
  impact: string;
  repoUrl?: string;
  liveUrl?: string;
  metrics: { label: string; value: string }[];
}

export const PROFILE = {
  name: 'Arjun PV',
  monogram: 'AP',
  role: 'AI & Data Science Student',
  headline: 'Building Applied AI & ML Projects',
  lead: 'AI & Data Science student building applied ML, NLP and Generative AI projects with Python, TypeScript, Flask, FastAPI, Celery/Redis, and the Gemini API.',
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
    'I am a B.Tech AI & Data Science student at JCT College of Engineering and Technology focused on turning models and LLM workflows into working web applications. Ranked #57 nationally, top 1% of 5,000+ participants, Career Readiness Challenge 2026, and winner of Most Deployable Project at Tech for Good 2026 across 23 teams.',
  valueProps: [
    {
      title: 'Full-stack ML delivery',
      detail: 'Builds containerized APIs, async Celery/Redis queues, rate limiting, and deployed cloud demos instead of notebook-only experiments.',
    },
    {
      title: 'Measured ML & LLM reliability',
      detail: 'Validates classifiers with stratified cross-validation and builds multi-model Gemini fallback chains to handle HTTP 429 quota limits.',
    },
    {
      title: 'Documented track record',
      detail: 'Completed Semester 1 as a Google Student Ambassador, a 6-month GeeksforGeeks Campus Mantri tenure, and hands-on AI & web internships.',
    },
  ],
  quickFacts: [
    { label: 'Focus', value: 'Applied ML · NLP · GenAI' },
    { label: 'Location', value: 'Kerala / Coimbatore, IN' },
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
      items: 'Flask · FastAPI · Express · React 19 · Next.js · Node.js · Celery · Redis · PostgreSQL · Supabase · Docker · Google Cloud Run · Render · Netlify',
      detail: 'Containerized deployments, async workers, real-time progress streaming, and row-level security.',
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
];

// AI/ML work leads first, before Ulavan Connect, TallySync Portal, Student Management System, and ShoPperZ
export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-interview-coach',
    title: 'AI Interview Coach',
    subtitle: 'Gemini Mock Interview Platform',
    year: '2026',
    featured: true,
    stack: 'React 19 · TypeScript · Express · Gemini API · Google Cloud Run',
    problem:
      'Students preparing for technical interviews lack structured role-specific feedback and frequently encounter quota failures during live LLM mock sessions.',
    solution:
      'Built a Google Cloud Run web app during the InAmigos Foundation internship featuring scored evaluations across 11 company question banks and a 5-model Gemini fallback chain with HTTP 429 API-key rotation.',
    impact:
      'Delivered end-to-end mock interviews with structured per-answer coaching feedback and resilient quota fallback handling.',
    repoUrl: 'https://github.com/arjunpv1312',
    metrics: [
      { label: 'Question Banks', value: '11' },
      { label: 'Fallback Chain', value: '5 Models' },
    ],
  },
  {
    id: 'ai-resume-pro',
    title: 'AI Resume Analyzer Pro',
    subtitle: 'Resume Analysis & ATS Scoring App',
    year: '2026',
    featured: true,
    stack: 'React 19 · TypeScript · Node.js · Express · Gemini API · Tesseract OCR · BM25',
    problem:
      'Job seekers lose interviews to opaque ATS filters, formatting defects, and missing keywords — while many analyzers fail silently on scanned PDFs or retain personal resumes server-side.',
    solution:
      'Built a privacy-first full-stack app via Google AI Studio with 14 REST endpoints parsing PDF, DOCX, TXT, and XLSX uploads (with Tesseract OCR fallback), rule-based BM25 keyword matching, and deterministic ATS scoring.',
    impact:
      'Zero server-side document retention after session completion, delivering transparent formatting audits and job-description gap scoring.',
    repoUrl: 'https://github.com/arjunpv1312/AI-Resume-Analyzer',
    liveUrl: 'https://ais-pre-dy4l4r6gvgehsxaprdkgra-893539578143.asia-southeast1.run.app',
    metrics: [
      { label: 'REST Endpoints', value: '14' },
      { label: 'Retention', value: 'Zero' },
    ],
  },
  {
    id: 'lumiq',
    title: 'Lumiq',
    subtitle: 'EDA, Sentiment & Reporting Dashboard',
    year: '2026',
    featured: true,
    stack: 'Flask · Python · Pandas · Scikit-learn · NLTK/VADER · Plotly · FPDF2 · Celery · Redis · Docker · Render',
    problem:
      'Small teams uploading raw CSV feedback datasets lack automated workflows for exploratory analysis, sentiment scoring, and export-ready reports without blocking web requests.',
    solution:
      'Built an async Flask dashboard with Celery/Redis workers on PostgreSQL 16, Flask-SocketIO progress streaming, interactive Plotly charts, FPDF2 report exports, and a benchmarked TF-IDF classifier pipeline served at /predict.',
    impact:
      'Best classifier reached 94.2% weighted F1 and 0.964 ROC-AUC on an 80/20 stratified split under 3-fold cross-validation, deployed on Render.',
    repoUrl: 'https://github.com/arjunpv1312/HorizonTechX_Lumiq',
    metrics: [
      { label: 'Weighted F1', value: '94.2%' },
      { label: 'ROC-AUC', value: '0.964' },
    ],
  },
  {
    id: 'ulavan-connect',
    title: 'Ulavan Connect',
    subtitle: 'WhatsApp AI Price Verification for Turmeric Farmers',
    year: '2026',
    award: 'Most Deployable Project · Tech for Good 2026 (23 teams)',
    stack: 'Gemini API · FastAPI · WhatsApp Webhook · AGMARKNET · Google Cloud Run',
    problem:
      'Turmeric farmers receiving verbal or text trader offers in Tamil struggle to verify whether quoted prices are fair against official mandi rates.',
    solution:
      'In a team of 3, built the Gemini prompt-chaining pipeline extracting turmeric variety and trader price from Tamil voice/text messages, comparing offers against AGMARKNET rates with a 30-day backup cache via a FastAPI /verify-price webhook.',
    impact:
      'Won Most Deployable Project at Tech for Good 2026 (Zero Hunger & Economic Growth track) across 23 competing teams.',
    metrics: [
      { label: 'Award Rank', value: '1st / 23' },
      { label: 'Offline Cache', value: '30-Day' },
    ],
  },
  {
    id: 'tallysync-portal',
    title: 'TallySync Portal',
    subtitle: 'Row-Level Secure Accounting Sync Dashboard',
    year: '2026',
    stack: 'Next.js · Supabase · PostgreSQL',
    problem:
      'Teams working with desktop TallyPrime records need controlled web access to synced accounting summaries without exposing another account’s financial rows.',
    solution:
      'Built a Next.js dashboard backed by Supabase and PostgreSQL that syncs TallyPrime accounting data with database row-level security policies.',
    impact:
      'Enabled scoped multi-user visibility over synced accounting data directly in the browser.',
    metrics: [
      { label: 'Auth Layer', value: 'RLS' },
      { label: 'Database', value: 'Postgres' },
    ],
  },
  {
    id: 'student-management',
    title: 'Student Management System',
    subtitle: 'Full-Stack CRUD Administration Portal',
    year: '2025',
    stack: 'Python · Flask · SQLite · HTML5 · CSS3 · Bootstrap',
    problem:
      'Manual spreadsheet record keeping introduces duplicate entries, slow lookup times, and inconsistent student data across administrative tasks.',
    solution:
      'Built a SQLite-backed Flask CRUD application supporting structured add, edit, delete, and search operations through a responsive admin interface.',
    impact:
      'Centralized student record storage with persistent database state and instant query filtering.',
    repoUrl: 'https://github.com/arjunpv1312/student_management',
    metrics: [
      { label: 'Architecture', value: 'CRUD' },
      { label: 'Database', value: 'SQLite' },
    ],
  },
  {
    id: 'shopperz',
    title: 'ShoPperZ',
    subtitle: 'Zero-Framework Responsive Storefront',
    year: '2025',
    stack: 'HTML5 · CSS3 · Vanilla JavaScript · GitHub Pages',
    problem:
      'Heavy frontend bundles slow down simple product catalogs and reduce usability on low-bandwidth mobile devices.',
    solution:
      'Built a responsive e-commerce storefront with an auto-sliding banner, category product grid, interactive cart state, and mobile navigation using pure HTML, CSS, and JavaScript.',
    impact:
      'Deployed live on GitHub Pages with zero external runtime framework dependencies.',
    repoUrl: 'https://github.com/arjunpv1312/ShoPperZ',
    liveUrl: 'https://arjunpv1312.github.io/ShoPperZ/',
    metrics: [
      { label: 'Dependencies', value: '0' },
      { label: 'Hosting', value: 'GH Pages' },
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

// Clean split: tier === 'verified' (Verified Certifications, Assessments & Official Proof)
// vs tier === 'course' (Course Completions, Workshops & Participation)
export const CREDENTIALS: ProofDocument[] = [
  // === VERIFIED CERTIFICATIONS, ASSESSMENTS & OFFICIAL PROOF ===
  {
    id: 'crc-2026',
    title: 'Career Readiness Challenge 2026 — Rank #57',
    issuer: 'upDt Education Technology',
    date: 'Feb 28, 2026',
    category: 'competitions',
    tier: 'verified',
    type: 'image',
    src: '/assets/aistudio/update_quiz_certificate_1777796791712_dab1d433.webp',
    summary: 'Ranked #57 nationally, top 1% of 5,000+ participants, Career Readiness Challenge 2026.',
    featured: true,
  },
  {
    id: 'promptwars-top400',
    title: 'PromptWars Virtual — Top 400 Leaderboard (Challenge 3)',
    issuer: 'Google for Developers × Hack2skill',
    date: 'Aug 11, 2026',
    category: 'competitions',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/2026H2S06PWVCHL3-AT00285_00144b4f.pdf',
    credentialId: '2026H2S06PWVCHL3-AT00285',
    summary: 'Certificate of Achievement for reaching the Top 400 Leaderboard in Challenge 3 of PromptWars Virtual.',
    featured: true,
  },
  {
    id: 'infotact-genai-exam',
    title: 'Generative AI Assessment Test — 50/60 (83.3%, Rank 96)',
    issuer: 'Infotact Solutions · Qwiktest',
    date: '2026',
    category: 'ai',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/ARJUN_PV_certificate_749e7e50.pdf',
    summary: 'Scored 50 out of 60 (83.3%) and placed Rank 96 on the ISO 9001:2015 Qwiktest Generative AI assessment.',
    featured: true,
  },
  {
    id: 'india-ai-buildathon',
    title: 'India AI Impact Buildathon (Participation — 40,000+ Participants)',
    issuer: 'HCL GUVI · India AI Impact Summit 2026',
    date: 'Feb 16, 2026',
    category: 'competitions',
    tier: 'verified',
    type: 'image',
    src: '/assets/aistudio/HCL_GUVI_Certification_-_1R27h7F89d7b2BS26I_cac8e65c.webp',
    summary: 'Participation certificate alongside 40,000+ participants nationwide (participation only, no rank claimed).',
    featured: true,
  },
  {
    id: 'horizon-techx-cert',
    title: 'AI & Data Science Virtual Internship Completion',
    issuer: 'Horizon TechX',
    date: 'May 27 – Jun 28, 2026',
    category: 'internships',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/CERTIFICATE_1784734858212_12567511.pdf',
    credentialId: 'HTX-2025/251',
    summary: 'MSME-registered internship completion certificate covering EDA, NLP sentiment analysis, and Docker deployment.',
    featured: true,
  },
  {
    id: 'horizon-techx-lor',
    title: 'Letter of Recommendation — AI & Data Science',
    issuer: 'Horizon TechX',
    date: 'Jun 28, 2026',
    category: 'internships',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/LOR_1782367625288_2b7e2573.pdf',
    summary: 'Formal recommendation recognizing engineering execution during the Horizon TechX internship.',
  },
  {
    id: 'inamigos-web-cert',
    title: 'Web Development Internship Completion Certificate',
    issuer: 'InAmigos Foundation',
    date: 'May 20 – Jun 3, 2026',
    category: 'internships',
    tier: 'verified',
    type: 'image',
    src: '/assets/aistudio/image_1784734858200_1d1fbb5a.webp',
    summary: 'Completed two-week sprint shipping AI Interview Coach with React 19, Express, and Gemini API.',
    featured: true,
  },
  {
    id: 'inamigos-appreciation',
    title: 'Certificate of Appreciation — Web Development',
    issuer: 'InAmigos Foundation',
    date: 'Jun 21, 2026',
    category: 'internships',
    tier: 'verified',
    type: 'image',
    src: '/assets/aistudio/image__1__1784734858198_e95c3693.webp',
    summary: 'Appreciation certificate recognizing timely delivery during the web development sprint.',
  },
  {
    id: 'inamigos-writing-cert',
    title: 'Content Writing Internship Completion Certificate',
    issuer: 'InAmigos Foundation',
    date: 'Jun 27 – Jul 10, 2026',
    category: 'internships',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/ARJUN_PV__Writing_bed7c396.pdf',
    summary: 'Completed two-week content writing internship at InAmigos Foundation (issued Jul 25, 2026).',
  },
  {
    id: 'gfg-completion',
    title: 'Campus Mantri Completion Certificate (6-Month Tenure)',
    issuer: 'GeeksforGeeks',
    date: 'Jan – Jun 2026',
    category: 'internships',
    tier: 'verified',
    type: 'image',
    src: '/assets/aistudio/gfg_certifcate_29b3a030.webp',
    credentialId: 'serenakyat',
    summary: 'Official completion certificate for the 6-month GeeksforGeeks Campus Mantri tenure at JCT College.',
    featured: true,
  },
  {
    id: 'gfg-lor',
    title: 'Letter of Recommendation — Campus Mantri Program',
    issuer: 'GeeksforGeeks',
    date: 'Jan – Jun 2026',
    category: 'internships',
    tier: 'verified',
    type: 'image',
    src: '/assets/aistudio/gfg_LOR_29d11937.webp',
    summary: 'Formal recommendation signed by Chinmoy Lenka, Associate VP Growth at GeeksforGeeks.',
  },
  {
    id: 'gsa-sem1',
    title: 'Google Student Ambassador Program 2026 — Semester 1 Completion',
    issuer: 'Communique × Google',
    date: 'Nov 4, 2026',
    category: 'internships',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/GSA_Semester1_Completion_Certificate_Arjun_08ff4ae0.pdf',
    summary: 'Official certificate for completing Semester 1 of the Google Student Ambassador Program 2026.',
    featured: true,
  },
  {
    id: 'aws-sbcl-6wk',
    title: 'AWS SBCL 6-Week Programme Completion',
    issuer: 'AWS · JCT College (Guided by Reya Bhatt)',
    date: '2026',
    category: 'data',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/Arjun_PV_AWS_SBCL_d83a2a0d.pdf',
    summary: 'Completion certificate for the 6-week cloud and AI campus awareness programme (programme completion only).',
  },
  {
    id: 'google-ai-studio',
    title: 'Build & Deploy Apps with Google AI Studio & Multilingual AI Speech App',
    issuer: 'HCL GUVI · Google for Education Partner',
    date: 'Jan 25, 2026',
    category: 'ai',
    tier: 'verified',
    type: 'image',
    src: '/assets/aistudio/hcl_guvi_google_ai_studio_vibe_coding.webp',
    credentialId: '789M6Cv7110eml369B',
    summary: 'Certificate covering prompt design, prototyping, and multilingual AI speech app deployment with Google AI Studio.',
  },
  {
    id: 'anthropic-claude-code-101',
    title: 'Claude Code 101',
    issuer: 'Anthropic',
    date: 'May 3, 2026',
    category: 'ai',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/anthropic_claude_code_101.pdf',
    summary: 'Official Anthropic completion certificate covering agentic coding workflows with Claude Code.',
    featured: true,
  },
  {
    id: 'anthropic-intro-agent-skills',
    title: 'Introduction to Agent Skills',
    issuer: 'Anthropic',
    date: 'May 3, 2026',
    category: 'ai',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/anthropic_intro_agent_skills.pdf',
    summary: 'Official Anthropic completion certificate on designing reusable AI agent skills.',
  },
  {
    id: 'aws-genai-diffusion',
    title: 'Generative AI with Diffusion Models',
    issuer: 'AWS Training & Certification',
    date: 'Feb 3, 2026',
    category: 'ai',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/gen_ai_certificate_1777796791716_8c191f4b.pdf',
    summary: 'AWS Training & Certification credential on diffusion architectures and generative modeling.',
  },
  {
    id: 'aws-clf-c02',
    title: 'Official Practice Question Set: AWS Certified Cloud Practitioner (CLF-C02)',
    issuer: 'AWS Training & Certification',
    date: 'Feb 2, 2026',
    category: 'data',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/cloud_aws_certificate_1777796791718_934eca03.pdf',
    summary: 'Completed official AWS CLF-C02 cloud concepts, security, pricing, and architecture practice set.',
  },
  {
    id: 'msft-genai-agents',
    title: 'Introduction to Generative AI and Agents',
    issuer: 'Microsoft',
    date: 'Feb 11, 2026',
    category: 'ai',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/Introduction_to_generative_AI_and_agents_1777796791714_87d13204.pdf',
    summary: 'Foundations of generative models, reasoning loops, and agentic application patterns.',
  },
  {
    id: 'msft-data-analytics',
    title: 'Get Started with Microsoft Data Analytics',
    issuer: 'Microsoft',
    date: 'Feb 7, 2026',
    category: 'data',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/microsoft_data_analytics_certificate_1777796791715_8692e5f1.pdf',
    summary: 'Core data analytics lifecycle, modeling, and business intelligence foundations.',
  },
  {
    id: 'msft-power-bi',
    title: 'Get Started Building with Power BI',
    issuer: 'Microsoft',
    date: 'Apr 13, 2025',
    category: 'data',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/power_bi_certificate_1777796791721_eba20b2c.pdf',
    summary: 'Interactive dashboards, data shaping, and visual reporting in Power BI.',
  },
  {
    id: 'infosys-ml-python',
    title: 'Explore Machine Learning using Python',
    issuer: 'Infosys Springboard',
    date: 'Mar 29, 2026',
    category: 'ai',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/machine_learing_infosys_1777796791704_431fe19d.pdf',
    summary: 'Supervised and unsupervised ML workflows implemented in Python.',
  },
  {
    id: 'yuva-ai',
    title: 'Yuva AI for All',
    issuer: 'NASSCOM FutureSkills Prime · IndiaAI',
    date: 'Apr 26, 2026',
    category: 'ai',
    tier: 'verified',
    type: 'pdf',
    src: '/assets/aistudio/ARJUN_PV_385270_1777796791700_34f090bb.pdf',
    summary: 'National AI literacy and foundational skills credential under IndiaAI.',
  },
  {
    id: 'kaggle-python-course',
    title: 'Python Course Completion',
    issuer: 'Kaggle',
    date: 'May 7, 2026',
    category: 'data',
    tier: 'verified',
    type: 'image',
    src: '/assets/aistudio/Arjun_pv_-_Python_1782367625292_3d992337.webp',
    summary: 'Python programming completion certificate from Kaggle Learn.',
  },
  {
    id: 'kaggle-python-badge',
    title: 'Python Coder Badge',
    issuer: 'Kaggle',
    date: 'Nov 10, 2025',
    category: 'data',
    tier: 'verified',
    type: 'image',
    src: '/assets/aistudio/Python_Coder_certificate_1777796791697_d6d51abf.webp',
    summary: 'Earned Kaggle Python Coder badge.',
  },
  {
    id: 'hcl-guvi-blogathon',
    title: 'HCL GUVI AI Blogathon — Chennai 2026',
    issuer: 'HCL GUVI',
    date: '2026',
    category: 'competitions',
    tier: 'verified',
    type: 'image',
    src: '/assets/aistudio/cert_hcl_guvi_blogathon_e09650d3.webp',
    credentialId: 'T5KkVw7791A45074Hc',
    summary: 'Technical AI-focused content creation and community knowledge sharing.',
  },

  // === COURSE COMPLETIONS, WORKSHOPS & PARTICIPATION ===
  {
    id: 'kaggle-5day-agents',
    title: '5-Day AI Agents: Intensive Vibe Coding Course',
    issuer: 'Kaggle',
    date: 'Jul 30, 2026',
    category: 'ai',
    tier: 'course',
    type: 'image',
    src: '/assets/aistudio/5-Day_AI_Agents__Intensive_Vibe_Coding_Course_cdac91fd.webp',
    summary: 'Free intensive course badge covering rapid prototyping with AI agents.',
  },
  {
    id: 'av-claude-code',
    title: 'Claude Code: The Coding Assistant',
    issuer: 'Analytics Vidhya',
    date: 'Mar 15, 2026',
    category: 'ai',
    tier: 'course',
    type: 'pdf',
    src: '/assets/aistudio/ARJUN_PV_-_2026-03-15_e615203c.pdf',
    credentialId: 'hrksbnqqk0',
    summary: 'Short course on AI-assisted coding workflows and repository automation.',
  },
  {
    id: 'av-replit',
    title: 'Vibe Coding with Replit',
    issuer: 'Analytics Vidhya',
    date: 'Mar 26, 2026',
    category: 'ai',
    tier: 'course',
    type: 'pdf',
    src: '/assets/aistudio/ARJUN_PV_-_2026-03-26_e7593d13.pdf',
    credentialId: 'b9mlafmd4l',
    summary: 'Short course on rapid application prototyping with AI agents on Replit.',
  },
  {
    id: 'av-windsurf',
    title: 'Guide to Vibe Coding in Windsurf',
    issuer: 'Analytics Vidhya',
    date: 'Mar 30, 2026',
    category: 'ai',
    tier: 'course',
    type: 'pdf',
    src: '/assets/aistudio/ARJUN_PV_-_2026-03-30_7d44a2cd.pdf',
    credentialId: '19blexnhcy',
    summary: 'Short course on iterative development workflows in agentic IDEs.',
  },
  {
    id: 'skillected-ai-tools',
    title: 'Create Your Own AI Tools Using AI Live Python Project Bootcamp',
    issuer: 'SkillEcted',
    date: 'Dec 30, 2025',
    category: 'ai',
    tier: 'course',
    type: 'image',
    src: '/assets/aistudio/1767102057097-certificate_1777796791696_b30826b8.webp',
    credentialId: '9XOEUDUA',
    summary: 'Live Python workshop building practical AI-assisted utilities.',
  },
  {
    id: 'skill-intern-ai',
    title: 'Artificial Intelligence Workshop Completion',
    issuer: 'Skill Intern',
    date: 'Mar 16, 2025',
    category: 'ai',
    tier: 'course',
    type: 'pdf',
    src: '/assets/aistudio/ARJUN_PV_workshop_Completion_certificate_c7d494f6.pdf',
    credentialId: 'SI/WCC12036',
    summary: 'Foundational AI workshop completion certificate.',
  },
  {
    id: 'guvi-master-genai',
    title: 'Master the Power of Generative AI (Webinar)',
    issuer: 'HCL GUVI',
    date: 'Jul 16, 2026',
    category: 'ai',
    tier: 'course',
    type: 'image',
    src: '/assets/aistudio/HCL_GUVI_Certification_-_IWS8501y24s64l771M_b99ef91e.webp',
    credentialId: 'IWS8501y24s64l771M',
    summary: 'Webinar participation on applied Generative AI systems.',
  },
  {
    id: 'guvi-genai-101',
    title: 'Generative AI 101 (Webinar)',
    issuer: 'HCL GUVI',
    date: 'Jul 10, 2026',
    category: 'ai',
    tier: 'course',
    type: 'image',
    src: '/assets/aistudio/HCL_GUVI_Certification_-_6Qye98q3u12Yp79668_5b8cbd8b.webp',
    credentialId: '6Qye98q3u12Yp79668',
    summary: 'Introductory webinar participation covering core GenAI concepts.',
  },
  {
    id: 'gsa-social-media-masterclass',
    title: 'Social Media Masterclass — Team Gemini',
    issuer: 'Google Student Ambassador Program',
    date: 'Aug 20, 2026',
    category: 'internships',
    tier: 'course',
    type: 'pdf',
    src: '/assets/aistudio/Masterclass_Certificate_Arjun_8fe513e4.pdf',
    summary: 'Participation certificate for community impact content and audience strategy masterclass.',
  },
  {
    id: 'mindluster-gtm',
    title: 'Google Tag Manager',
    issuer: 'Mindluster',
    date: 'Sep 30, 2023',
    category: 'data',
    tier: 'course',
    type: 'pdf',
    src: '/assets/aistudio/Mindluster_Certificate_f21ec9d7.pdf',
    credentialId: '11159516797',
    summary: 'Free course completion on event tagging and web analytics basics.',
  },
  {
    id: 'oiequestra-iitm',
    title: 'OIEquestra: Newgen × AI Club IITM (Participation)',
    issuer: 'Unstop · IIT Madras',
    date: '2026',
    category: 'competitions',
    tier: 'course',
    type: 'pdf',
    src: '/assets/aistudio/9ea34bf9-c83a-4541-81a8-dab3c19e988b_c9ccd425.pdf',
    summary: 'Participation certificate for OIEquestra organized by Newgen and AI Club IIT Madras.',
  },
  {
    id: 'tvs-credit-epic8',
    title: 'TVS Credit E.P.I.C 8.0 — IT Challenge (Participation)',
    issuer: 'TVS Credit',
    date: 'Oct 10, 2026',
    category: 'competitions',
    tier: 'course',
    type: 'pdf',
    src: '/assets/aistudio/c1255a9a-3410-4f91-9849-6745ba97d9f5_ee91aebb.pdf',
    summary: 'Participated as team DevMentis in the TVS Credit E.P.I.C 8.0 IT Challenge.',
  },
  {
    id: 'campuscrew-quizoff-2026',
    title: 'QuizOff 2026: India’s Biggest AI Quiz (Participation)',
    issuer: 'CampusCrew × Unstop',
    date: 'Jul 19, 2026',
    category: 'competitions',
    tier: 'course',
    type: 'image',
    src: '/assets/aistudio/30b901f7-3b50-4eef-a1e4-cc11b6138864_8d6786fc.webp',
    summary: 'Participated in QuizOff 2026 AI quiz hosted on Unstop.',
  },
  {
    id: 'campuscrew-excellence',
    title: 'CampusCrew Quiz Top Performers Recognition',
    issuer: 'CampusCrew',
    date: 'Dec 2026',
    category: 'competitions',
    tier: 'course',
    type: 'pdf',
    src: '/assets/aistudio/e34ef5e5-cb6c-4fa2-8cee-a03d9759e995_e77472d1.pdf',
    summary: 'Recognition certificate for finishing among top quiz performers on CampusCrew.',
  },
  {
    id: 'hack-the-dsa',
    title: 'HackTheDSA 2026 Certificate',
    issuer: 'HackerRank Campus Crews',
    date: '2026',
    category: 'competitions',
    tier: 'course',
    type: 'pdf',
    src: '/assets/aistudio/hackTheDSA_df3b55fd.pdf',
    summary: 'Participation in HackTheDSA 2026 competitive DSA event.',
  },
  {
    id: 'hack-the-dsa-part',
    title: 'HackTheDSA 2026 Participation Proof',
    issuer: 'HackerRank Campus Crews',
    date: '2026',
    category: 'competitions',
    tier: 'course',
    type: 'pdf',
    src: '/assets/aistudio/certificate_for_participation_in_hack_the_dsa_d7b3adf6.pdf',
    summary: 'Secondary participation certificate for HackTheDSA 2026.',
  },
  {
    id: 'nexa-code-cup',
    title: 'Nexa Code Cup',
    issuer: 'GL Bajaj Group of Institutions · NexaSphere',
    date: 'May 29–30, 2026',
    category: 'competitions',
    tier: 'course',
    type: 'pdf',
    src: '/assets/aistudio/next_code_certificate_1782367625290_99271f36.pdf',
    summary: 'Competitive coding participation organized by GL Bajaj Group of Institutions.',
  },
  {
    id: 'nexa-code-cup-unstop',
    title: 'Nexa Code Cup — Unstop Participation',
    issuer: 'Unstop · GL Bajaj',
    date: 'May 2026',
    category: 'competitions',
    tier: 'course',
    type: 'pdf',
    src: '/assets/aistudio/29106479-cc00-4d45-a265-6399c3b00320_1782367625289_ec995fc9.pdf',
    summary: 'Unstop-verified certificate of participation in Nexa Code Cup.',
  },
  {
    id: 'guvi-maang-webinar',
    title: 'Top 1% MAANG Career Blueprint (Webinar)',
    issuer: 'HCL GUVI',
    date: 'Jul 14, 2026',
    category: 'competitions',
    tier: 'course',
    type: 'image',
    src: '/assets/aistudio/HCL_GUVI_Certification_-_F6OTuMyz9173241811_1bd05a06.webp',
    credentialId: 'F6OTuMyz9173241811',
    summary: 'Career preparation webinar hosted by HCL GUVI.',
  },
  {
    id: 'skillfied-mentor',
    title: 'Professional Career Development & Industry Orientation',
    issuer: 'Skillfied Mentor',
    date: 'Apr 4, 2026',
    category: 'competitions',
    tier: 'course',
    type: 'pdf',
    src: '/assets/aistudio/participantCertificate_1777796791701_76393927.pdf',
    summary: 'Industry orientation workshop participation certificate.',
  },
  {
    id: 'igen-greenday',
    title: 'IGEN GREENDAY 2024 — Green Pledge Badge',
    issuer: 'Institution of Green Engineers (SDG 17)',
    date: '2024',
    category: 'competitions',
    tier: 'course',
    type: 'pdf',
    src: '/assets/aistudio/Arjun_pv_certificate_1776908552942_231b11aa.pdf',
    credentialId: 'IGEN/GD/24/B01',
    summary: 'Sustainability and community climate pledge recognition.',
  },
  {
    id: 'mybharat-constitution',
    title: 'MyBharat Quiz — Constitution of India',
    issuer: 'Ministry of Youth Affairs & Sports',
    date: 'Jun 15, 2026',
    category: 'competitions',
    tier: 'course',
    type: 'image',
    src: '/assets/aistudio/Certificate__1__ddfff341.webp',
    summary: 'Civic knowledge quiz participation on the Constitution of India.',
  },
  {
    id: 'mybharat-modern-india',
    title: 'MyBharat Quiz — Major Milestones of Modern India',
    issuer: 'Ministry of Youth Affairs & Sports',
    date: 'Jun 15, 2026',
    category: 'competitions',
    tier: 'course',
    type: 'image',
    src: '/assets/aistudio/Certificate_a94efd0c.webp',
    summary: 'National quiz participation recognizing milestones of modern India.',
  },
  {
    id: 'mybharat-nuclear',
    title: 'MyBharat Quiz — India’s Success on Nuclear Technology',
    issuer: 'Ministry of Youth Affairs & Sports',
    date: 'Jun 15, 2026',
    category: 'competitions',
    tier: 'course',
    type: 'image',
    src: '/assets/aistudio/MyBharat_Quiz_Certificate_1784734858209_297b5c7b.webp',
    summary: 'Science and technology quiz participation certificate.',
  },
];

export const CREDENTIAL_FILTERS: { id: CredentialCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'data', label: 'Cloud & Data' },
  { id: 'internships', label: 'Internships & Leadership' },
  { id: 'competitions', label: 'Competitions & Quizzes' },
];

export const FEATURED_CREDENTIAL_IDS = [
  'crc-2026',
  'promptwars-top400',
  'infotact-genai-exam',
  'india-ai-buildathon',
  'horizon-techx-cert',
  'inamigos-web-cert',
  'gfg-completion',
  'gsa-sem1',
  'anthropic-claude-code-101',
];

export interface ProjectCaseDetail {
  role: string;
  architecture: string;
  highlights: string[];
}

export const PROJECT_CASE_DETAILS: Record<string, ProjectCaseDetail> = {
  'ai-interview-coach': {
    role: 'Web Development Intern · InAmigos Foundation',
    architecture: 'React 19 / TypeScript UI → Express API → 5-Model Gemini Fallback Chain (429 API-Key Rotation) → Scored Feedback',
    highlights: [
      'Shipped inside a two-week sprint and deployed on Google Cloud Run.',
      'Covers 11 company question banks with role-specific prompts and per-answer scoring.',
      '5-model fallback chain rotates API keys automatically on HTTP 429 quota limits.',
    ],
  },
  'ai-resume-pro': {
    role: 'Full-Stack Developer & Designer',
    architecture: 'React 19 + TypeScript Frontend → 14 Express REST Endpoints → PDF / DOCX / XLSX Parser (+ Tesseract OCR Fallback) → Rule-Based BM25 & Gemini Analysis',
    highlights: [
      'Handles scanned PDFs via Tesseract OCR fallback rather than silently dropping text.',
      'Deterministic ATS scoring flags formatting issues, BM25 keyword gaps, and generic filenames.',
      'Privacy-first design with zero server-side document retention after session completion.',
    ],
  },
  lumiq: {
    role: 'AI & Data Science Intern · Horizon TechX',
    architecture: 'CSV Upload → Flask API → Celery + Redis Worker → PostgreSQL 16 (Alembic) → Plotly / FPDF2 Exports & /predict Endpoint',
    highlights: [
      'Benchmarked Complement Naive Bayes, Logistic Regression, SGD, and Linear SVM under stratified 3-fold CV.',
      'Best model achieved 94.2% weighted F1 and 0.964 ROC-AUC on an 80/20 stratified split.',
      'Added CSRF protection, per-endpoint rate limiting, multi-stage Docker build on Render, and UptimeRobot checks.',
    ],
  },
  'ulavan-connect': {
    role: 'Team of 3 · Gemini Pipeline, FastAPI & WhatsApp Webhook',
    architecture: 'Tamil Voice / Text on WhatsApp → FastAPI /verify-price Webhook → Gemini Prompt Chain → AGMARKNET (+ 30-Day Cache) → Verdict Reply',
    highlights: [
      'Extracts turmeric variety and trader-quoted price from Tamil voice or text inputs.',
      'Classifies each offer against mandi rates with a 30-day backup price file.',
      'Won Most Deployable Project at Tech for Good 2026 across 23 competing teams.',
    ],
  },
  'tallysync-portal': {
    role: 'Full-Stack Developer',
    architecture: 'Next.js Frontend → Supabase Auth & API → PostgreSQL (Row-Level Security Policies) → Synced TallyPrime Views',
    highlights: [
      'Syncs TallyPrime accounting records into a browser-accessible dashboard.',
      'Enforces PostgreSQL row-level security so accounts only access authorized financial rows.',
    ],
  },
  'student-management': {
    role: 'Full-Stack Student Project',
    architecture: 'Bootstrap Responsive Admin UI → Python Flask Routes → SQLite Relational Storage (CRUD + Search)',
    highlights: [
      'Implements create, read, update, delete, and search workflows for student records.',
      'Replaces manual spreadsheet administration with structured SQLite storage.',
    ],
  },
  shopperz: {
    role: 'Frontend Developer',
    architecture: 'Pure HTML5 + CSS3 + Vanilla JS → Auto-Sliding Hero, Product Grid & Cart State → GitHub Pages',
    highlights: [
      'Built from scratch with zero external JavaScript frameworks.',
      'Includes auto-sliding hero banner, category product grid, shopping cart state, and mobile drawer.',
    ],
  },
};

export type SkillLevel = 'Advanced' | 'Intermediate' | 'Hands-On';

export interface ProficiencySkill {
  name: string;
  category: 'Languages' | 'AI & ML' | 'Generative AI' | 'Web, Data & Cloud';
  level: SkillLevel;
  percent: number;
  note: string;
}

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

export type TimelineKind = 'all' | 'experience' | 'milestone' | 'education';

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  kind: Exclude<TimelineKind, 'all'>;
  detail: string;
  proofId?: string;
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'tl-grad',
    date: '2028 (Expected)',
    title: 'B.Tech Graduation — AI & Data Science',
    subtitle: 'JCT College of Engineering and Technology, Coimbatore',
    kind: 'education',
    detail: 'Maintaining 8.01 / 10 CGPA while building applied ML, NLP, and Generative AI projects.',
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
    id: 'tl-btech-start',
    date: '2024',
    title: 'Started B.Tech in AI & Data Science',
    subtitle: 'JCT College of Engineering and Technology',
    kind: 'education',
    detail: 'Began undergraduate engineering degree specializing in machine learning, algorithms, and data science.',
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
