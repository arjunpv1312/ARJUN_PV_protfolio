# Arjun PV — Portfolio

Personal portfolio website for **Arjun PV**, B.Tech Artificial Intelligence & Data Science undergraduate at JCT College of Engineering and Technology, Coimbatore (`2024–2028`, CGPA `8.01/10`).

Built to showcase production AI/ML, NLP, and Generative AI projects, internships, campus leadership appointments, verified credentials, and a printable executive résumé.

## Highlights

- **Executive Overview & Skills Matrix** — Elevator pitch, academic foundation, and categorized technical stack covering Python, TypeScript, Scikit-learn, TF-IDF, Gemini API, Flask, FastAPI, Express, React 19, Celery, Redis, PostgreSQL 16, Docker, and Google Cloud Run.
- **Featured Projects (Problem / Solution / Impact)**
  - **Lumiq** — Async Flask + Scikit-learn CSV analytics and sentiment platform (`94.2%` weighted F1, `0.964` ROC-AUC, Celery/Redis + PostgreSQL 16 + Docker on Render).
  - **Ulavan Connect** — WhatsApp Tamil AI price verification for turmeric farmers powered by Gemini and FastAPI (**Most Deployable Project**, Tech for Good 2026 across 23 teams).
  - **AI Resume Analyzer Pro** — Privacy-first ATS resume analysis platform (React 19, TypeScript, Express, Tesseract OCR, 14 REST endpoints, zero server-side retention).
  - **AI Interview Coach**, **Student Management System**, and **ShoPperZ**.
- **Experience & Leadership** — Horizon TechX (AI & Data Science Intern), InAmigos Foundation (Web Development Intern & Content Writer selection), GeeksforGeeks (Campus Mantri), Google Gemini Student Ambassador (Communique × Google), Internshala Student Partner (ISP 58), and NayePankh Foundation (Campus Ambassador Intern) with linked proof documents.
- **Verified Credentials Vault** — Filterable and searchable archive of **41** verified certificates, awards, and signed letters (including Anthropic, AWS, Microsoft, HCL GUVI, Infosys Springboard, Analytics Vidhya, NASSCOM / IndiaAI, Kaggle, upDt, HackerRank Campus Crews, GL Bajaj / Unstop, and MyBharat), all optimized and opening in an in-page image/PDF lightbox modal.
- **Printable Résumé** — Dedicated A4 print-ready page at `/resume.html` with direct download access to the original PDF résumé.
- **Working Contact Flow** — Client-side validated inquiry form that launches a pre-filled email draft to `pvarjun527@gmail.com` with one-click email and draft copy actions.
- **Dual Theme & Motion** — FOUC-free Light / Dark mode toggle with accessible contrast and smooth `motion` scroll/reveal interactions respecting `prefers-reduced-motion`.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Typography:** Bricolage Grotesque, Fraunces, Plus Jakarta Sans, JetBrains Mono
- **Icons & Motion:** `lucide-react`, `motion`
- **Assets:** Optimized PDFs and PNGs served locally from `public/assets/aistudio/`

## Project Structure

```text
├── index.html                        # App entry point, metadata, theme bootstrap
├── public/
│   ├── resume.html                   # Print-ready A4 résumé view
│   ├── googlecefec11f4fbf64b6.html   # Google Search Console verification file
│   └── assets/aistudio/              # Optimized portrait, résumé PDF & verified credentials
└── src/
    ├── App.tsx                       # Root layout, theme state, modal state
    ├── index.css                     # Tailwind v4 tokens & animations
    ├── main.tsx                      # React 19 mount entry
    ├── data/portfolio.ts             # Structured profile, projects, experience & credentials
    └── components/
        ├── Header.tsx                # 3-zone navigation bar & theme toggle
        ├── Hero.tsx                  # Split-screen hero, metrics & marquee divider
        ├── AboutSection.tsx          # Executive summary, skills & education
        ├── ExperienceSection.tsx     # Internships & leadership with proof buttons
        ├── ProjectsSection.tsx       # Featured case studies & recognition awards
        ├── CredentialsSection.tsx    # Searchable, filterable credentials gallery
        ├── DocumentModal.tsx         # Fullscreen image/PDF viewer with download
        ├── ContactSection.tsx        # Validated contact form & direct channels
        └── Footer.tsx                # Minimal footer & social links
```

## Run Locally

**Prerequisites:** Node.js 18+

```bash
npm install
npm run dev
```

The development server runs on `http://localhost:3000`. No API keys or backend services are required to run this portfolio locally.

### Useful Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 3000 |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |

## Contact

- **Email:** [pvarjun527@gmail.com](mailto:pvarjun527@gmail.com)
- **LinkedIn:** [linkedin.com/in/arjun-pv1312](https://www.linkedin.com/in/arjun-pv1312)
- **GitHub:** [github.com/arjunpv1312](https://github.com/arjunpv1312)
- **Location:** Palakkad, Kerala, India
