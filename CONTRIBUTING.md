# Contributing to CGR Minerals

Thank you for contributing to the CGR Minerals web platform.

## Development Workflow

1. Create a focused branch from `main` (e.g., `feat/lab-assay-export` or `fix/quote-validation`).
2. Keep changes scoped to the appropriate layer:
   - Domain interfaces in `src/types/`
   - Static datasets in `src/data/`
   - External API/email workflows in `src/services/`
   - Reusable UI in `src/components/shared/` or `src/components/domain/`
3. Follow the formatting settings in `.editorconfig` and keep TypeScript strict (`strict: true`).

## Verification Before Opening a PR

Run all checks locally before pushing:

```bash
npm run check
npm run build
```

- `npm run typecheck` runs `tsc --noEmit`
- `npm run lint` runs ESLint (`eslint-config-next/core-web-vitals` + `typescript`)
- `npm run build` validates static generation and server routes
