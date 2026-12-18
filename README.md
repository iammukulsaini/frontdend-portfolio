# Mukul Saini — The Workbench

Personal portfolio of **Mukul Saini**, Full Stack Developer (frontend-focused) based in Jaipur, Rajasthan.

## Stack

- **Framework:** Next.js 15 (App Router, Server + Client Components) + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS (design tokens in `tailwind.config.ts`)
- **Motion:** Framer Motion (`<MotionConfig reducedMotion="user">` + custom spring micro-interactions)
- **Theming:** `next-themes` (system-aware light/dark mode with zero flash on load)
- **Forms & Validation:** React Hook Form + Zod + Next.js Route Handler (`/api/contact`)
- **Fonts & Media:** `next/font/google` (`Bricolage Grotesque`, `DM Sans`, `Space Mono`), `next/image`, Metadata API (`icon.tsx`, `opengraph-image.tsx`, `robots.ts`, `sitemap.ts`)
- **Icons:** `lucide-react`

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Contact Form Email Integration

`app/api/contact/route.ts` validates incoming submissions with Zod (`lib/contact-schema.ts`). Add your Resend or EmailJS credentials as environment variables in Vercel and uncomment the provider call inside `app/api/contact/route.ts` to forward submissions to `iammukulsaini@gmail.com`.

## Deploying on Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel (Next.js preset is detected automatically).
3. Optionally set `NEXT_PUBLIC_SITE_URL` to your production domain for canonical Open Graph & sitemap URLs.
4. Deploy.
