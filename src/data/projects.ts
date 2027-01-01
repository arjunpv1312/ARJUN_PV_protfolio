import type { ProjectCaseDetail, ProjectItem } from './types';

// Synced directly with live GitHub repositories (github.com/arjunpv1312) — AI/ML work leads first
export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-interview-coach',
    title: 'AI Interview Coach',
    subtitle: 'Adaptive Gemini Mock Interview Platform',
    year: '2026',
    category: 'ai',
    featured: true,
    stack: 'React 19 · TypeScript · Express · Tailwind v4 · D3 · Gemini API · AES-256-GCM',
    problem:
      'Students preparing for technical interviews lack structured role-specific feedback and frequently encounter quota failures or privacy risks during live LLM mock sessions.',
    solution:
      'Built an adaptive, resume-grounded interview platform spanning 10+ target engineering companies and 0–25+ year tiers, with a 5-model Gemini fallback chain and a client-side AES-256-GCM + PBKDF2-SHA-256 encrypted vault.',
    impact:
      'Delivered end-to-end mock interviews with structured per-answer coaching feedback, D3 visualization views, and client-side encrypted history.',
    repoUrl: 'https://github.com/arjunpv1312/AI-Interview-Coach-Mock-Interview-Platform',
    metrics: [
      { label: 'Target Companies', value: '10+' },
      { label: 'Client Vault', value: 'AES-256' },
    ],
  },
  {
    id: 'ai-resume-pro',
    title: 'AI Resume Analyzer Pro',
    subtitle: 'Zero-Storage ATS & Career Intelligence App',
    year: '2026',
    category: 'ai',
    featured: true,
    stack: 'React 19 · TypeScript · Express · Gemini API · Tesseract OCR · pdf-parse · mammoth',
    problem:
      'Job seekers lose interviews to opaque ATS filters, formatting defects, and missing keywords — while many analyzers fail silently on scanned PDFs or retain personal resumes server-side.',
    solution:
      'Built a zero-storage full-stack analyzer with 14 REST endpoints, magic-byte upload validation, bounded Tesseract OCR concurrency queues, deterministic ATS rule checks, BM25 keyword matching, and Gemini evaluation.',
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
    subtitle: 'Automated EDA, Sentiment AI & Reporting Dashboard',
    year: '2026',
    category: 'ai',
    featured: true,
    stack: 'Flask · Python · Pandas · Scikit-learn · NLTK/VADER · Plotly · WordCloud · FPDF2',
    problem:
      'Small teams uploading raw CSV feedback datasets lack automated workflows for exploratory analysis, sentiment scoring, and export-ready reports without blocking web requests.',
    solution:
      'Built an interactive Flask analytics platform with smart outlier EDA, 4-model sentiment AI with cross-validation, Plotly dashboards, WordCloud visuals, live text sentiment prediction, and FPDF2 PDF exports.',
    impact:
      'Best classifier reached 94.2% weighted F1 and 0.964 ROC-AUC on an 80/20 stratified split under 3-fold cross-validation.',
    repoUrl: 'https://github.com/arjunpv1312/Lumiq',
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
    category: 'impact',
    award: 'Most Deployable Project · Tech for Good 2026 (23 teams)',
    stack: 'Gemini API · FastAPI · WhatsApp Webhook · AGMARKNET · Google Cloud Run',
    problem:
      'Smallholder turmeric farmers negotiate prices without real-time market access, making it hard to verify whether trader offers in Tamil are fair against official mandi rates.',
    solution:
      'In a team of 3, built the Gemini prompt-chaining pipeline extracting turmeric variety and quoted price from Tamil voice/text messages and comparing offers against government AGMARKNET rates with a 30-day backup cache.',
    impact:
      'Won Most Deployable Project at Tech for Good 2026 (Zero Hunger & Economic Growth track) across 23 competing teams.',
    repoUrl: 'https://github.com/arjunpv1312/ulavan-connect-portfolio',
    metrics: [
      { label: 'Award Rank', value: '1st / 23' },
      { label: 'Offline Cache', value: '30-Day' },
    ],
  },
  {
    id: 'tallysync-portal',
    title: 'TallySync Portal',
    subtitle: 'Open-Source Multi-Tenant TallyPrime Reporting Dashboard',
    year: '2026',
    category: 'fullstack',
    stack: 'Next.js 16 · TypeScript · Supabase · PostgreSQL · Python 3.11+ · MIT',
    problem:
      'Businesses running desktop TallyPrime need controlled web access to Day Book summaries without exposing another tenant’s accounting rows.',
    solution:
      'Built an open-source (MIT) multi-tenant portal pairing a Python sync utility with Next.js 16 and Supabase/PostgreSQL row-level security for company-scoped financial analytics.',
    impact:
      'Deployed live on Vercel with strict company-scoped visibility over synced TallyPrime accounting data.',
    repoUrl: 'https://github.com/arjunpv1312/tally-client-portal',
    liveUrl: 'https://tally-client-portal.vercel.app',
    metrics: [
      { label: 'Framework', value: 'Next.js 16' },
      { label: 'License', value: 'MIT' },
    ],
  },
  {
    id: 'ecotrack',
    title: 'EcoTrack',
    subtitle: 'Carbon Footprint Awareness Platform · PromptWars #3',
    year: '2026',
    category: 'impact',
    award: 'PromptWars Virtual · Challenge 3 (Top 400 Leaderboard)',
    stack: 'JavaScript · Charts · Accessibility ARIA · AI Insights · Vercel',
    problem:
      'Most people want to lower their personal emissions but lack an accessible, privacy-first tool translating daily habits into concrete reduction priorities.',
    solution:
      'Built a 4-step calculator (Transport, Home Energy, Diet & Food, Shopping) returning an A+ to F Eco-Grade, donut and benchmark bar charts, 16 curated actions, and personalised AI reduction tips.',
    impact:
      'Live on Vercel with client-side privacy (calculations run in-browser), keyboard navigation, ARIA roles, and skip-link support.',
    repoUrl: 'https://github.com/arjunpv1312/ecotrack-carbon-platform',
    liveUrl: 'https://ecotrack-carbon-platform.vercel.app',
    metrics: [
      { label: 'Steps', value: '4' },
      { label: 'Actions', value: '16' },
    ],
  },
  {
    id: 'legalbridge',
    title: 'LegalBridge (न्याय सेतु)',
    subtitle: 'AI Legal Literacy Assistant · PromptWars #5',
    year: '2026',
    category: 'impact',
    stack: 'HTML5 · CSS3 · JavaScript · Indian Contract Law Context',
    problem:
      'Dense English legalese in rental agreements, PG terms, gig contracts, IT training bonds, and instant loan apps leaves everyday Indian citizens unable to spot unfair clauses.',
    solution:
      'Built a PromptWars Challenge 5 submission focused on breaking down predatory clauses (such as unilateral deposit forfeitures or non-competes void under Section 27 of the Indian Contract Act) into plain language.',
    impact:
      'Designed around closing India’s legal literacy gap with accessible explanations before users sign binding contracts.',
    repoUrl: 'https://github.com/arjunpv1312/legal-assistant-antigravity',
    metrics: [
      { label: 'Challenge', value: 'PW #5' },
      { label: 'Focus', value: 'Access' },
    ],
  },
  {
    id: 'webhook-mcp-server',
    title: 'Webhook Practice MCP Server',
    subtitle: 'TypeScript Model Context Protocol (MCP) Server',
    year: '2027',
    category: 'fullstack',
    stack: 'TypeScript · Node.js · MCP SDK · stdio · Integration Tests',
    problem:
      'Developers learning Model Context Protocol tooling need a safe sandbox to practice webhook-management tool schemas without contacting live external endpoints.',
    solution:
      'Built a local stdio MCP server implementing 8 webhook-management tools (`list_webhooks`, `create_webhook`, `update_webhook`, etc.) over fictional in-memory state with secret redaction and automated stdio integration tests.',
    impact:
      'Provides a self-contained, zero-network MCP reference project with clean secret omission in tool responses.',
    repoUrl: 'https://github.com/arjunpv1312/webhook-practice-mcp-server',
    metrics: [
      { label: 'MCP Tools', value: '8' },
      { label: 'Transport', value: 'stdio' },
    ],
  },
  {
    id: 'keerthi-assistant',
    title: 'Keerthi Assistant',
    subtitle: 'Local Offline Voice AI Chat with Ollama',
    year: '2026',
    category: 'ai',
    stack: 'Python · Flask · Ollama (llama3.2) · SQLite · Web Speech API',
    problem:
      'Cloud voice assistants require API keys and send every conversation to external servers, blocking offline privacy-first experimentation.',
    solution:
      'Built a local Flask chat app wired to Ollama (`llama3.2`) with SQLite persistence for chat history and timers, browser speech recognition/synthesis, and WSGI deployment support.',
    impact:
      'Runs 100% locally with zero external API keys required for voice input, LLM replies, and spoken playback.',
    repoUrl: 'https://github.com/arjunpv1312/keerthi-assistant',
    metrics: [
      { label: 'Runtime', value: 'Offline' },
      { label: 'API Key', value: 'None' },
    ],
  },
  {
    id: 'ai-camera-fruit-cut',
    title: 'AI Hands Fruit Destroyer V2',
    subtitle: '60 FPS Dual-Hand Computer Vision Game',
    year: '2026',
    category: 'vision',
    stack: 'React 19 · TypeScript · Vite 6 · Tailwind v4 · MediaPipe Hands AI',
    problem:
      'Browser-based games rarely showcase low-latency real-time hand tracking directly on webcam feeds without installing native binaries.',
    solution:
      'Built an interactive 60 FPS web game powered by MediaPipe dual-hand tracking (`maxNumHands: 2`) with 5 selectable weapon systems and mid-air gesture slicing.',
    impact:
      'Demonstrates real-time client-side computer vision running smoothly inside standard browsers.',
    repoUrl: 'https://github.com/arjunpv1312/ai-camera-fruit-cut',
    metrics: [
      { label: 'Frame Target', value: '60 FPS' },
      { label: 'Hands Tracked', value: '2' },
    ],
  },
  {
    id: 'ngo-awareness-webpage',
    title: 'NGO Awareness Webpage',
    subtitle: 'Community Website for InAmigos Foundation',
    year: '2026',
    category: 'impact',
    stack: 'HTML5 · CSS3 · JavaScript · Responsive Media',
    problem:
      'Grassroots NGOs need lightweight, responsive awareness pages that communicate programs clearly and encourage volunteering across mobile devices.',
    solution:
      'Built a responsive awareness website for InAmigos Foundation highlighting initiatives in education, empowerment, environment, and community support with embedded media and volunteer CTAs.',
    impact:
      'Directly supports digital awareness for a CSR-1 registered non-profit organization.',
    repoUrl: 'https://github.com/arjunpv1312/NGO-AWARENESS-WEBPAGE',
    metrics: [
      { label: 'Partner', value: 'InAmigos' },
      { label: 'Type', value: 'CSR-1 NGO' },
    ],
  },
  {
    id: 'student-management',
    title: 'Student Management System',
    subtitle: 'Full-Stack CRUD Administration Portal',
    year: '2025',
    category: 'fullstack',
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
    category: 'vision',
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

export const PROJECT_CASE_DETAILS: Record<string, ProjectCaseDetail> = {
  'ai-interview-coach': {
    role: 'Full-Stack & AI Developer',
    architecture: 'React 19 / TypeScript UI → AES-256-GCM Client Vault → Express API → 5-Model Gemini Fallback Chain → Scored Feedback',
    highlights: [
      'Scales across 10+ target engineering companies (Google, Amazon, Meta, OpenAI, Anthropic, Apple, Microsoft, Netflix, Stripe, Nvidia) and 0–25+ year tiers.',
      'Protects candidate profiles, resumes, and session history inside a client-side AES-256-GCM + PBKDF2-SHA-256 encrypted vault.',
      '5-model Gemini fallback chain rotates keys automatically on HTTP 429 quota limits.',
    ],
  },
  'ai-resume-pro': {
    role: 'Full-Stack Developer & Designer',
    architecture: 'React 19 + TypeScript Frontend → 14 Express REST Endpoints → Magic-Byte Validator & Tesseract OCR Queue → Deterministic ATS & Gemini Scoring',
    highlights: [
      'Parses PDF (`pdf-parse`), DOCX (`mammoth`), TXT/Markdown, and scanned images (`tesseract.js` OCR with bounded concurrency queues).',
      'Enforces magic-byte upload checks and deterministic ATS rule checks before LLM feedback.',
      'Privacy-first design with zero server-side document retention after session completion.',
    ],
  },
  lumiq: {
    role: 'AI & Data Science Intern · Horizon TechX',
    architecture: 'CSV Upload → Flask API → Smart EDA & Outlier Checks → 4-Model Cross-Validated Sentiment Pipeline → Plotly & FPDF2 Export',
    highlights: [
      'Benchmarked 4 sentiment classifiers under stratified 3-fold cross-validation.',
      'Best model achieved 94.2% weighted F1 and 0.964 ROC-AUC on an 80/20 stratified split.',
      'Generates interactive Plotly charts, WordClouds, live text sentiment predictions, and downloadable PDF/CSV reports.',
    ],
  },
  'ulavan-connect': {
    role: 'Team of 3 · Gemini Pipeline, FastAPI & WhatsApp Webhook',
    architecture: 'Tamil Voice / Text on WhatsApp → FastAPI /verify-price Webhook → Gemini Prompt Chain → AGMARKNET (+ 30-Day Cache) → Verdict Reply',
    highlights: [
      'Extracts turmeric variety and trader-quoted price from Tamil voice or text inputs.',
      'Classifies each offer against official mandi rates with a 30-day offline backup cache.',
      'Won Most Deployable Project at Tech for Good 2026 across 23 competing teams.',
    ],
  },
  'tallysync-portal': {
    role: 'Open-Source Author (MIT)',
    architecture: 'Desktop TallyPrime Day Book → Python 3.11+ Sync → Supabase / PostgreSQL (RLS) → Next.js 16 Multi-Tenant Dashboard',
    highlights: [
      'Published under MIT license with live deployment on Vercel.',
      'Enforces company-scoped PostgreSQL row-level security for multi-tenant financial visibility.',
    ],
  },
  ecotrack: {
    role: 'Solo Builder · PromptWars Virtual Challenge 3',
    architecture: '4-Step Client Calculator → CO₂e Engine → Donut / Benchmark Charts & A+–F Eco-Grade → AI Tips & 16-Action Plan',
    highlights: [
      'Calculations execute locally in the browser for privacy-first UX.',
      'Built with full ARIA roles, keyboard navigation, and skip-link accessibility.',
    ],
  },
  legalbridge: {
    role: 'Solo Builder · PromptWars Challenge 5',
    architecture: 'Contract Clause Input → Plain-Language Indian Law Explainer (e.g., Section 27) → Risk Breakdown & Citizen Guidance',
    highlights: [
      'Targets rental agreements, PG terms, gig contracts, IT training bonds, and instant app loans.',
      'Translates dense English legalese into actionable risk awareness.',
    ],
  },
  'webhook-mcp-server': {
    role: 'Solo Developer',
    architecture: 'MCP Client ↔ stdio Transport ↔ TypeScript Webhook Server (8 Tools, Redacted In-Memory State) ↔ Automated Integration Tests',
    highlights: [
      'Implements 8 webhook-management tools using fictional local in-memory state with zero external network calls.',
      'Omits mock secret values from list/create responses and includes automated stdio integration tests.',
    ],
  },
  'keerthi-assistant': {
    role: 'Solo Developer',
    architecture: 'Browser Speech Recognition/Synthesis ↔ Flask + WSGI ↔ Local Ollama (`llama3.2`) + SQLite History & Timers',
    highlights: [
      'Runs fully offline with zero paid API keys required.',
      'Persists chat history and timers locally inside SQLite.',
    ],
  },
  'ai-camera-fruit-cut': {
    role: 'Solo Developer',
    architecture: 'Webcam Stream → MediaPipe Dual-Hand Tracking (2 Hands) → React 19 Canvas Loop (60 FPS Target) → 5 Weapon Systems',
    highlights: [
      'Tracks both hands in real time directly in the browser via MediaPipe Hands AI.',
      'Built with React 19, TypeScript, Vite 6, and Tailwind CSS v4.',
    ],
  },
  'ngo-awareness-webpage': {
    role: 'Web Development Intern · InAmigos Foundation',
    architecture: 'Responsive HTML5 / CSS3 / JS Pages → Initiative Showcase, Embedded Media & Volunteer/Donation CTAs',
    highlights: [
      'Created for InAmigos Foundation covering education, empowerment, environment, and community support.',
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
