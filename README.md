# Ayushi Mishra — Developer Portfolio

A responsive portfolio for Ayushi Mishra, a Java full stack developer. Built with React and Vite, it presents selected projects, professional experience, technical skills, education, and contact links in a dark navy and teal layout.

## Features

- Responsive profile sidebar with section navigation and résumé link
- Experience, skills, education, and career highlights
- Project cards for the Match Pair Game, PVR Cinema Booking Platform, Tiny URL Shortener, and banking application work
- Project-specific artwork selected from each project's `art` value
- Direct link to the live [Match Pair Game](https://react-practice-qsz9.vercel.app/)
- Reduced-motion support and mobile navigation

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

Install dependencies and start the local development server:

```bash
npm ci
npm run dev
```

Vite prints the local URL in the terminal. Open it in a browser to view the portfolio.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Preview the production build locally |

To preview a production build:

```bash
npm run build
npm run preview
```

## Updating the portfolio

- Edit project content and artwork mappings in `src/App.jsx`. Each item in the `projects` array has an `art` field consumed by `ProjectArt`.
- Update the colors, layout, and responsive styles in `src/index.css`.
- Update page title and metadata in `index.html`.
- Add or replace `Ayushi-Mishra-Resume.pdf` in the project root to provide the résumé linked from the sidebar.

Google Fonts are loaded from Google Fonts in `index.html`; the site uses system fallback fonts when those fonts are unavailable.
