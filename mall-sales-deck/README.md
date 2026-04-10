# Mall Sales Deck

Luxury interactive, video-first sales application designed to pitch a mega mall as a business opportunity to tenants, sponsors, and event organizers.

Live production:
- https://mall-sales-deck.vercel.app

## Overview

This project is intentionally built as a hybrid of:
- Digital pitch deck
- Marketing website
- Interactive sales experience

The objective is to replace manual presentations with a cinematic, self-guided story that drives business action.

## Story Architecture

The deck follows this narrative sequence:

1. Hero / Opening
2. Why This Property
3. Retail
4. Luxury
5. Dining & Lifestyle
6. Attractions & Entertainment
7. Events & Platform
8. Call to Action

Each section is optimized to communicate value, scale, and conversion potential.

## Core Features

- Full-screen hero video with dark cinematic overlay
- Sticky interactive navigation with active section tracking
- Smooth scroll and reveal animations via Framer Motion
- Reusable section engine (`Section.jsx` + data model)
- KPI-driven storytelling (`Stats.jsx`)
- Expandable commercial modules:
1. Events Module
2. Sponsorship Module
3. Leasing Module
- Responsive premium UI for desktop and mobile

## Tech Stack

- React 19
- Vite 8
- Framer Motion
- React Icons
- CSS (custom design system in `src/styles/animations.css`)

## Project Structure

```text
mall-sales-deck/
  public/
    images/
      hero-poster.jpg
      why-property.jpg
      retail.jpg
      luxury.jpg
      dining.jpg
      attractions.jpg
      events.jpg
    videos/
      mall-hero.mp4
  src/
    components/
      Navbar.jsx
      Hero.jsx
      Section.jsx
      Stats.jsx
      CTA.jsx
    pages/
      Home.jsx
    data/
      mallData.js
    styles/
      animations.css
    App.jsx
    main.jsx
  package.json
  README.md
```

## Data-Driven Content Model

All business content is centralized in:
- `src/data/mallData.js`

Update this file to change:
- Section copy
- KPIs and cards
- Navigation labels
- CTA actions
- Image/video paths
- Expandable module content

This keeps presentation components reusable and content-focused.

## Local Development

From this folder (`.../mall-sales-deck/mall-sales-deck`):

```bash
npm install
npm run dev
```

Default local URL:
- http://127.0.0.1:5173

## Build & Preview

```bash
npm run build
npm run preview
```

Build output:
- `dist/`

## Deployment (Vercel)

This project is already linked to:
- `sidras-projects-ced72eb0/mall-sales-deck`

Deploy command:

```bash
npx vercel --prod
```

Important:
- Deploy from `.../mall-sales-deck/mall-sales-deck`
- Do not deploy from the outer folder (it has no app `package.json`)

## Asset Notes

- Hero video: `public/videos/mall-hero.mp4`
- Hero poster: `public/images/hero-poster.jpg`
- Section visuals loaded lazily in `Section.jsx`

If replacing assets, keep:
- Similar aspect ratios
- Compressed file sizes
- Web-safe formats (`.jpg`, `.mp4`)

## AI Usage

AI was used for:
- UX structure and storytelling layout
- Content framing for investor-oriented messaging
- Visual direction and premium presentation styling
- Asset pipeline acceleration

## Evaluation Mapping

- Visual & UX Design: cinematic hero, premium typography, full-width sections
- Technical Execution: reusable components, data model, responsive layout
- AI Integration: AI-assisted design/content workflow
- Storytelling: sequential investor pitch narrative
- Expandability: modular events/sponsorship/leasing architecture

## Known Constraints

- Current CTA buttons are demo actions (not wired to backend forms)
- Video/image assets can be replaced with brand-approved media

## Next Enhancements

1. Wire CTA and module actions to real lead forms (API + CRM)
2. Add analytics events for scroll depth and CTA conversion
3. Add multilingual deck support (EN/AR)
4. Add CMS integration for non-technical content updates
