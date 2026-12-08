# Fikri Firmansyah — Software Engineering Portfolio

A minimalist, Swiss-editorial personal portfolio built with **Next.js 16 (App Router & Turbopack)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. Designed to showcase full-stack web engineering, backend API architecture, mobile development, and time-series machine learning research.

![Next.js](https://img.shields.io/badge/Next.js-16.4.6-111111?style=flat-square&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.3.0-111111?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-111111?style=flat-square&logo=typescript&logoColor=3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3.3-111111?style=flat-square&logo=tailwindcss&logoColor=38BDF8)

---

## Highlights & Features

- **Interactive Split-Hover Hero (`HeroSplit.tsx`)**: Dual-identity showcase (`<frontend>` vs. `backend & ML`) featuring a full-color portrait clipped against a real-time `<canvas>` **Swiss Data-Matrix Halftone** rendering, smooth `requestAnimationFrame` interpolation, inverted cursor parallax, and a mobile mode switcher.
- **Projects Showcase & Engineering Archive (`/projects`)**:
  - **Featured Flagship Builds**: 2-column editorial cards highlighting the *Zetizen Digital Media Platform* and *GendutKurus* (with a hybrid mobile device frame and architecture breakdown).
  - **Engineering Archive**: Filterable typography-driven index (`All`, `Full-Stack & Web`, `Backend API`, `Machine Learning`) synced with `?category=` URL parameters.
- **2-Column Editorial Experience (`/experience`)**: Clean hairline-divided timeline separating *Work Experience* (`PT Jawa Pos Grup Multimedia`) and *Organization & Committee Experience* (`HIMA D4 Teknik Informatika, UNAIR`), paired with a direct resume PDF link.
- **About & Visual Stack Breakdown (`/about`)**: Interactive SVG donut chart (`55% Frontend Web` / `45% Backend & ML`), animated skill bars, and a 6-card 4:3 local photo strip.
- **Direct Contact & Web3Forms Integration (`/contact`)**: Client-side submission to the Web3Forms API with loading states, honeypot (`botcheck`) protection, toast notifications, and one-click email copying (`fikrifirmansyh59@gmail.com`).
- **Hydration-Safe Animations**: Pure CSS `@keyframes` for above-the-fold entrances combined with a React-safe `<Reveal>` `IntersectionObserver` wrapper and `prefers-reduced-motion` support.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | Next.js `16.4.6` (App Router, Turbopack, Cache Components) |
| **UI & Language** | React `19.3.0`, TypeScript `^5` |
| **Styling** | Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), custom CSS clip-paths & print rules |
| **Typography & Icons** | `next/font/google` (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), `lucide-react` |
| **Navigation & UX** | `nextjs-toploader`, sliding active indicator navbar, `<Reveal>` scroll observer |
| **Contact Delivery** | Web3Forms REST API (`/api/contact` & direct client submission) |

---

## Project Structure

```text
fikri-portfolio/
├── app/
│   ├── about/page.tsx           # Bio, 6-photo gallery strip, interactive stack charts
│   ├── api/contact/route.ts     # Server route handler for contact submissions
│   ├── contact/page.tsx         # Social cards, one-click email copy & Web3Forms form
│   ├── experience/page.tsx      # 2-column editorial work & organization timeline + PDF CV
│   ├── projects/page.tsx        # Featured builds & filterable engineering archive
│   ├── globals.css              # Tailwind v4 theme tokens, split clip-path & animations
│   ├── layout.tsx               # Fonts, metadata, SVG monogram favicon, Navbar & Footer
│   ├── page.tsx                 # Interactive HeroSplit + Featured Projects preview
│   └── template.tsx             # Page transition wrapper
├── components/
│   ├── AboutCharts.tsx          # Interactive 55/45 SVG donut chart & skill bars
│   ├── ContactForm.tsx          # Contact UI, clipboard copy & Web3Forms submission
│   ├── FeaturedProjectCards.tsx # Shared 2-column featured project showcase
│   ├── Footer.tsx               # Minimalist footer & smooth scroll-to-top
│   ├── HeroSplit.tsx            # Cursor-tracked split portrait & canvas halftone renderer
│   ├── Navbar.tsx               # Sticky translucent navbar with sliding active indicator
│   ├── PortfolioGrid.tsx        # Projects header, featured section & archive filter tabs
│   └── Reveal.tsx               # Hydration-safe IntersectionObserver reveal wrapper
├── data/
│   └── projects.ts              # Structured project dataset & TypeScript interface
└── public/
    └── images/                  # Portrait cutout, about gallery & project previews
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20.x`
- **npm** (or `yarn` / `pnpm` / `bun`)

### 1. Clone & Install

```bash
git clone https://github.com/Krievvv/portofolio.git
cd portofolio
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Add your [Web3Forms](https://web3forms.com) access key to `.env.local` so the `/contact` form delivers messages directly to your inbox:

```env
NEXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_access_key
```

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server with Turbopack |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the compiled production server |
| `npm run lint` | Runs ESLint checks across the codebase |

---

## Contact

**Fikri Firmansyah** — D4 Informatics Engineering, Universitas Airlangga (Surabaya, Indonesia)

- **Email**: [fikrifirmansyh59@gmail.com](mailto:fikrifirmansyh59@gmail.com)
- **GitHub**: [@Krievvv](https://github.com/Krievvv)
- **LinkedIn**: [Fikri Firmansyah](https://www.linkedin.com/in/fikri-firmansyah13/)
