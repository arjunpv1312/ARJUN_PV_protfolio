export type DocType = 'image' | 'pdf';

export type CredentialCategory =
  | 'all'
  | 'ai'
  | 'data'
  | 'internships'
  | 'competitions';

export interface ProofDocument {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CredentialCategory, 'all'>;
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
  role: 'AI / Machine Learning Engineer Intern',
  headline: 'Building Intelligent Systems That Matter',
  lead: 'AI & Data Science undergraduate engineering production ML, NLP, and Generative AI systems with Python, Flask, FastAPI, Celery/Redis, and Gemini on Google Cloud Run.',
  location: 'Palakkad, Kerala, India',
  email: 'pvarjun527@gmail.com',
  phone: '+91 9946269473',
  headshot: '/assets/aistudio/linkedin_pic_1777799493638_dec68d51.png',
  resumePdf: '/assets/aistudio/arjun_cv_605f33d8.pdf',
  github: 'https://github.com/arjunpv1312',
  linkedin: 'https://www.linkedin.com/in/arjun-pv1312',
  metrics: [
    { value: '#57', label: 'National Rank', context: 'Top 1% of 5,000+ · Career Readiness 2026' },
    { value: '40+', label: 'Verified Credentials', context: 'Certifications, Awards & Proof Letters' },
    { value: '40K+', label: 'Buildathon Peers', context: 'India AI Impact Summit 2026' },
    { value: '94.2%', label: 'Best Model F1', context: 'Lumiq NLP · 0.964 ROC-AUC' },
  ],
  elevatorPitch:
    'I am a B.Tech AI & Data Science undergraduate at JCT College of Engineering and Technology focused on turning models and LLM workflows into reliable, deployed web software. Ranked #57 nationally in Career Readiness Challenge 2026 and winner of Most Deployable Project at Tech for Good 2026 across 23 teams.',
  valueProps: [
    {
      title: 'Production-first engineering',
      detail: 'Ships containerized APIs, async Celery/Redis queues, rate limiting, and health-monitored cloud deployments instead of notebook-only demos.',
    },
    {
      title: 'Measured ML & LLM reliability',
      detail: 'Validates classifiers with stratified cross-validation and builds multi-model Gemini fallback chains to eliminate quota failures.',
    },
    {
      title: 'Verified national track record',
      detail: 'Selected as Google Gemini Student Ambassador and GeeksforGeeks Campus Mantri alongside 30+ verified credentials and two engineering internships.',
    },
  ],
  quickFacts: [
    { label: 'Focus', value: 'ML · NLP · GenAI' },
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
      items: 'Scikit-learn · TF-IDF · NLTK · VADER · TextBlob · Feature Engineering · Stratified k-Fold CV · ROC-AUC · Model Evaluation',
      detail: 'End-to-end NLP classification pipelines with reproducible validation splits.',
    },
    {
      category: 'Generative AI',
      items: 'Gemini API · Prompt Engineering · Few-Shot Prompting · LLM Fallback Design · Retry & Rate-Limit Handling · Google AI Studio',
      detail: 'Resilient multi-model orchestration designed for latency and quota limits.',
    },
    {
      category: 'Engineering & Cloud',
      items: 'Flask · FastAPI · Express · React 19 · Node.js · Celery · Redis · WebSockets · PostgreSQL 16 · Docker · Docker Compose · Google Cloud Run · Render · Git/GitHub',
      detail: 'Containerized deployments, async workers, real-time progress streaming, and CI-friendly APIs.',
    },
  ],
};

export const MARQUEE_ITEMS = [
  'Lumiq NLP Platform',
  'Ulavan Connect',
  'AI Resume Analyzer Pro',
  'Horizon TechX',
  'InAmigos Foundation',
  'GeeksforGeeks Campus Mantri',
  'Google Gemini Ambassador',
  'Tech for Good 2026 Winner',
  'Career Readiness Rank #57',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'horizon-techx',
    role: 'AI & Data Science Intern',
    organization: 'Horizon TechX',
    period: 'May 27 – Jun 28, 2026',
    mode: 'Remote · Virtual Internship',
    summary:
      'Built Lumiq, a full-stack Flask and Scikit-learn platform automating exploratory data analysis, sentiment classification, and PDF/Excel report generation for uploaded CSV datasets.',
    highlights: [
      'Benchmarked four TF-IDF classifiers (Complement Naive Bayes, Logistic Regression, SGD, Linear SVM) under stratified 3-fold cross-validation; best model reached 94.2% weighted F1 and 0.964 ROC-AUC on an 80/20 stratified split, served via /predict.',
      'Engineered an asynchronous Celery + Redis job pipeline on PostgreSQL 16 with Alembic migrations, replacing in-process threads and streaming live progress via Flask-SocketIO WebSockets.',
      'Hardened deployment with CSRF protection, per-endpoint rate limiting, multi-stage Docker packaging on Render, and UptimeRobot health monitoring.',
    ],
    stack: 'Flask · Scikit-learn · Celery · Redis · PostgreSQL 16 · Docker · Render',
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
        date: 'Jun 2026',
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
      'Designed, built, and deployed AI Interview Coach — a Gemini-powered mock interview platform on Google Cloud Run supporting real-time scored feedback across 11 company question banks.',
    highlights: [
      'Shipped a React 19 / TypeScript frontend paired with an Express backend inside a two-week sprint on Google Cloud Run.',
      'Implemented a 5-model Gemini fallback chain with API-key rotation on HTTP 429 responses so interview sessions finish reliably without quota failures.',
    ],
    stack: 'React 19 · TypeScript · Express · Gemini API · Google Cloud Run',
    proofs: [
      {
        label: 'Completion Certificate',
        title: 'InAmigos Foundation Web Development Internship',
        issuer: 'InAmigos Foundation',
        date: 'Jun 21, 2026',
        type: 'image',
        src: '/assets/aistudio/image_1784734858200_1d1fbb5a.png',
      },
      {
        label: 'Certificate of Appreciation',
        title: 'InAmigos Foundation Certificate of Appreciation',
        issuer: 'InAmigos Foundation',
        date: 'Jun 2026',
        type: 'image',
        src: '/assets/aistudio/image__1__1784734858198_e95c3693.png',
      },
    ],
  },
  {
    id: 'gfg-campus-mantri',
    role: 'Campus Mantri (Official Representative)',
    organization: 'GeeksforGeeks',
    period: 'Jun 25, 2026 · 6-Month Tenure',
    mode: 'JCT College of Engineering & Technology',
    summary:
      'Appointed official campus representative linking GeeksforGeeks with students at JCT College to organize technical events, coding initiatives, and peer learning.',
    highlights: [
      'Serve as the primary point of contact between GeeksforGeeks and the JCT student developer community.',
      'Coordinate campus-level workshops, coding challenges, and learning platform adoption.',
    ],
    stack: 'Community Leadership · Events · Developer Advocacy',
    proofs: [
      {
        label: 'Appointment Letter',
        title: 'GeeksforGeeks Campus Mantri Offer Letter',
        issuer: 'GeeksforGeeks',
        date: 'Jun 25, 2026',
        type: 'image',
        src: '/assets/aistudio/gfg_offer_letter_1784734858191_e80a702e.png',
      },
    ],
  },
  {
    id: 'gemini-ambassador',
    role: 'Google Gemini Student Ambassador',
    organization: 'Communique × Google',
    period: 'May 2026 – Present',
    mode: 'Hybrid · JCT College',
    summary:
      'Selected through an invite-only national program to represent Google Gemini tools on campus, lead practical AI workshops, and connect students with Google’s developer ecosystem.',
    highlights: [
      'Promote responsible generative AI literacy and hands-on Gemini prototyping among engineering peers.',
      'Act as liaison between the Communique/Google program and campus technical clubs.',
    ],
    stack: 'Google Gemini · AI Workshops · Developer Community',
    proofs: [],
  },
  {
    id: 'additional-roles',
    role: 'Student Partner & Ambassador Appointments',
    organization: 'Internshala · NayePankh Foundation · InAmigos Foundation',
    period: 'Jun – Jul 2026',
    mode: 'Remote & Campus',
    summary:
      'Selected across competitive student leadership and technical communication tracks including Internshala Student Partner (ISP 58), NayePankh Campus Ambassador, and InAmigos Content Writer.',
    highlights: [
      'Internshala Student Partner (ISP 58): Campus outreach and career-readiness program representation (Jun 23 – Jul 3, 2026).',
      'NayePankh Foundation: Appointed Campus Ambassador Intern (Offer dated Jun 23, 2026).',
      'InAmigos Foundation: Selected via Internshala for Content Writer Internship (Jun 24, 2026; signed offer Jun 30, 2026).',
    ],
    stack: 'Campus Leadership · Technical Writing · Outreach',
    proofs: [
      {
        label: 'ISP 58 Joining Letter',
        title: 'Internshala Student Partner (ISP 58) Joining Letter',
        issuer: 'Internshala',
        date: 'Jun 23, 2026',
        type: 'pdf',
        src: '/assets/aistudio/ISP_58_-_joining_letter_1784734858202_85dc3bc2.pdf',
      },
      {
        label: 'NayePankh Offer',
        title: 'NayePankh Foundation Campus Ambassador Offer Letter',
        issuer: 'NayePankh Foundation',
        date: 'Jun 23, 2026',
        type: 'pdf',
        src: '/assets/aistudio/Campus_Ambassador_Offer_Letter_-_ARJUN_PV_1784734858196_5fd07ccf.pdf',
      },
      {
        label: 'InAmigos Selection',
        title: 'InAmigos Content Writer Hired Certificate',
        issuer: 'Internshala / InAmigos',
        date: 'Jun 24, 2026',
        type: 'pdf',
        src: '/assets/aistudio/ARJUN_PV_Hired_Certificate__1__1784734858193_05fd26d8.pdf',
      },
      {
        label: 'Signed Offer',
        title: 'InAmigos Content Writer Signed Offer Letter',
        issuer: 'InAmigos Foundation',
        date: 'Jun 30, 2026',
        type: 'pdf',
        src: '/assets/aistudio/ARJUN_PV__1__signed_1784734858185_1e76132b.pdf',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'lumiq',
    title: 'Lumiq',
    subtitle: 'AI Data Analysis & Sentiment Platform',
    year: '2026',
    featured: true,
    stack: 'Flask · Scikit-learn · Celery · Redis · PostgreSQL 16 · Docker · Render',
    problem:
      'Small teams uploading raw CSV feedback datasets lack automated workflows for exploratory analysis, reliable sentiment scoring, and export-ready reporting without blocking web requests.',
    solution:
      'Built an async Flask platform with Celery/Redis background workers on PostgreSQL 16, Alembic migrations, Flask-SocketIO live progress updates, and a benchmarked TF-IDF classifier pipeline served at /predict.',
    impact:
      'Best classifier reached 94.2% weighted F1 and 0.964 ROC-AUC on an 80/20 stratified holdout under 3-fold CV, with auto-generated PDF/Excel reports and containerized uptime monitoring.',
    repoUrl: 'https://github.com/arjunpv1312',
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
    featured: true,
    stack: 'Gemini API · FastAPI · WhatsApp Webhook · AGMARKNET · Google Cloud Run',
    problem:
      'Turmeric farmers receiving verbal or text trader offers in Tamil struggle to quickly benchmark whether quoted prices are fair against fluctuating official mandi rates.',
    solution:
      'As part of a team of 3, built the Gemini prompt-chaining pipeline extracting turmeric variety and trader price from Tamil voice/text messages, classifying offers against AGMARKNET / data.gov.in rates with a 30-day backup cache, wired to a FastAPI /verify-price webhook.',
    impact:
      'Won Most Deployable Project at Tech for Good 2026 over 23 competing teams with validated, rate-limited message queuing deployed cleanly on Google Cloud Run.',
    metrics: [
      { label: 'Award Rank', value: '1st / 23' },
      { label: 'Offline Backup', value: '30-Day' },
    ],
  },
  {
    id: 'ai-resume-pro',
    title: 'AI Resume Analyzer Pro',
    subtitle: 'Neural Resume Intelligence & ATS Platform',
    year: '2026',
    featured: true,
    stack: 'React 19 · TypeScript · Tailwind CSS · Express · Node.js · Gemini API · Tesseract OCR',
    problem:
      'Job seekers lose interviews to opaque ATS filters, broken formatting, and unquantified bullets — while many analyzers fail silently on scanned PDFs or retain personal resumes server-side.',
    solution:
      'Engineered a privacy-first full-stack platform with 14 REST endpoints parsing PDF, DOCX, TXT, and XLSX uploads (with Tesseract OCR fallback), a deterministic ATS scoring engine penalizing scanned PDFs/generic filenames, skill-vector gap analysis, and side-by-side version comparisons.',
    impact:
      'Zero server-side data retention after session completion, delivering transparent rule compliance, keyword coverage, formatting audits, and career trajectory insights in real time.',
    repoUrl: 'https://github.com/arjunpv1312/AI-Resume-Analyzer',
    liveUrl: 'https://ais-pre-dy4l4r6gvgehsxaprdkgra-893539578143.asia-southeast1.run.app',
    metrics: [
      { label: 'REST Endpoints', value: '14' },
      { label: 'Retention', value: 'Zero' },
    ],
  },
  {
    id: 'ai-interview-coach',
    title: 'AI Interview Coach',
    subtitle: 'Gemini Mock Interview Platform',
    year: '2026',
    stack: 'React 19 · TypeScript · Express · Gemini API · Google Cloud Run',
    problem:
      'Students preparing for technical interviews lack structured role-specific feedback and frequently encounter quota failures during live LLM mock sessions.',
    solution:
      'Shipped a Google Cloud Run web app in a two-week sprint during the InAmigos Foundation internship featuring scored evaluations across 11 company question banks and a 5-model Gemini fallback chain with HTTP 429 API-key rotation.',
    impact:
      'Completed end-to-end mock interviews reliably without quota interruption while delivering actionable per-answer coaching feedback.',
    metrics: [
      { label: 'Question Banks', value: '11' },
      { label: 'Fallback Chain', value: '5 Models' },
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
      'Built a relational SQLite-backed Flask CRUD application supporting structured add, edit, delete, and search operations through a clean responsive admin interface.',
    impact:
      'Centralized record storage with instant query filtering and reliable persistent database state.',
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
      'Heavy frontend bundles slow down simple product catalogs and hurt usability on low-bandwidth mobile devices.',
    solution:
      'Hand-coded a responsive e-commerce storefront with an auto-sliding banner, category product grid, interactive cart state, and mobile navigation using pure HTML, CSS, and JavaScript.',
    impact:
      'Continuously deployed on GitHub Pages with zero external runtime framework dependencies.',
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
    rank: '1st / 23',
    title: 'Most Deployable Project — Tech for Good 2026',
    detail: 'Awarded for Ulavan Connect, a WhatsApp Tamil AI price verification tool for turmeric farmers powered by Gemini and FastAPI.',
  },
  {
    rank: '#57',
    title: 'Career Readiness Challenge 2026 — National Rank',
    detail: 'Placed top 1% among 5,000+ participants nationwide across all aptitude and readiness assessment rounds conducted by upDt Education Technology.',
  },
  {
    rank: '40,000+',
    title: 'India AI Impact Buildathon 2026',
    detail: 'Competed alongside 40,000+ builders across India in HCL GUVI’s nationwide innovation challenge at the India AI Impact Summit.',
  },
  {
    rank: 'Invite-Only',
    title: 'Google Gemini Student Ambassador & GfG Campus Mantri',
    detail: 'Dual campus leadership appointments connecting JCT College developers with Google Gemini and GeeksforGeeks technical programs.',
  },
];

export const CREDENTIALS: ProofDocument[] = [
  // Featured & Competitions
  {
    id: 'crc-2026',
    title: 'Career Readiness Challenge 2026 — Rank 57',
    issuer: 'upDt Education Technology',
    date: 'Feb 28, 2026',
    category: 'competitions',
    type: 'image',
    src: '/assets/aistudio/update_quiz_certificate_1777796791712_dab1d433.png',
    summary: 'Achieved National Rank #57 (top 1% of 5,000+ participants) across all challenge phases.',
    featured: true,
  },
  {
    id: 'india-ai-buildathon',
    title: 'India AI Impact Buildathon (40,000+ Participants)',
    issuer: 'HCL GUVI · India AI Impact Summit 2026',
    date: 'Feb 16, 2026',
    category: 'competitions',
    type: 'image',
    src: '/assets/aistudio/HCL_GUVI_Certification_-_1R27h7F89d7b2BS26I_1777796791709_cac8e65c.png',
    summary: 'Nationwide AI problem-solving and innovation buildathon alongside 40,000+ peers across India.',
    featured: true,
  },
  {
    id: 'hcl-guvi-blogathon',
    title: 'HCL GUVI AI Blogathon — Chennai 2026',
    issuer: 'HCL GUVI',
    date: '2026',
    category: 'competitions',
    type: 'image',
    src: '/assets/aistudio/cert_hcl_guvi_blogathon_e09650d3.png',
    credentialId: 'T5KkVw7791A45074Hc',
    summary: 'Active participation in technical AI-focused content creation and community knowledge sharing.',
    featured: true,
  },
  // Internships & Leadership
  {
    id: 'horizon-techx-cert',
    title: 'AI & Data Science Virtual Internship Completion',
    issuer: 'Horizon TechX',
    date: 'May 27 – Jun 28, 2026',
    category: 'internships',
    type: 'pdf',
    src: '/assets/aistudio/CERTIFICATE_1784734858212_12567511.pdf',
    credentialId: 'HTX-2025/251',
    summary: 'MSME-registered internship covering EDA, NLP sentiment classification, and containerized deployment.',
  },
  {
    id: 'horizon-techx-lor',
    title: 'Letter of Recommendation — AI & Data Science',
    issuer: 'Horizon TechX',
    date: 'Jun 2026',
    category: 'internships',
    type: 'pdf',
    src: '/assets/aistudio/LOR_1782367625288_2b7e2573.pdf',
    summary: 'Formal recommendation recognizing engineering execution and technical ownership during internship.',
  },
  {
    id: 'inamigos-web-cert',
    title: 'Web Development Internship Certificate',
    issuer: 'InAmigos Foundation',
    date: 'May 20 – Jun 3, 2026',
    category: 'internships',
    type: 'image',
    src: '/assets/aistudio/image_1784734858200_1d1fbb5a.png',
    summary: 'Shipped AI Interview Coach on Google Cloud Run with React 19, Express, and Gemini API.',
  },
  {
    id: 'inamigos-appreciation',
    title: 'Certificate of Appreciation — Web Development',
    issuer: 'InAmigos Foundation',
    date: 'Jun 2026',
    category: 'internships',
    type: 'image',
    src: '/assets/aistudio/image__1__1784734858198_e95c3693.png',
    summary: 'Recognition for timely delivery and strong engineering contribution.',
  },
  {
    id: 'gfg-offer',
    title: 'Campus Mantri Appointment Letter',
    issuer: 'GeeksforGeeks',
    date: 'Jun 25, 2026',
    category: 'internships',
    type: 'image',
    src: '/assets/aistudio/gfg_offer_letter_1784734858191_e80a702e.png',
    summary: 'Six-month appointment as official GeeksforGeeks representative at JCT College, Coimbatore.',
  },
  {
    id: 'isp-58',
    title: 'Internshala Student Partner (ISP 58) Joining Letter',
    issuer: 'Internshala',
    date: 'Jun 23, 2026',
    category: 'internships',
    type: 'pdf',
    src: '/assets/aistudio/ISP_58_-_joining_letter_1784734858202_85dc3bc2.pdf',
    summary: 'Official campus ambassador joining letter for ISP 58 cohort.',
  },
  {
    id: 'nayepankh-offer',
    title: 'Campus Ambassador Intern Offer Letter',
    issuer: 'NayePankh Foundation',
    date: 'Jun 23, 2026',
    category: 'internships',
    type: 'pdf',
    src: '/assets/aistudio/Campus_Ambassador_Offer_Letter_-_ARJUN_PV_1784734858196_5fd07ccf.pdf',
    summary: 'Offer letter for student outreach and social impact ambassador role.',
  },
  {
    id: 'inamigos-cw-hired',
    title: 'Content Writer Internship Selection Certificate',
    issuer: 'Internshala / InAmigos Foundation',
    date: 'Jun 24, 2026',
    category: 'internships',
    type: 'pdf',
    src: '/assets/aistudio/ARJUN_PV_Hired_Certificate__1__1784734858193_05fd26d8.pdf',
    summary: 'Verified selection certificate issued via Internshala.',
  },
  {
    id: 'inamigos-cw-signed',
    title: 'Content Writer Signed Offer Letter',
    issuer: 'InAmigos Foundation',
    date: 'Jun 30, 2026',
    category: 'internships',
    type: 'pdf',
    src: '/assets/aistudio/ARJUN_PV__1__signed_1784734858185_1e76132b.pdf',
    summary: 'Countersigned offer letter for two-week Content Writer internship.',
  },
  // AI & ML
  {
    id: 'google-ai-studio',
    title: 'Build & Deploy Apps with Google AI Studio & Multilingual AI Speech App with Vibe Coding',
    issuer: 'HCL GUVI · Google for Education Partner',
    date: 'Jan 25, 2026',
    category: 'ai',
    type: 'image',
    src: '/assets/aistudio/hcl_guvi_google_ai_studio_vibe_coding.png',
    credentialId: '789M6Cv7110eml369B',
    summary: 'Hands-on certificate covering prompt design, prototyping, and multilingual AI speech app deployment with Google AI Studio.',
  },
  {
    id: 'anthropic-claude-code-101',
    title: 'Claude Code 101',
    issuer: 'Anthropic',
    date: 'May 3, 2026',
    category: 'ai',
    type: 'pdf',
    src: '/assets/aistudio/anthropic_claude_code_101.pdf',
    summary: 'Official Anthropic completion certificate covering agentic coding workflows with Claude Code.',
  },
  {
    id: 'anthropic-intro-agent-skills',
    title: 'Introduction to Agent Skills',
    issuer: 'Anthropic',
    date: 'May 3, 2026',
    category: 'ai',
    type: 'pdf',
    src: '/assets/aistudio/anthropic_intro_agent_skills.pdf',
    summary: 'Official Anthropic completion certificate on designing and applying reusable AI agent skills.',
  },
  {
    id: 'aws-genai-diffusion',
    title: 'Generative AI with Diffusion Models',
    issuer: 'AWS Training & Certification',
    date: 'Feb 3, 2026',
    category: 'ai',
    type: 'pdf',
    src: '/assets/aistudio/gen_ai_certificate_1777796791716_8c191f4b.pdf',
    summary: 'Completion certificate on diffusion architectures and generative AI modeling workflows.',
  },
  {
    id: 'msft-genai-agents',
    title: 'Introduction to Generative AI and Agents',
    issuer: 'Microsoft',
    date: 'Feb 11, 2026',
    category: 'ai',
    type: 'pdf',
    src: '/assets/aistudio/Introduction_to_generative_AI_and_agents_1777796791714_87d13204.pdf',
    summary: 'Foundations of generative models, reasoning loops, and agentic application patterns.',
  },
  {
    id: 'infosys-ml-python',
    title: 'Explore Machine Learning using Python',
    issuer: 'Infosys Springboard',
    date: 'Mar 29, 2026',
    category: 'ai',
    type: 'pdf',
    src: '/assets/aistudio/machine_learing_infosys_1777796791704_431fe19d.pdf',
    summary: 'Core supervised/unsupervised ML workflows implemented in Python.',
  },
  {
    id: 'av-claude-code',
    title: 'Claude Code: The Coding Assistant',
    issuer: 'Analytics Vidhya',
    date: 'Mar 15, 2026',
    category: 'ai',
    type: 'pdf',
    src: '/assets/aistudio/ARJUN_PV_-_2026-03-15_1777796791708_e615203c.pdf',
    credentialId: 'hrksbnqqk0',
    summary: 'AI-assisted engineering workflows, code review, and repository automation.',
  },
  {
    id: 'av-replit',
    title: 'Vibe Coding with Replit',
    issuer: 'Analytics Vidhya',
    date: 'Mar 26, 2026',
    category: 'ai',
    type: 'pdf',
    src: '/assets/aistudio/ARJUN_PV_-_2026-03-26_1777796791706_e7593d13.pdf',
    credentialId: 'b9mlafmd4l',
    summary: 'Rapid full-stack application prototyping and deployment with AI agents.',
  },
  {
    id: 'av-windsurf',
    title: 'Guide to Vibe Coding in Windsurf',
    issuer: 'Analytics Vidhya',
    date: 'Mar 30, 2026',
    category: 'ai',
    type: 'pdf',
    src: '/assets/aistudio/ARJUN_PV_-_2026-03-30_1777796791703_7d44a2cd.pdf',
    credentialId: '19blexnhcy',
    summary: 'Structured iterative development inside agentic IDEs.',
  },
  {
    id: 'yuva-ai',
    title: 'Yuva AI for All',
    issuer: 'NASSCOM FutureSkills Prime · IndiaAI',
    date: 'Apr 26, 2026',
    category: 'ai',
    type: 'pdf',
    src: '/assets/aistudio/ARJUN_PV_385270_1777796791700_34f090bb.pdf',
    summary: 'National AI literacy and foundational skills credential under IndiaAI.',
  },
  {
    id: 'skillected-ai-tools',
    title: 'Create Your Own AI Tools Using AI Live Python Project Bootcamp',
    issuer: 'SkillEcted',
    date: 'Dec 30, 2025',
    category: 'ai',
    type: 'image',
    src: '/assets/aistudio/1767102057097-certificate_1777796791696_b30826b8.png',
    credentialId: '9XOEUDUA',
    summary: 'Live Python bootcamp building practical AI-assisted utilities.',
  },
  {
    id: 'guvi-master-genai',
    title: 'Master the Power of Generative AI (Webinar)',
    issuer: 'HCL GUVI',
    date: 'Jul 16, 2026',
    category: 'ai',
    type: 'image',
    src: '/assets/aistudio/HCL_GUVI_Certification_-_IWS8501y24s64l771M_1784734858184_b99ef91e.png',
    credentialId: 'IWS8501y24s64l771M',
    summary: 'Technical session on applied Generative AI systems and emerging tooling.',
  },
  {
    id: 'skill-intern-ai',
    title: 'Artificial Intelligence Training Completion',
    issuer: 'Skill Intern',
    date: 'Mar 16, 2025',
    category: 'ai',
    type: 'pdf',
    src: '/assets/aistudio/ARJUN_PV_workshop_Completion_certificate_1776908552941_c7d494f6.pdf',
    credentialId: 'SI/WCC12036',
    summary: 'Foundational AI workshop and hands-on training completion.',
  },
  // Cloud & Data
  {
    id: 'aws-clf-c02',
    title: 'Official Practice Question Set: AWS Certified Cloud Practitioner (CLF-C02)',
    issuer: 'AWS Training & Certification',
    date: 'Feb 2, 2026',
    category: 'data',
    type: 'pdf',
    src: '/assets/aistudio/cloud_aws_certificate_1777796791718_934eca03.pdf',
    summary: 'Completed official AWS CLF-C02 cloud concepts, security, pricing, and architecture practice set.',
  },
  {
    id: 'msft-data-analytics',
    title: 'Get Started with Microsoft Data Analytics',
    issuer: 'Microsoft',
    date: 'Feb 7, 2026',
    category: 'data',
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
    type: 'pdf',
    src: '/assets/aistudio/power_bi_certificate_1777796791721_eba20b2c.pdf',
    summary: 'Interactive dashboards, data shaping, and visual reporting in Power BI.',
  },
  {
    id: 'kaggle-python-course',
    title: 'Python Course Completion',
    issuer: 'Kaggle',
    date: 'May 7, 2026',
    category: 'data',
    type: 'image',
    src: '/assets/aistudio/Arjun_pv_-_Python_1782367625292_3d992337.png',
    summary: 'Verified Python programming completion certificate from Kaggle Learn.',
  },
  {
    id: 'kaggle-python-badge',
    title: 'Python Coder Badge',
    issuer: 'Kaggle',
    date: 'Nov 10, 2025',
    category: 'data',
    type: 'image',
    src: '/assets/aistudio/Python_Coder_certificate_1777796791697_d6d51abf.png',
    summary: 'Earned Kaggle Python Coder achievement badge.',
  },
  {
    id: 'mindluster-gtm',
    title: 'Google Tag Manager',
    issuer: 'Mindluster',
    date: 'Sep 30, 2023',
    category: 'data',
    type: 'pdf',
    src: '/assets/aistudio/Mindluster_Certificate_1777796791711_f21ec9d7.pdf',
    credentialId: '11159516797',
    summary: 'Event tagging and web analytics instrumentation basics.',
  },
  // Competitions, Hackathons & Quizzes
  {
    id: 'hack-the-dsa',
    title: 'HackTheDSA 2026 Certificate',
    issuer: 'HackerRank Campus Crews',
    date: '2026',
    category: 'competitions',
    type: 'pdf',
    src: '/assets/aistudio/hackTheDSA_1784734858189_df3b55fd.pdf',
    summary: 'Competitive data structures and algorithms event participation.',
  },
  {
    id: 'hack-the-dsa-part',
    title: 'HackTheDSA 2026 Participation Proof',
    issuer: 'HackerRank Campus Crews',
    date: '2026',
    category: 'competitions',
    type: 'pdf',
    src: '/assets/aistudio/certificate_for_participation_in_hack_the_dsa_1784734858211_d7b3adf6.pdf',
    summary: 'Official participation certificate for HackTheDSA.',
  },
  {
    id: 'nexa-code-cup',
    title: 'Nexa Code Cup',
    issuer: 'GL Bajaj Group of Institutions · NexaSphere',
    date: 'May 29–30, 2026',
    category: 'competitions',
    type: 'pdf',
    src: '/assets/aistudio/next_code_certificate_1782367625290_99271f36.pdf',
    summary: 'Competitive coding participation organized by GL Bajaj Group of Institutions.',
  },
  {
    id: 'nexa-code-cup-unstop',
    title: 'Nexa Code Cup — Unstop Verified',
    issuer: 'Unstop · GL Bajaj',
    date: 'May 2026',
    category: 'competitions',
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
    type: 'image',
    src: '/assets/aistudio/HCL_GUVI_Certification_-_F6OTuMyz9173241811_1784734858181_1bd05a06.png',
    credentialId: 'F6OTuMyz9173241811',
    summary: 'Career preparation blueprint session hosted by HCL GUVI.',
  },
  {
    id: 'skillfied-mentor',
    title: 'Professional Career Development & Industry Orientation',
    issuer: 'Skillfied Mentor',
    date: 'Apr 4, 2026',
    category: 'competitions',
    type: 'pdf',
    src: '/assets/aistudio/participantCertificate_1777796791701_76393927.pdf',
    summary: 'Industry orientation and engineering readiness program.',
  },
  {
    id: 'igen-greenday',
    title: 'IGEN GREENDAY 2024 — Green Pledge Badge',
    issuer: 'Institution of Green Engineers (SDG 17)',
    date: '2024',
    category: 'competitions',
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
    type: 'image',
    src: '/assets/aistudio/Certificate__1__1784734858205_ddfff341.png',
    summary: 'National civic knowledge quiz completion on the Constitution of India.',
  },
  {
    id: 'mybharat-modern-india',
    title: 'MyBharat Quiz — Major Milestones of Modern India',
    issuer: 'Ministry of Youth Affairs & Sports',
    date: 'Jun 15, 2026',
    category: 'competitions',
    type: 'image',
    src: '/assets/aistudio/Certificate_1784734858207_a94efd0c.png',
    summary: 'National quiz certificate recognizing milestones of modern India.',
  },
  {
    id: 'mybharat-nuclear',
    title: 'MyBharat Quiz — India’s Success on Nuclear Technology',
    issuer: 'Ministry of Youth Affairs & Sports',
    date: 'Jun 15, 2026',
    category: 'competitions',
    type: 'image',
    src: '/assets/aistudio/MyBharat_Quiz_Certificate_1784734858209_297b5c7b.png',
    summary: 'National science and technology quiz certificate.',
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
  'india-ai-buildathon',
  'hcl-guvi-blogathon',
  'horizon-techx-cert',
  'inamigos-web-cert',
  'gfg-offer',
  'google-ai-studio',
  'anthropic-claude-code-101',
  'anthropic-intro-agent-skills',
];

export interface ProjectCaseDetail {
  role: string;
  architecture: string;
  highlights: string[];
}

export const PROJECT_CASE_DETAILS: Record<string, ProjectCaseDetail> = {
  lumiq: {
    role: 'Solo ML & Full-Stack Intern · Horizon TechX',
    architecture: 'CSV Upload → Flask REST API → Celery + Redis Worker → PostgreSQL 16 (Alembic) → Flask-SocketIO Live Progress → /predict & PDF/Excel Export',
    highlights: [
      'Benchmarked Complement Naive Bayes, Logistic Regression, SGD, and Linear SVM under stratified 3-fold cross-validation.',
      'Best model achieved 94.2% weighted F1 and 0.964 ROC-AUC on an 80/20 stratified holdout split.',
      'Added CSRF protection, per-endpoint rate limiting, multi-stage Docker build on Render, and UptimeRobot monitoring.',
    ],
  },
  'ulavan-connect': {
    role: 'Team of 3 · Gemini Pipeline, FastAPI & WhatsApp Integration',
    architecture: 'Tamil Voice / Text on WhatsApp → FastAPI /verify-price Webhook → Gemini Prompt Chain → AGMARKNET / data.gov.in (+ 30-Day Cache) → Verdict Reply',
    highlights: [
      'Extracts turmeric variety and trader-quoted price directly from Tamil voice or text inputs.',
      'Classifies each offer as Fair Price, Negotiate, or Too Low against live mandi rates with a resilient 30-day backup price file.',
      'Won Most Deployable Project at Tech for Good 2026 competing against 23 teams; deployed on Google Cloud Run.',
    ],
  },
  'ai-resume-pro': {
    role: 'Full-Stack Developer & Designer',
    architecture: 'React 19 + TypeScript Frontend → 14 Express REST Endpoints → PDF / DOCX / XLSX Parser (+ Tesseract OCR Fallback) → Deterministic ATS Rules & Gemini Analysis',
    highlights: [
      'Handles scanned PDFs gracefully via Tesseract OCR fallback rather than silently dropping text.',
      'Deterministic scoring engine flags formatting issues, keyword gaps vs. job descriptions, generic filenames, and bullet quality.',
      'Privacy-first design: zero server-side document retention after session completion, plus side-by-side version comparison.',
    ],
  },
  'ai-interview-coach': {
    role: 'Web Development Intern · InAmigos Foundation',
    architecture: 'React 19 / TypeScript UI → Express API → 5-Model Gemini Fallback Chain (429 API-Key Rotation) → Scored Feedback',
    highlights: [
      'Shipped inside a two-week sprint and deployed live on Google Cloud Run.',
      'Covers 11 company question banks with role-specific prompts and structured per-answer scoring.',
      '5-model fallback chain rotates keys automatically on HTTP 429 quota limits so sessions complete reliably.',
    ],
  },
  'student-management': {
    role: 'Full-Stack Student Project',
    architecture: 'Bootstrap Responsive Admin UI → Python Flask Routes → SQLite Relational Storage (CRUD + Search)',
    highlights: [
      'Implements full create, read, update, delete, and search workflows for student records.',
      'Replaces error-prone spreadsheet administration with structured database constraints.',
      'Clean mobile-ready layout for quick record lookup and editing.',
    ],
  },
  shopperz: {
    role: 'Frontend Developer',
    architecture: 'Pure HTML5 + CSS3 + Vanilla JS → Auto-Sliding Hero, Product Grid & Cart State → GitHub Pages',
    highlights: [
      'Built from scratch with zero external JavaScript frameworks for fast load performance.',
      'Includes animated auto-sliding hero banner, category product grid, shopping cart flow, and responsive mobile drawer.',
      'Continuously hosted on GitHub Pages with clean static asset delivery.',
    ],
  },
};

export type SkillLevel = 'Advanced' | 'Intermediate' | 'Hands-On';

export interface ProficiencySkill {
  name: string;
  category: 'Languages' | 'AI & ML' | 'Generative AI' | 'Engineering & Cloud';
  level: SkillLevel;
  percent: number;
  note: string;
}

export const PROFICIENCY_SKILLS: ProficiencySkill[] = [
  { name: 'Python', category: 'Languages', level: 'Advanced', percent: 92, note: 'ML pipelines, Flask, FastAPI, Celery & data tooling' },
  { name: 'HTML5 / CSS3', category: 'Languages', level: 'Advanced', percent: 90, note: 'Responsive layouts, Tailwind CSS & accessibility' },
  { name: 'TypeScript / JavaScript', category: 'Languages', level: 'Intermediate', percent: 78, note: 'React 19 frontends & Express REST backends' },
  { name: 'SQL', category: 'Languages', level: 'Intermediate', percent: 74, note: 'PostgreSQL 16 schema design, SQLite & Alembic migrations' },
  { name: 'Scikit-learn & TF-IDF', category: 'AI & ML', level: 'Advanced', percent: 84, note: 'Benchmarked classifiers, 3-fold CV & ROC-AUC (94.2% F1)' },
  { name: 'NLTK / VADER / TextBlob', category: 'AI & ML', level: 'Intermediate', percent: 76, note: 'NLP preprocessing, tokenization & sentiment pipelines' },
  { name: 'Model Evaluation & EDA', category: 'AI & ML', level: 'Advanced', percent: 82, note: 'Stratified holdouts, precision/recall/F1 & automated reporting' },
  { name: 'Gemini API & Prompting', category: 'Generative AI', level: 'Advanced', percent: 88, note: 'Few-shot prompt chains, structured output & Google AI Studio' },
  { name: 'LLM Fallback & Rate Limits', category: 'Generative AI', level: 'Intermediate', percent: 79, note: '5-model fallback routing & HTTP 429 key rotation' },
  { name: 'AI Agent Workflows', category: 'Generative AI', level: 'Hands-On', percent: 68, note: 'Anthropic Claude Code & reusable agent skill design' },
  { name: 'Flask & FastAPI', category: 'Engineering & Cloud', level: 'Advanced', percent: 86, note: 'REST APIs, /predict inference & WhatsApp webhook handlers' },
  { name: 'React 19 & Express', category: 'Engineering & Cloud', level: 'Intermediate', percent: 78, note: 'Full-stack AI web apps with 14+ REST endpoints' },
  { name: 'Celery, Redis & WebSockets', category: 'Engineering & Cloud', level: 'Intermediate', percent: 74, note: 'Async job queues & Flask-SocketIO live progress updates' },
  { name: 'Docker & Google Cloud Run', category: 'Engineering & Cloud', level: 'Intermediate', percent: 75, note: 'Multi-stage containers, Render & Cloud Run deployments' },
  { name: 'Git / GitHub & Tesseract OCR', category: 'Engineering & Cloud', level: 'Hands-On', percent: 72, note: 'Version control, CI workflows & scanned PDF OCR fallback' },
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
    detail: 'Currently maintaining 8.01 / 10 CGPA while shipping production ML and GenAI systems outside the curriculum.',
  },
  {
    id: 'tl-gfg',
    date: 'Jun 25, 2026',
    title: 'GeeksforGeeks Campus Mantri',
    subtitle: 'Official Representative · 6-Month Tenure',
    kind: 'experience',
    detail: 'Appointed campus lead coordinating coding events, workshops, and peer learning across JCT College.',
    proofId: 'gfg-offer',
  },
  {
    id: 'tl-horizon',
    date: 'May – Jun 2026',
    title: 'AI & Data Science Intern — Horizon TechX',
    subtitle: 'Remote · Built Lumiq NLP Platform',
    kind: 'experience',
    detail: 'Shipped containerized Flask + Scikit-learn + Celery/Redis platform achieving 94.2% F1 and 0.964 ROC-AUC.',
    proofId: 'horizon-techx-cert',
  },
  {
    id: 'tl-inamigos',
    date: 'May – Jun 2026',
    title: 'Web Development Intern — InAmigos Foundation',
    subtitle: 'Remote · Shipped AI Interview Coach',
    kind: 'experience',
    detail: 'Delivered a Gemini-powered mock interview platform on Google Cloud Run with a 5-model fallback chain.',
    proofId: 'inamigos-web-cert',
  },
  {
    id: 'tl-gemini',
    date: 'May 2026 – Present',
    title: 'Google Gemini Student Ambassador',
    subtitle: 'Communique × Google · Invite-Only',
    kind: 'experience',
    detail: 'Leading Gemini workshops and bridging Google’s AI developer ecosystem with students on campus.',
  },
  {
    id: 'tl-anthropic',
    date: 'May 3, 2026',
    title: 'Anthropic Dual Certification',
    subtitle: 'Claude Code 101 & Introduction to Agent Skills',
    kind: 'milestone',
    detail: 'Completed two official Anthropic certifications covering agentic coding and reusable AI agent workflows.',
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
    title: 'National Rank #57 — Career Readiness Challenge',
    subtitle: 'Top 1% of 5,000+ · upDt Education Technology',
    kind: 'milestone',
    detail: 'Cleared all national aptitude and technical readiness assessment phases inside the top 1%.',
    proofId: 'crc-2026',
  },
  {
    id: 'tl-buildathon',
    date: 'Feb 16, 2026',
    title: 'India AI Impact Buildathon',
    subtitle: 'HCL GUVI · 40,000+ Participants',
    kind: 'milestone',
    detail: 'Competed nationwide in AI problem-solving at the India AI Impact Summit 2026.',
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
