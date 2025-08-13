# Max Adamsky — Data Playbook Portfolio

A modern, reliable portfolio showcasing composable data systems, AI enablement, data quality, observability, and "Delta sharing" concepts with a zero/low-cost default stack. Built with Next.js App Router + TypeScript, Tailwind, and local-first AI; cloud inference optional.

## Getting started

```bash
cd web
npm install
npm run dev
```

- Local site: http://localhost:3000
- Production target: Vercel (free tier). Analytics via `@vercel/analytics`.

## Data inputs

- Resume text: `data/raw/resume.txt` (already generated from your DOCX)
- LinkedIn export: put the unzipped export under `data/linkedin/` when available
- Both paths are gitignored by the root `.gitignore`

## Structure

- `web/`: Next.js app (App Router, TS, Tailwind)
- `data/`: Local datasets powering demos
- `.cursor/rules.mdc`: always-applied project rules

## Pages

- `/pipelines`: ingestion + DAG simulator (stub)
- `/ai`: local-first AI chat over resume/LinkedIn (stub)
- `/quality`: data quality views (stub)
- `/observability`: in-app traces/metrics (stub)
- `/delta`: sharing concepts with Parquet/Arrow (stub)
- `/contact`: contact form (logs server-side only)

## Cloud optional

- Add `OPENAI_API_KEY` later to enable cloud inference; works fully without it.

## References

- LinkedIn export guide: https://www.linkedin.com/help/linkedin/answer/a1339364/downloading-your-account-data
- Vibe coding: https://cacm.acm.org/blogcacm/the-vibe-coding-imperative-for-product-managers/


