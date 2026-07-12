# Portfolio — Next.js 15 + TypeScript + Tailwind CSS + Framer Motion

A modern, animated, SEO-optimized personal portfolio site, pre-configured for
a Lead Technology Consultant profile (Java / Spring Boot / Microservices /
Cloud). Deploy-ready for Vercel.

## ✨ Features

- **Next.js 15** App Router, React 19, TypeScript (strict mode)
- **Tailwind CSS** with a custom design system + CSS variable theming
- **Dark / Light mode** via `next-themes` (system-aware, no flash on load)
- **Framer Motion** scroll-reveal animations, hero blobs, page transitions
- Sections: Hero, About, Experience (timeline), Skills, Projects,
  Medium Articles (live RSS feed), GitHub Activity (live API + stats card),
  Certifications, Contact form, Download Resume
- **Contact form** with client-side validation (`react-hook-form` + `zod`)
  posting to an API route (`/api/contact`) — stubbed for you to wire up an
  email provider (Resend example included in comments)
- **SEO**: metadata, Open Graph/Twitter cards, `sitemap.xml`, `robots.txt`,
  web manifest
- Fully responsive, keyboard-accessible, and mobile-menu ready

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## 🎨 Personalize Your Content

**Almost everything lives in one file: `lib/data.ts`.** Open it and replace
every `TODO` with your real information:

| What | Where |
|---|---|
| Name, title, tagline, email, resume link, social links | `siteConfig` |
| About paragraphs & highlight stats | `about` |
| Work history | `experience[]` |
| Skills/tech groups | `skills[]` |
| Featured projects | `projects[]` |
| Certifications | `certifications[]` |
| GitHub username (drives live stats + repo cards) | `githubUsername` |
| Medium username (drives live article feed via RSS) | `siteConfig.social.medium` |

Other things to replace:

1. **Resume** — drop your real PDF at `public/resume.pdf` (delete the
   placeholder `.txt` file).
2. **Favicon / OG image** — replace `public/favicon.ico` and add
   `public/og-image.png` (1200×630) for social share previews.
3. **Domain** — set `siteConfig.url` to your real deployed URL (used in
   metadata, sitemap, and robots.txt).
4. **Contact form email delivery** — `app/api/contact/route.ts` currently
   only logs submissions. Wire it up to an email provider like
   [Resend](https://resend.com) (example code is commented in the file) and
   add the API key to your environment variables.

## 🌓 Dark/Light Mode

Handled by `next-themes` + Tailwind's `class` strategy. Toggle lives in the
navbar (`components/ThemeToggle.tsx`). Colors are defined as HSL CSS
variables in `app/globals.css` under `:root` and `.dark`.

## 📦 Deploying to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js** (auto-detected). No extra config needed.
4. If you wired up Resend or any other env vars, add them under
   **Project Settings → Environment Variables**.
5. Deploy. Every push to `main` will auto-deploy.

Or via CLI:

```bash
npm i -g vercel
vercel
```

## 🗂️ Project Structure

```
app/
  layout.tsx          # Root layout + SEO metadata
  page.tsx             # Assembles all sections
  globals.css          # Theme variables + base styles
  sitemap.ts            # Auto-generated sitemap
  robots.ts             # Auto-generated robots.txt
  manifest.ts            # Web app manifest
  api/contact/route.ts   # Contact form handler
components/
  Navbar.tsx, Hero.tsx, About.tsx, Experience.tsx, Skills.tsx,
  Projects.tsx, Articles.tsx, GitHubStats.tsx, Certifications.tsx,
  Contact.tsx, Footer.tsx, ThemeProvider.tsx, ThemeToggle.tsx,
  Reveal.tsx, SectionHeading.tsx
lib/
  data.ts     # <-- ALL your content lives here
  medium.ts   # Medium RSS fetch + parse
  github.ts   # GitHub repos fetch
```

## 🧪 Scripts

```bash
npm run dev      # local dev server
npm run build    # production build
npm run start    # run production build locally
npm run lint     # lint
```

## 📝 Notes

- The GitHub and Medium sections fetch live data server-side at request time
  (revalidated hourly). If a username isn't set or the fetch fails, they
  gracefully fall back to placeholder content — no build errors.
- All animations respect reduced-motion where reasonably possible via
  Framer Motion's viewport-triggered reveals (only animate once, on view).
