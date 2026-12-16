# System Architecture — CGR Minerals Web Platform

## Architectural Layers

The codebase follows a layered Next.js App Router architecture separating routing, UI presentation, domain data, business services, configuration, and TypeScript contracts:

```text
src/
├── app/            # Next.js App Router pages, route handlers, error/404 boundaries, SEO routes
├── components/
│   ├── domain/     # Stateful business components (QuoteConfigurator, LabAssayDashboard, GalleryArchiveClient, InquiryForm)
│   ├── home/       # Landing page visual chapters (HeroCinemaStage, GradeSpectrumVault, etc.)
│   ├── layout/     # Global chrome (Navbar, Footer, CgrLogoMark, SmoothScrollProvider)
│   ├── motion/     # Reusable animation primitives (MaskedReveal, ParallaxFrame)
│   └── shared/     # Cross-route shared UI blocks (PageHeroBanner)
├── config/         # Environment readers and canonical site/SEO metadata
├── data/           # Static typed domain datasets (grades, industries, labAssay, gallery, heroScenes, inquiry, company)
├── lib/            # Validation schemas (Zod) and pure utility functions
├── services/       # External integrations & server-side workflows (inquiry email dispatch)
└── types/          # Canonical TypeScript domain interfaces
```

## Key Data & Control Flows

### 1. Product & Industry Catalog Routes
- `src/data/grades.ts` defines the four calibrated Sericite fractions (`50mm-lumps`, `20mm-chips`, `3-8mm-granules`, `sericite-powder`) and their editorial narratives (`GRADE_NARRATIVES`).
- `src/data/industries.ts` defines eight manufacturing sectors (`INDUSTRIES`).
- Both `/products/[slug]` and `/industries/[slug]` statically pre-render all entries via `generateStaticParams()`.

### 2. Inquiry & Bulk RFQ Pipeline
1. Client forms (`InquiryForm` on `/contact` and `QuoteConfigurator` on `/quote`) validate payloads using `inquirySchema` (`src/lib/validation.ts`).
2. Submissions `POST /api/inquiry` (`src/app/api/inquiry/route.ts`), which parses the body with Zod and delegates to `processInquirySubmission` (`src/services/inquiry.service.ts`).
3. `processInquirySubmission` generates a `CGR-*` tracking reference ID and, when `RESEND_API_KEY` is configured via `getResendConfig()`, forwards the inquiry via the Resend REST API.

### 3. SEO & Platform Probes
- `src/app/sitemap.ts` dynamically generates `/sitemap.xml` across all static routes, product slugs, and industry slugs.
- `src/app/robots.ts` serves `/robots.txt` pointing to the canonical sitemap while disallowing `/api/`.
- `src/app/api/health/route.ts` provides a `GET /api/health` readiness endpoint.

## Asset Management
- Static media lives under `public/` and is centrally indexed in `src/data/assets.ts` (`ASSET_MANIFEST`) and `src/data/gallery.ts` (`GALLERY_ITEMS`).
- PDF assembly tooling for the printable brochure lives in `scripts/pdf/combine_profile_pdf.py`.
