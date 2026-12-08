# Fathima Shaik — Data Analyst Portfolio

A modern, responsive personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React** for **Fathima Shaik (Shaik Fathimabi)**, an MCA (2024–2026) graduate seeking entry-level **Data Analyst** and **Data Processing** roles.

## Features

- **Centralized Content Config (`src/data/portfolio.ts`)**: Edit personal info, contact links, skills, projects, education, experience, and certifications from a single TypeScript file.
- **Responsive Light & Soft-Pink Glassmorphic UI**: Clean white and soft-pink accents, accessible typography (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), and smooth Framer Motion reveals with `prefers-reduced-motion` support.
- **Active Section Navigation**: Sticky glassmorphic navbar with `IntersectionObserver` active-section indicators and mobile drawer.
- **Featured MCA Project + Future Placeholders**: Highlights *Predictive Web Navigation Profiling Based on Browsing Patterns* alongside clearly marked slots for upcoming projects, internships, and certifications.
- **Smart Resume Download**: Automatically downloads `public/resume/Fathima_Shaik_Resume.pdf` once uploaded, or opens a printable resume preview modal if the PDF has not been added yet.
- **Validated Contact Form (`/api/contact`)**: Client- and server-side validation with optional [Resend](https://resend.com) email delivery via environment variables and a built-in direct `mailto:` fallback.
- **Custom 404 Page & SEO Metadata**: Configured `not-found.tsx`, Open Graph tags, Twitter metadata, and SVG favicon.

## Project Structure

```text
├── public/
│   ├── images/              # Add profile.jpg here and update src/data/portfolio.ts
│   └── resume/              # Add Fathima_Shaik_Resume.pdf here
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── layout/          # Navbar, Footer
│   │   ├── sections/        # Hero, About, Skills, Projects, Education, Experience, Certifications, Contact
│   │   ├── ui/              # MotionReveal, SectionHeading, ResumeModal
│   │   └── PortfolioShell.tsx
│   ├── data/
│   │   └── portfolio.ts     # Centralized editable portfolio data
│   └── types/
│       └── portfolio.ts
├── .env.example
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Local Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Optional: Configure environment variables**

   Copy `.env.example` to `.env.local` if you want live contact form email delivery via Resend or canonical metadata URLs:

   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Verify production build locally**

   ```bash
   npm run typecheck
   npm run lint
   npm run build
   npm run start
   ```

## Customizing Your Portfolio

- **Personal Details, Links & Projects**: Edit `src/data/portfolio.ts`.
- **Add Your Resume PDF**: Save your PDF as `public/resume/Fathima_Shaik_Resume.pdf`.
- **Add Your Profile Photo**: Save your photo as `public/images/profile.jpg` and set `profileImage: "/images/profile.jpg"` in `src/data/portfolio.ts`.

## Deploying to Vercel

1. **Push your repository to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio setup"
   git branch -M main
   git remote add origin https://github.com/fathimashaik374-create/<your-repo-name>.git
   git push -u origin main
   ```

2. **Import project into Vercel**
   - Go to [vercel.com/new](https://vercel.com/new) and sign in with your GitHub account.
   - Select your portfolio repository and click **Import**.
   - Vercel automatically detects **Next.js** (`npm run build` and `.next` output).

3. **Configure Environment Variables (Optional)**
   In Vercel Project Settings → **Environment Variables**, optionally add:
   - `NEXT_PUBLIC_SITE_URL` — your Vercel deployment URL (e.g. `https://fathima-shaik-portfolio.vercel.app`)
   - `RESEND_API_KEY` — your Resend API key for live contact form delivery
   - `CONTACT_TO_EMAIL` — `fathimashaik374@gmail.com`
   - `CONTACT_FROM_EMAIL` — verified sender email (e.g. `onboarding@resend.dev`)

4. **Deploy**
   - Click **Deploy**. Every future push to `main` will automatically trigger a new production deployment.
