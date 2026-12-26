# CLAUDE.md — Lab AAP ITS Web App

## Project Overview

Next.js 16 (App Router) + Tailwind CSS v4 + TypeScript website for **Laboratorium Analisis, Aljabar, dan Pembelajaran Matematika (Lab AAP)**, Departemen Matematika, Institut Teknologi Sepuluh Nopember (ITS) Surabaya.

## Design Authority

Read `DESIGN.md` before modifying any UI, color token, typography, or layout. All visual work must adhere to `DESIGN.md` and pass `npx impeccable detect src/`.

## Data & Citation Architecture (Greene Lab Pattern)

- `src/data/sources.json`: Authoritative registry of DOIs and researcher ORCID IDs to sync.
- `src/data/citations.json`: Generated citation metadata produced by `npm run sync:citations` (`scripts/sync-citations.mjs`) or scheduled via `.github/workflows/sync-citations.yml`.
- `src/lib/data.ts`: Unified data exports merging synced citations with local lab data, plus member slug resolution, BibTeX formatting, and automatic member-to-publication/project/student matching.
- Dynamic member profiles live at `src/app/tim/[slug]/page.tsx`.

## Commands

- `npm run dev`: Local development server
- `npm run build`: Production build & type check
- `npm run sync:citations`: Fetch latest metadata from Crossref (DOI) and ORCID into `src/data/citations.json`
- `npx impeccable detect src/`: Scan source files for UI anti-patterns

## Coding Rules

- Keep code clean without inline comments.
- Never hardcode publication or member counts in JSX; always compute them from `src/lib/data.ts`.
- Keep all copy in natural, formal Indonesian academic register.
