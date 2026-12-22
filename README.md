# UNITED CORE — Establishment for General Contracting

Production website for **UNITED CORE, Establishment for General Contracting** (*General Contracting & Integrated Construction Solutions*).

## Architecture & Key Directories

- `content/` — Typed content files (`site.ts`, `home.ts`, `about.ts`, `services.ts`, `contact.ts`, `ownerData.ts`).
  - `ownerData.ts` holds `statistics`, `projects`, `teamMembers`, `clientLogos`, and `galleryItems` (empty by default; sections automatically appear once populated).
- `public/brand/` — Official light and dark UNITED CORE logo assets.
- `public/images/` — Architectural plate placeholders (`hero-construction.svg`, `about-construction.svg`, `service-01-civil.svg` through `service-08-maintenance.svg`, and `og-image.svg`). Replace with site photography and update paths in `content/`.
- `src/` — React application, theme tokens (`src/index.css`), shared layout & animation components (`src/components/`), pages (`/`, `/about`, `/services`, `/services/:slug`, `/projects`, `/projects/:slug`, `/contact`, and custom 404), and Zod validation (`src/lib/validation.ts`).
- `server.ts` — Express server serving the application, `/api/contact` (Zod-validated email delivery via Resend API), `/robots.txt`, and `/sitemap.xml`.

## Environment Configuration

Copy `.env.example` to `.env` and configure:

- `RESEND_API_KEY` — Resend API key used by `POST /api/contact` to send inquiry emails.
- `CONTACT_TO_EMAIL` — Destination inbox for incoming quote requests.
- `CONTACT_FROM_EMAIL` — Verified sender address for outbound emails.
- `APP_URL` — Public site URL used for canonical links, `sitemap.xml`, and `robots.txt`.

## Scripts

- `npm run dev` — Start development server on port 3000.
- `npm run lint` — Run TypeScript type checking (`tsc --noEmit`).
- `npm run build` — Build production client bundle into `dist/`.
- `npm run start` — Serve production build via `server.ts`.
