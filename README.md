# Tek Raj Awasthi — Portfolio

Personal portfolio site: work experience, projects and writing on LLMs, RAG and agentic AI.

Built with **React 19**, **TypeScript**, **Vite** (rolldown) and **Tailwind CSS v4**.

## Getting started

Requires Node.js 20.19+ (or 22.12+).

```bash
npm install
npm run dev       # http://localhost:5173
```

| Script            | What it does                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload  |
| `npm run build`   | Type-check and build to `dist/`       |
| `npm run preview` | Serve the production build locally    |
| `npm run lint`    | Run ESLint                            |

## Editing content

All copy lives in `src/constants/`, so most updates don't touch components:

| File                     | Section                               |
| ------------------------ | ------------------------------------- |
| `home.ts`                | Name, headline, social links, CV link |
| `work.ts`                | Work experience (newest first)        |
| `project.ts`             | Project categories, projects, links   |
| `blogs.ts`               | Blog posts                            |

The About section text is in `src/components/About.tsx`. Put the CV at `public/cv.pdf`.

## Project structure

```
src/
├── assets/       # Profile photo, company logos, favicon
├── components/   # One component per page section + NavBar
├── constants/    # Section content (see above)
├── App.tsx       # Section order
└── index.css     # Tailwind import and custom animations
```
