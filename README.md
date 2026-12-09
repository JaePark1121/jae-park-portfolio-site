# Jae Park: Software Engineering Portfolio
Next.js 14 (App Router) · React · TypeScript · Tailwind · Framer Motion · Lucide. No other dependencies.

## Run locally
    npm install
    cp .env.example .env.local   # optional overrides; set NEXT_PUBLIC_SITE_URL for production
    npm run dev                  # http://localhost:3000
    npm run build && npm start   # production check

The site deliberately shows no email, phone, photo or address (the NAVER application forbids personal contact details). Public links: GitHub, LinkedIn and `public/resume.pdf`, with defaults in `lib/content.ts`. Replace `public/resume.pdf` to update the resume.

## PDF portfolio
`public/Jaeyoung_Park_Portfolio_EN.pdf` (English, A4) is linked from the hero and footer as "Download Portfolio (PDF)". It's built from `pdf/portfolio.html`, a separate print layout that reuses the screenshots in `public/images`:

    npx playwright install chromium   # once
    npm run pdf                      # needs the playwright package available (npm i -D playwright, or a global install)

The script fails if anything runs past a page's bottom margin. Fonts are Inter (OFL), bundled in `pdf/fonts`. Rebuild and commit the PDF after editing the HTML.

## Deploy on Vercel
Push to GitHub, import the repo at vercel.com/new (framework auto-detected), set `NEXT_PUBLIC_SITE_URL` (others are optional), deploy.

## Structure
- `lib/content.ts`: every piece of copy in English and Korean side by side, screenshot metadata, and the Locust measurements. Edit facts here.
- `components/Lang.tsx`: language provider. English is the default; the choice is saved in localStorage.
- `components/QiMeta.tsx`: overview table, Concept Canvas, PDF Chat (architecture + performance), teacher–student backend.
- `components/Apps.tsx`: NoteLearning and MOMS Group. `components/Lightbox.tsx`: screenshot viewer with keyboard and focus handling.
- `app/opengraph-image.tsx` and `app/icon.svg`: social preview image and favicon.
