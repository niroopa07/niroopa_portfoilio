# Niroopa K — Personal Portfolio Website

A modern, motion-rich personal portfolio for **Niroopa K** (UI/UX Designer | AI & ML Student | Aspiring Technology Professional), featuring dedicated 13-step case study pages and **NIROOPA AI**, a Retrieval-Augmented Generation (RAG) portfolio assistant.

## Tech Stack
- **Frontend:** React 18, Vite, Tailwind CSS, Framer Motion (`reducedMotion="user"`), Lucide React, React Router
- **Backend / Serverless AI:** Express (`server/index.js`) & Vercel Serverless (`api/chat.js`) powered by `server/rag.js`
- **Typography:** Plus Jakarta Sans, Inter, JetBrains Mono

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional for LLM API):**
   Copy `.env.example` to `.env` and add your `LLM_API_KEY` (`openai`, `gemini`, or `groq`).
   If no API key is set, **NIROOPA AI** automatically uses its built-in, strictly grounded RAG engine so it never invents facts.

3. **Run locally:**
   - Start the backend API: `npm run dev:server` (runs on `http://localhost:3001`)
   - Start the frontend: `npm run dev` (runs on `http://localhost:5173`, proxies `/api` to `3001`)

4. **Build for production / Deploy to Vercel:**
   ```bash
   npm run build
   ```
   `vercel.json` is pre-configured for both SPA routing and `/api/chat` serverless deployment.

## Customizing Placeholders
All portfolio content lives in `src/data/portfolioData.js`:
- Update `PERSONAL_INFO.social.email` and `instagram` when ready.
- Replace the profile portrait placeholder in `src/components/HeroSection.jsx` and `src/components/AboutSection.jsx` with your verified photograph.
- Add verified certifications, achievements, and project wireframe/high-fidelity screenshots in `src/data/portfolioData.js` and `src/pages/CaseStudyPage.jsx`.
