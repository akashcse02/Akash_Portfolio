# AKASH.ISLAM — Premium Personal Portfolio

A premium, responsive portfolio for **Md. Akash Islam**, upgraded with the supplied portrait and AKASH ISLAM logo. The visual direction keeps the original editorial portfolio layout while adding a navy / electric-blue / cyan / violet brand system, 3D hero motion, case studies, bilingual UI, a developer terminal, an assistant, and a protected content dashboard.

## Tech stack

### Frontend
- React 18 + Vite + TypeScript
- Framer Motion for interface transitions
- GSAP + ScrollTrigger for reveal and parallax animations
- Lucide React icons
- CSS 3D scene and responsive visual effects (no heavy 3D runtime dependency)

### Backend
- Node.js 20+ + Express
- MongoDB + Mongoose
- JWT + bcryptjs admin authentication
- Nodemailer SMTP contact notifications
- Optional Gemini API for AI assistant responses
- Helmet, CORS and express-rate-limit

## Included features

1. Cinematic hero with your supplied portrait, brand logo, CSS 3D orbital animation and mouse parallax.
2. GSAP scroll reveals, hero parallax, project row reveals and scroll progress.
3. Cursor-following project preview on desktop and keyboard-accessible project rows.
4. Project case studies: challenge, approach, features, stack and architecture overview.
5. Live public GitHub repository cards from the GitHub REST API (no invented stats).
6. Interactive developer terminal: press `/` or `Ctrl + K`; commands include `help`, `about`, `projects`, `skills`, `contact`, `github`, `clear` and `exit`.
7. English / Bangla interface toggle.
8. Floating portfolio assistant. Without a Gemini key it answers from a local, fact-based portfolio knowledge fallback; with a key it can use Gemini from the backend.
9. Creative storytelling gallery for *Kung Fu Hostel* and *The Mystery of Black Magic*.
10. Protected `/admin` dashboard for project CRUD and contact inbox management.
11. Contact form with server-side validation, MongoDB message storage and SMTP email notification when configured. If the API is unavailable, the form falls back to a prefilled email draft and clearly tells the visitor to send it.
12. SEO metadata, Open Graph / Twitter metadata, Person structured data, favicon, web manifest, robots rules, image preloading and lazy loading for below-the-fold media.

## Folder structure

```text
akash-islam-portfolio/
├── backend/
│   ├── data/projects.json
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── public/
│   ├── assets/
│   │   ├── akash-profile.webp
│   │   ├── akash-logo.webp
│   │   ├── cv-md-akash-islam.pdf
│   │   └── previews/
│   ├── favicon.ico
│   ├── favicon.png
│   ├── robots.txt
│   ├── site.webmanifest
│   └── _redirects
├── src/
│   ├── components/
│   │   ├── AdminDashboard.tsx
│   │   ├── DeveloperTerminal.tsx
│   │   └── PortfolioAssistant.tsx
│   ├── App.tsx
│   ├── data.ts
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.example
├── index.html
├── package.json
└── vite.config.ts
```

## Run on Windows / VS Code

### 1. Requirements

- Node.js 20 LTS or newer
- npm
- MongoDB Atlas account or a local MongoDB server (needed for admin and message storage)

For a guided Windows setup, run `setup-windows.bat` once. After configuring `backend/.env`, run `start-dev-windows.bat` to open the API and frontend in separate terminal windows.

### 2. Install frontend dependencies

Open the extracted `akash-islam-portfolio` folder in VS Code, then run:

```bash
npm install
```

### 3. Configure backend

Open a **second VS Code terminal**:

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env` and set these values:

```env
PORT=4000
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
MONGO_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@YOUR_CLUSTER/akash_portfolio
ADMIN_EMAIL=your-admin-email@example.com
ADMIN_PASSWORD=MAKE_THIS_A_LONG_UNIQUE_PASSWORD
JWT_SECRET=PASTE_A_RANDOM_SECRET_WITH_AT_LEAST_32_CHARACTERS
```

Use your own MongoDB URI. Do not commit `backend/.env` to GitHub. The first startup seeds the five portfolio projects and creates the admin account if the configured email does not already exist. Use a unique password of at least 12 characters.

### 4. Start the API

From the `backend` directory:

```bash
npm run dev
```

The API runs at `http://localhost:4000`. Check `http://localhost:4000/api/health` for its connection status.

### 5. Start the website

In the first terminal, from the project root:

```bash
npm run dev
```

Open `http://localhost:5173`.

### 6. Open the Admin Dashboard

Go to:

```text
http://localhost:5173/admin
```

Sign in with `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `backend/.env`. The dashboard uses a server-issued JWT; no default public admin password is included.

## Enable email notifications

In `backend/.env`, configure SMTP:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your-email@gmail.com
SMTP_PASS=YOUR_GMAIL_APP_PASSWORD
CONTACT_TO=akashislamcse6644@gmail.com
CONTACT_FROM=your-email@gmail.com
```

For Gmail, create an App Password in your Google Account and use it as `SMTP_PASS`; do not use your normal Gmail password. When MongoDB is connected, the message is stored in the admin inbox. If SMTP is configured, an email notification is also sent. If SMTP is not configured, the API reports that the message was saved but no notification email was sent.

## Enable the Gemini-powered assistant (optional)

Add to `backend/.env`:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
GEMINI_MODEL=gemini-2.0-flash
```

Restart the API. The key stays on the server and is never included in the frontend bundle. If no key is provided, the assistant uses a small local knowledge fallback based on the portfolio content.

## Production build

From the project root:

```bash
npm run build
npm run preview
```

The static frontend output is in `dist/`.

## Production deployment notes

The frontend and backend are separate deployable services:

1. Deploy the frontend `dist/` folder to Vercel, Netlify or another static host.
2. Deploy the `backend/` folder to a Node.js host that supports persistent processes.
3. Configure `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, SMTP and optional Gemini settings in the backend host's environment variables.
4. Set `CLIENT_ORIGIN` to the exact deployed frontend origin(s), comma-separated if more than one.
5. Set the frontend environment variable `VITE_API_URL` to the public HTTPS URL of the backend API, without a trailing slash, then rebuild the frontend.
6. Ensure the frontend host rewrites `/admin` to `index.html`. A `_redirects` file and `vercel.json` rewrite are included as examples.
7. Use HTTPS for both frontend and backend. Never expose SMTP credentials, MongoDB credentials, Gemini API keys or JWT secrets in frontend variables.

## Important accuracy and configuration notes

- The uploaded portrait and uploaded circular AKASH ISLAM logo are used as the profile photo and brand mark. The logo is also used for the favicon.
- The CV PDF supplied for the portfolio is included in `public/assets/`.
- Project preview illustrations are original illustrative UI concepts, not screenshots of deployed products.
- No project live-demo URLs were supplied, so the case studies link to the GitHub profile rather than inventing demo URLs.
- GitHub cards read public repository information from GitHub's public API. GitHub rate limits or network access can temporarily prevent updates; the portfolio shows a fallback state.
- Project CRUD and contact inbox require a connected MongoDB database and a seeded admin account.
- Email notifications require SMTP configuration. The contact form's mailto fallback is not an automatic server email.
- Gemini responses require a valid server-side API key. Without it, the assistant answers from the portfolio's known facts only.
- The admin dashboard is a private content manager, not a general website hosting control panel.

## Useful commands

```bash
# Frontend
npm run dev
npm run build
npm run preview

# Backend (run inside backend/)
npm run dev
npm start
```

## Build validation note

The TypeScript/TSX source, CSS, JSON configuration and backend JavaScript syntax were checked while preparing this package. A full `npm install` and production Vite build could not be executed in the packaging environment because npm registry DNS/network access was unavailable. Run the installation and build commands above on your Windows machine; if TypeScript or dependency errors appear, share the terminal output for a targeted fix.


## Visual refinement update (v1.1.0)

- Replaced the two-line static hero heading with a **single-copy, one-line name marquee**. The complete `MD. AKASH ISLAM` text travels left-to-right and restarts only after it has fully left the viewport; no adjacent duplicate name is rendered.
- Added a restrained diagonal glass / cross-reflection sweep over the same text and the supplied portrait image.
- Refined display typography with Sora, body typography with DM Sans, and Bangla typography with Hind Siliguri. DM Serif Display is used for editorial accents.
- Added a subtle reflective finish to desktop project hover previews while preserving the existing illustrative project artwork.
- Kept the supplied portrait, logo, CV, project data, language toggle, theme toggle, GitHub API integration, terminal, assistant, contact flow and admin dashboard.
- The five project preview SVGs are intentionally labelled illustrative in the interface; they are not presented as real product screenshots. Replace them with actual project screenshots when available.

- Added two original vector concept-art covers for the creative-story gallery (clearly marked as concept artwork, not real project screenshots).
- Repaired the RangBazaar SVG preview XML and replaced unsupported Bengali glyphs in the Thikana SVG mockup with readable Latin text.
