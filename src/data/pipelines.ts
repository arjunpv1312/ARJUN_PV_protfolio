export interface PipelineStage {
  id: string;
  step: string;
  label: string;
  title: string;
  tech: string;
  summary: string;
  decisions: string[];
}

export interface PipelineBlueprint {
  id: string;
  name: string;
  tagline: string;
  repoUrl: string;
  liveUrl?: string;
  stackSummary: string;
  stages: PipelineStage[];
}

export const AI_PIPELINES: PipelineBlueprint[] = [
  {
    id: 'interview-coach',
    name: 'AI Interview Coach',
    tagline: 'Resilient Gemini mock interview platform with 5-model fallback',
    repoUrl: 'https://github.com/arjunpv1312/AI-Interview-Coach-Mock-Interview-Platform',
    stackSummary: 'React 19 · TypeScript · Express · Gemini API · Cloud Run',
    stages: [
      {
        id: 'ic-input',
        step: '01',
        label: 'Role & Bank Input',
        title: 'Structured question selection across 11 company banks',
        tech: 'React 19 · TypeScript · AES-256-GCM',
        summary:
          'Users select a target role and company interview bank; sensitive session credentials remain encrypted client-side in an AES-256-GCM browser vault.',
        decisions: [
          'Zero server-side persistence of personal interview keys.',
          'Typed prompt inputs prevent malformed requests before API dispatch.',
        ],
      },
      {
        id: 'ic-llm',
        step: '02',
        label: 'Gemini Evaluation',
        title: 'Few-shot rubric scoring & actionable feedback',
        tech: 'Express · Gemini API',
        summary:
          'Answers flow through structured Express endpoints that enforce consistent scoring rubrics and follow-up coaching prompts.',
        decisions: [
          'Separates evaluation prompt logic on the backend from UI rendering.',
          'Returns structured feedback sections for crisp readability.',
        ],
      },
      {
        id: 'ic-fallback',
        step: '03',
        label: 'Fallback Chain',
        title: '5-model failover & HTTP 429 quota rotation',
        tech: 'Rate-Limit Guard · Model Router',
        summary:
          'When a primary Gemini model hits rate limits or transient errors, the backend transparently rotates keys and cascades across 5 fallback models.',
        decisions: [
          'Prevents dead-end mock sessions during free-tier quota spikes.',
          'Built cleanly inside the Express proxy layer with clear error feedback.',
        ],
      },
      {
        id: 'ic-delivery',
        step: '04',
        label: 'Cloud Delivery',
        title: 'Live session coaching deployed on Google Cloud Run',
        tech: 'Google Cloud Run · Express SPA',
        summary:
          'Built inside a two-week InAmigos sprint as a single deployable full-stack container serving both static UI and API routes.',
        decisions: [
          'Fast cold-start setup tuned for demo and recruiter traffic.',
          'Accessible keyboard-friendly interview walkthrough.',
        ],
      },
    ],
  },
  {
    id: 'resume-analyzer',
    name: 'AI Resume Analyzer Pro',
    tagline: 'Zero-storage ATS scoring engine with OCR fallback & BM25',
    repoUrl: 'https://github.com/arjunpv1312/AI-Resume-Analyzer',
    liveUrl: 'https://ais-pre-dy4l4r6gvgehsxaprdkgra-893539578143.asia-southeast1.run.app',
    stackSummary: 'React 19 · TypeScript · Express · Tesseract OCR · BM25 · Gemini API',
    stages: [
      {
        id: 'ra-parse',
        step: '01',
        label: 'Multi-Format Parse',
        title: 'Extracts PDF, DOCX, TXT, and scanned resumes',
        tech: 'Express · Tesseract OCR Fallback',
        summary:
          'Uploaded resumes route through native text extraction first, automatically triggering Tesseract OCR when a scanned image-only PDF is detected.',
        decisions: [
          'Handles real-world candidate PDFs that fail naive text parsers.',
          'In-memory processing enforces zero server-side file retention.',
        ],
      },
      {
        id: 'ra-rank',
        step: '02',
        label: 'Hybrid Matching',
        title: 'BM25 lexical relevance paired with Gemini reasoning',
        tech: 'BM25 Scoring · Gemini API',
        summary:
          'Combines deterministic BM25 keyword alignment against a target job description with LLM gap explanations and rewrite suggestions.',
        decisions: [
          'Grounds feedback in measurable overlap before LLM synthesis.',
          'Reduces vague, hallucinated ATS advice.',
        ],
      },
      {
        id: 'ra-api',
        step: '03',
        label: 'API Validation',
        title: '14 structured REST endpoints with guardrails',
        tech: '14 Express Endpoints · Validation',
        summary:
          'Splits parsing, scoring, keyword diffing, and bullet rewriting into modular endpoints with strict input and payload validation.',
        decisions: [
          'Clear error responses whenever files exceed limits or fail parsing.',
          'Privacy-first design deletes buffers immediately after scoring.',
        ],
      },
      {
        id: 'ra-ui',
        step: '04',
        label: 'Live Web App',
        title: 'Interactive breakdown deployed on Cloud Run',
        tech: 'React 19 · Cloud Run',
        summary:
          'Renders section-level strengths, missing keywords, and actionable improvements live in the browser.',
        decisions: [
          'Designed for fast recruiter & student screening feedback.',
          'Publicly accessible live deployment linked from GitHub.',
        ],
      },
    ],
  },
  {
    id: 'lumiq',
    name: 'Lumiq NLP Platform',
    tagline: 'Async Flask + Scikit-learn EDA & sentiment pipeline (94.2% F1)',
    repoUrl: 'https://github.com/arjunpv1312/Lumiq',
    stackSummary: 'Flask · Scikit-learn · Celery · Redis · PostgreSQL · Docker',
    stages: [
      {
        id: 'lq-csv',
        step: '01',
        label: 'Dataset Ingest',
        title: 'CSV upload with automated exploratory analysis',
        tech: 'Flask · Pandas · Plotly',
        summary:
          'Accepts arbitrary CSV uploads, profiles missing values and distributions, and builds interactive Plotly charts automatically.',
        decisions: [
          'Protected with CSRF tokens and per-endpoint rate limiting.',
          'Separates heavy computation from the HTTP request thread.',
        ],
      },
      {
        id: 'lq-model',
        step: '02',
        label: 'NLP Benchmark',
        title: 'Four TF-IDF classifiers under stratified 3-fold CV',
        tech: 'Scikit-learn · NLTK/VADER',
        summary:
          'Benchmarked Complement Naive Bayes, Logistic Regression, SGD, and Linear SVM; best model achieved 94.2% weighted F1 and 0.964 ROC-AUC on an 80/20 split.',
        decisions: [
          'Evaluated with stratified cross-validation instead of single random splits.',
          'Served through a dedicated /predict REST inference endpoint.',
        ],
      },
      {
        id: 'lq-queue',
        step: '03',
        label: 'Async Pipeline',
        title: 'Celery + Redis workers with live SocketIO progress',
        tech: 'Celery · Redis · Flask-SocketIO',
        summary:
          'Offloads long-running EDA and report generation to background workers backed by PostgreSQL 16 + Alembic migrations.',
        decisions: [
          'Streams real-time task progress back to the browser.',
          'Keeps the web server responsive under concurrent jobs.',
        ],
      },
      {
        id: 'lq-export',
        step: '04',
        label: 'Docker & Reports',
        title: 'PDF/Excel export packaged in multi-stage Docker',
        tech: 'FPDF2 · Docker · Render',
        summary:
          'Generates downloadable PDF and Excel analytical reports automatically and ships inside a clean Render container.',
        decisions: [
          'Built during Horizon TechX internship (May–Jun 2026).',
          'Includes UptimeRobot monitoring for continuous availability checks.',
        ],
      },
    ],
  },
  {
    id: 'ulavan',
    name: 'Ulavan Connect',
    tagline: 'Winner — Most Deployable Project, Tech for Good 2026 (1st / 23)',
    repoUrl: 'https://github.com/arjunpv1312/ulavan-connect-portfolio',
    stackSummary: 'Gemini API · FastAPI · WhatsApp Webhook · AGMARKNET',
    stages: [
      {
        id: 'uc-msg',
        step: '01',
        label: 'Tamil WhatsApp',
        title: 'Zero-app voice or text input for turmeric farmers',
        tech: 'WhatsApp Webhook · FastAPI',
        summary:
          'Farmers send a trader quote directly over WhatsApp in Tamil without downloading a new app or navigating complex forms.',
        decisions: [
          'Meets rural users inside a familiar messaging channel.',
          'Built in a focused team of three for Tech for Good 2026.',
        ],
      },
      {
        id: 'uc-extract',
        step: '02',
        label: 'LLM Extraction',
        title: 'Gemini extracts price, quantity & market terms',
        tech: 'Gemini API · Structured Prompting',
        summary:
          'Converts unstructured regional voice/text messages into structured fields ready for market rate verification.',
        decisions: [
          'Handles conversational phrasing and regional terminology.',
          'Pairs extraction with clear deterministic lookup rules.',
        ],
      },
      {
        id: 'uc-cache',
        step: '03',
        label: 'AGMARKNET Sync',
        title: 'Mandis lookup backed by a 30-day rate cache',
        tech: 'AGMARKNET Data · FastAPI Cache',
        summary:
          'Compares quoted offers against official AGMARKNET mandi prices while caching recent rates for 30 days to stay resilient offline or under API limits.',
        decisions: [
          'Avoids stale hard-coded numbers and flaky live calls.',
          'Fast lookup latency over messaging webhooks.',
        ],
      },
      {
        id: 'uc-reply',
        step: '04',
        label: 'Plain Verdict',
        title: 'Returns instant Tamil price fairness guidance',
        tech: 'WhatsApp Response · Tech for Good 2026',
        summary:
          'Sends back a concise, actionable price comparison so farmers negotiate with verified market context.',
        decisions: [
          'Won 1st place (Most Deployable Project) among 23 teams.',
          'Prioritized real-world deployability over decorative complexity.',
        ],
      },
    ],
  },
  {
    id: 'mcp-server',
    name: 'Webhook MCP Server',
    tagline: 'TypeScript Model Context Protocol stdio server with 8 tools',
    repoUrl: 'https://github.com/arjunpv1312/webhook-practice-mcp-server',
    stackSummary: 'TypeScript · Node.js · Model Context Protocol (MCP) · Tests',
    stages: [
      {
        id: 'mcp-proto',
        step: '01',
        label: 'MCP Transport',
        title: 'Standard stdio protocol handshake for AI agents',
        tech: 'TypeScript · MCP SDK',
        summary:
          'Exposes structured developer tools cleanly to compatible AI coding agents and LLM clients over stdio.',
        decisions: [
          'Follows standard Model Context Protocol schemas.',
          'Zero ad-hoc glue scripts between agents and webhook actions.',
        ],
      },
      {
        id: 'mcp-tools',
        step: '02',
        label: '8 Typed Tools',
        title: 'Schema-validated webhook inspection & testing tools',
        tech: '8 Tool Handlers · Input Validation',
        summary:
          'Provides eight modular tools with explicit parameter validation so LLM agents call predictable, safe actions.',
        decisions: [
          'Strict typing prevents malformed tool calls at runtime.',
          'Clean separation between tool registration and execution logic.',
        ],
      },
      {
        id: 'mcp-test',
        step: '03',
        label: 'Test Coverage',
        title: 'Automated unit checks across tool behaviors',
        tech: 'Node.js · Automated Tests',
        summary:
          'Verifies request formatting, error branches, and deterministic outputs before integrating with live agent workflows.',
        decisions: [
          'Catches schema regressions early while iterating on tool prompts.',
          'Documents reproducible local setup for open-source reviewers.',
        ],
      },
      {
        id: 'mcp-agent',
        step: '04',
        label: 'Agent Ready',
        title: 'Plug-and-play tooling for real AI Engineer workflows',
        tech: 'Agent Skills · Stdio Integration',
        summary:
          'Connects directly into agentic IDEs and assistants, turning raw webhook specs into callable capabilities.',
        decisions: [
          'Demonstrates hands-on MCP protocol engineering beyond chat UIs.',
          'Published openly on GitHub under arjunpv1312.',
        ],
      },
    ],
  },
];
