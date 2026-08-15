# Kumari Priya — Portfolio

A personal portfolio site for Kumari Priya, Data Analyst / aspiring Data Scientist, built with Next.js (App Router) and Tailwind CSS.

## Design direction

An "analyst's notebook" aesthetic: graph-paper grid background, deep navy + muted teal + amber accents, `Space Grotesk` for display type, `Inter` for body copy, and `JetBrains Mono` for data-flavored labels. The hero features a signature animated panel that "runs a query" and returns the candidate's profile as a result set.

## Sections

- **Hero** — tagline, CTA, animated query panel
- **About** — bio and education snapshot
- **Featured Work** — 3 projects (n8n agentic automation, Python EDA project, Excel sales dashboard)
- **Experience** — internship + education timeline
- **Skills** — grouped like database tables
- **Contact** — email, phone, LinkedIn, GitHub

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables are required.

## Build

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx      - root layout, fonts, metadata
  page.tsx         - assembles all sections
  globals.css      - Tailwind base + design tokens
components/
  Nav.tsx
  Hero.tsx
  QueryPanel.tsx   - signature animated hero panel
  About.tsx
  Projects.tsx
  Experience.tsx
  Skills.tsx
  Contact.tsx
  Footer.tsx
tailwind.config.ts - color/font/animation tokens
```

## Editing content

All copy lives directly in the component files under `components/` — update the arrays at the top of `Projects.tsx`, `Experience.tsx`, `Skills.tsx`, and `Contact.tsx` to change content.
