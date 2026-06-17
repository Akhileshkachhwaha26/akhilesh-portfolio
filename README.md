# Akhilesh Kachhwaha — AI/ML Engineer Portfolio

A modern, premium SaaS-inspired portfolio built with React, Vite, and Framer Motion.

## Features

- Hero, About, Skills, Projects, Experience, Education, Certifications, Achievements, Contact, Footer sections
- Glassmorphism cards, gradient accents, smooth Framer Motion animations
- Dark / light mode toggle (persisted in localStorage)
- Fully responsive layout
- SEO meta tags (Open Graph, Twitter Card, description, keywords)
- Skill bars with scroll-triggered animation + category filter
- Project cards with tech stack, GitHub link, live demo link, category filter
- Animated stat counters
- Loading screen, scroll progress bar, back-to-top button
- Contact form with client-side validation
- Resume download button + social links (LinkedIn, GitHub, Instagram, Email)

## Run locally in VS Code

1. Open this folder in VS Code.
2. Open a terminal (`` Ctrl+` ``) and install dependencies:

   ```bash
   npm install
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Open the printed local URL (usually `http://localhost:5173`) in your browser.

## Build for production

```bash
npm run build
npm run preview
```

The production build is written to the `dist/` folder — deploy it to Vercel, Netlify, GitHub Pages, or any static host.

## Customize

- **Content / data**: edit `src/data.js` — skills, projects, education, experience, certifications, achievements, social links.
- **Colors / theme**: edit CSS variables in `src/index.css` (`:root` for dark mode, `[data-theme="light"]` for light mode).
- **Resume file**: drop your PDF into the `public/` folder as `Akhilesh_Kachhwaha_Resume.pdf` (already linked from the Hero section's Resume button), or update the path in `src/components/Hero.jsx`.
- **Contact form backend**: the form currently simulates sending (see `src/components/ContactForm.jsx`). Wire it up to a real service such as Formspree, EmailJS, or your own API endpoint by replacing the `setTimeout` in `handleSubmit`.

## Project structure

```
src/
  components/      All section + UI components
  data.js          Centralized content (skills, projects, etc.)
  hooks.js          Custom hooks (scroll spy, counters, theme, scroll progress)
  App.jsx          Root component, wires sections together
  main.jsx         React entry point
  index.css        Global styles + theme variables
index.html         HTML shell + SEO meta tags
```
