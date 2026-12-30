# Swadhin Raj — Developer Portfolio & AI Assistant

A full-stack personal developer portfolio for **Swadhin Raj** (`Full Stack Developer | CSE (AI & ML) Student`), featuring a dark engineering aesthetic, Framer Motion animations, validated Express + MongoDB contact persistence, and **Raj's AI Assistant** powered by the Google Gemini API (`gemini-helium`).

---

## Architecture & Tech Stack

- **Frontend**: React 19, Vite 7, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React
- **Backend**: Node.js, Express 5 (`server/` + Vercel Serverless wrapper `api/index.js`)
- **Database**: MongoDB with Mongoose (`ContactMessage` persistence for `/api/contact`)
- **AI Assistant**: Google Gemini API (`@google/genai`) running model **`gemini-helium`** securely on the backend (`/api/chat`)

### Folder Structure

```text
├── api/
│   └── index.js                # Vercel serverless entrypoint exporting Express app
├── server/
│   ├── app.js                  # Express middleware, /api/health, /api/contact, /api/chat
│   ├── index.js                # Local Node server entrypoint (PORT=5000)
│   ├── config/db.js            # Cached MongoDB/Mongoose connection helper
│   ├── models/ContactMessage.js# Validated Mongoose schema for contact inquiries
│   └── services/
│       ├── gemini.js           # Server-side Gemini ("gemini-helium") client
│       └── portfolioContext.js # Strictly grounded assistant system prompt builder
├── shared/
│   └── portfolioData.json      # Single source of truth for portfolio content & placeholders
├── src/
│   ├── components/             # Modular UI sections & Raj's AI Assistant widget
│   ├── data/portfolio.ts       # Typed client wrapper around shared/portfolioData.json
│   ├── App.tsx
│   └── index.css
├── .env.example
├── vercel.json
└── vite.config.ts
```

---

## Local Development Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Fill in your credentials in `.env`:
- `PORT=5000`
- `MONGODB_URI` — MongoDB connection string for persisting contact form messages
- `GEMINI_API_KEY` — Google Gemini API key (**keep strictly server-side; never prefix with `VITE_`**)
- `GEMINI_MODEL=gemini-helium`
- `CORS_ORIGIN=http://localhost:5173`

### 3. Run frontend + backend concurrently
```bash
npm run dev
```
- Frontend runs at `http://localhost:5173` (with `/api` proxied to `http://localhost:5000`)
- Express backend runs at `http://localhost:5000`

### 4. Production build & lint checks
```bash
npm run lint
npm run build
```

---

## Customizing Placeholders & Portfolio Data

All portfolio copy, skills, experience, education, and placeholder entries live in **`shared/portfolioData.json`**, so updating one file updates both the website UI and **Raj's AI Assistant**:

1. **Profile Portrait**: Place your image inside `public/` (e.g., `public/profile.jpg`) and set `identity.avatarUrl` to `"/profile.jpg"`.
2. **Resume PDF**: Place your resume inside `public/` (e.g., `public/resume.pdf`) and set `identity.resumeUrl` to `"/resume.pdf"`.
3. **Contact Email & Socials**: Update `contact.email`, `contact.linkedin`, and `contact.instagram` (`url`, `handle`, and `isPlaceholder: false`).
4. **Projects**: Edit or replace entries in `projects[]` and set `isPlaceholder: false` once real repositories and live demos are added.

---

## Deploying to Vercel

1. Connect the repository in Vercel (`framework: vite` + Node.js Serverless Function `/api/index.js`).
2. Add Environment Variables in the Vercel Project Dashboard:
   - `GEMINI_API_KEY`
   - `GEMINI_MODEL=gemini-helium`
   - `MONGODB_URI`
3. Deploy — `/api/*` routes automatically execute Express on Vercel Functions while static assets serve from Vite's `dist/` build.
