# Evelyn Usaiwevhu | Portfolio

Personal portfolio for Evelyn Usaiwevhu, a First Class Honours Media and Communication graduate working across public relations, marketing, graphic design and media production. The site is styled as an interactive scrapbook, with an animated intro, desk objects and handwritten details.

## Features

- Animated opening sequence and custom cursor effects
- Separate hero layouts for desktop and mobile
- Professional experience section
- Portfolio section with tabs for projects, certificates, tools and skills
- A detail page for each project at `/projects/[slug]`
- "Captured moments" photo book
- Contact and CV request forms, delivered through EmailJS

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) and React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- EmailJS
- Supabase (client and schema for testimonials)

## Getting started

Requires Node.js 18.17 or later.

```bash
git clone https://github.com/Leroy-laboe/Eve-Portfolio.git
cd Eve-Portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Environment variables

All variables are optional in development. To override the defaults, copy the example file and fill in your own values:

```bash
cp .env.example .env.local
```

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS template |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS public key |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used for link previews |

The forms send real email, including in local development.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

## Project structure

```text
app/
  components/        Page sections, animations and cursor effects
  projects/[slug]/   Project detail pages
  layout.tsx         Fonts, metadata and global styles
  page.tsx           Home page
lib/                 Site content, configuration and email helpers
public/              Images, icons and video
supabase/            SQL for the testimonials table and avatar storage
```

## Updating content

| To change | Edit |
| --- | --- |
| Name, bio, contact email and phone, links, hero ticket and page metadata | `lib/siteConfig.ts` |
| Professional experience | `lib/professionalExperience.ts` |
| Projects | `lib/portfolioProjects.ts` |
| Tools and proficiency levels | `lib/portfolioTools.ts` |
| Photo book images and captions | `lib/capturedMoments.ts` |
| Certificates and skills | `app/page.tsx` |
