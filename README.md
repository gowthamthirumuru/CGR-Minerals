# CGR Minerals — Industrial Sericite Platform

Official web platform for **CGR Minerals**, showcasing direct mine-to-industry natural Sericite (`KAl₂(AlSi₃O₁₀)(OH)₂`) reserves in Andhra Pradesh & Telangana (AP & TG), India, calibrated product grades, tri-laboratory chemical assays, and bulk RFQ configuration.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Validation & Forms:** React Hook Form + Zod (`@hookform/resolvers`)
- **Motion & Graphics:** Motion (`motion/react`), Lenis smooth scrolling, Three.js starfield
- **Icons:** Lucide React

## Project Structure

```text
.
├── .github/                  # CI workflow and PR/Issue templates
├── docs/                     # Architecture & engineering documentation
├── public/                   # Optimized WebP images, MP4 showcase videos, and company profile PDF
├── scripts/
│   └── pdf/                  # Company profile PDF compiler script
├── src/
│   ├── app/                  # App Router pages, API routes (/api/inquiry, /api/health), SEO & error boundaries
│   ├── components/
│   │   ├── domain/           # QuoteConfigurator, LabAssayDashboard, GalleryArchiveClient, InquiryForm, MediaLightbox
│   │   ├── home/             # Landing page sections (HeroCinemaStage, GradeSpectrumVault, etc.)
│   │   ├── layout/           # Navbar, Footer, CgrLogoMark, SmoothScrollProvider
│   │   ├── motion/           # MaskedReveal, ParallaxFrame
│   │   └── shared/           # Shared cross-page UI (PageHeroBanner)
│   ├── config/               # Environment accessors and canonical site metadata
│   ├── data/                 # Typed datasets (company, assets, grades, industries, labAssay, gallery, heroScenes, inquiry)
│   ├── lib/                  # Shared utilities (`cn`) and Zod validation schemas
│   ├── services/             # Server-side business logic (Resend inquiry dispatch)
│   └── types/                # Centralized TypeScript domain interfaces
├── .editorconfig
├── .env.example
├── CONTRIBUTING.md
├── SECURITY.md
└── package.json
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for detailed module boundaries and data flow.

## Getting Started

### Prerequisites

- Node.js `>= 20`
- npm `>= 10`

### Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build production application and pre-render static routes |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint across the codebase |
| `npm run typecheck` | Run TypeScript compiler check (`tsc --noEmit`) |
| `npm run check` | Run `typecheck` and `lint` sequentially |

## Environment Variables

Copy `.env.example` to `.env.local` and configure as needed:

| Variable | Required | Description |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | Optional | Resend API key for forwarding `/api/inquiry` submissions via email |
| `RESEND_FROM_EMAIL` | Optional | Sender display name & address for inquiry emails |
| `INQUIRY_TO_EMAIL` | Optional | Recipient sales desk email (defaults to `info@cgrminerals.com`) |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical origin used in `metadataBase`, `sitemap.xml`, and `robots.txt` |

## Routes & Endpoints

- `/` — Interactive hero showcase, mineral overview, grade vault, lab preview, and logistics overview
- `/about` — Captive reserves, extraction workflow, and mine operations
- `/products` & `/products/[slug]` — Calibrated fractions (`CGR-S50`, `CGR-S20`, `CGR-S08`, `CGR-SPW`)
- `/industries` & `/industries/[slug]` — Eight industrial sector profiles
- `/quality-lab` — Interactive GSI, LUCID (NABL), and NRDCS chemical assay verification dashboard
- `/gallery` — Filterable specimen image & video archive with lightbox
- `/contact` & `/quote` — General inquiry form and interactive bulk RFQ configurator
- `POST /api/inquiry` — Validated inquiry & RFQ registration endpoint
- `GET /api/health` — Service health probe
