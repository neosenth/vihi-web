# vihi-web

Next.js web property for ViHi (vihi.now): marketing site, blog, and public pages.

## What lives here

- landing and product pages (`src/app`)
- blog with MDX content (`content/blog`)
- static pages: about, careers, contact, privacy, terms, refund, delete-account
- health endpoint for platform probes (`/healthz`)

## Stack

- Next.js (App Router), TypeScript, Tailwind CSS
- Containerized via `Dockerfile`, deployed in the ViHi platform composition (see `vihi-platform`)

## Local Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).