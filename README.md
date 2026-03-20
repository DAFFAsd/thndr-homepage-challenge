# Thndr AI — Homepage

A production-style implementation of the Thndr AI homepage, built with React, TypeScript, and Vite. Fully containerized and runnable with a single `docker-compose up` command.

---

## Tech Stack

- **React 19** + **TypeScript** — component framework
- **Vite** — build tooling (chosen over Next.js; see Architecture Decisions)
- **Tailwind CSS v4** — utility-first styling
- **CVA + clsx + tailwind-merge** — variant-based component API
- **Lucide React** — icon set
- **Nginx** — static file serving in production container

---

## Quick Start

### Option 1: Docker (recommended)

Requires [Docker Desktop](https://www.docker.com/products/docker-desktop/).

```bash
docker-compose up --build
```

or 

```bash
docker compose up -d      
```

App is available at [http://localhost:3000](http://localhost:3000).

To stop:

```bash
docker-compose down
```

### Option 2: Local Development

Requires Node.js 18+.

```bash
npm install
npm run dev
```

App is available at [http://localhost:5173](http://localhost:5173).

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── components/                     # Shared across all pages
│   ├── ui/
│   │   └── button.tsx              # Reusable Button with CVA variants
│   └── coming-soon.tsx             # Shared placeholder for unbuilt pages
├── pages/
│   ├── homepage/                   # Home page — fully implemented
│   │   ├── header.tsx              # Persistent site header (Link + active state)
│   │   ├── footer.tsx              # Persistent site footer
│   │   ├── hero.tsx
│   │   ├── challenges.tsx
│   │   ├── intro.tsx
│   │   ├── foundation.tsx
│   │   ├── governance-layers.tsx
│   │   ├── customer-stories.tsx
│   │   ├── services.tsx
│   │   └── index.tsx               # Assembles all home sections
│   ├── product/index.tsx           # Placeholder → /product
│   ├── solution/index.tsx          # Placeholder → /solution
│   ├── resources/index.tsx         # Placeholder → /resources
│   ├── sign-in/index.tsx           # Placeholder → /sign-in
│   └── sign-up/index.tsx           # Placeholder → /sign-up
├── lib/
│   └── utils.ts                    # cn() helper (clsx + tailwind-merge)
├── App.tsx                         # BrowserRouter + Routes + shared layout
└── index.css
```

**Adding a new page is a single addition:** create `src/pages/<name>/index.tsx`, export your page component, and add a `<Route>` in `App.tsx`. Non-implemented routes automatically show the `<ComingSoon>` placeholder.

One component per file. All static data (arrays, config objects) is hoisted to module level to avoid allocations on every render.

---

## Architecture Decisions

**Vite instead of Next.js**
The assignment is a homepage — no server-side data fetching and no API layer needed. Next.js would introduce SSR/RSC complexity for no practical benefit here. Vite gives fast HMR, minimal config, and an optimized static build that is straightforwardly served by Nginx.

**Page-based routing with `react-router-dom`**
The project is structured around a `src/pages/` directory where each route lives in its own folder (`homepage/`, `product/`, `solution/`, etc.). The `Header` and `Footer` are rendered once in `App.tsx` as persistent layout — all routes share them. Unimplemented routes render a shared `<ComingSoon>` component automatically. Adding a new page means creating one folder with an `index.tsx` and one `<Route>` entry — no other files need to change.

**Tailwind CSS + CVA**
Tailwind accelerates UI implementation and keeps styles co-located with components. CVA (`class-variance-authority`) is used for the Button component to define explicit variants without boolean prop proliferation — aligned with the Vercel composition patterns guideline.

**No backend / mock API**
The homepage is entirely static content. A backend would add operational overhead without demonstrating anything meaningful for this scope. The Docker setup serves the compiled static assets directly via Nginx, which is the appropriate production pattern for a static marketing page.

**Component data separation**
All list data (challenge cards, governance tabs, footer links, company logos, testimonials) is defined as typed constant arrays at module scope, keeping render functions clean and the data easy to update independently.

---

## Assumptions

These are design decisions made where the reference was ambiguous or assets were not provided:

- **Company logos** — not supplied in the design assets. Logos were sourced online and edited in Photopea to match the style and background of the design reference.
- **Video section** — the Intro section shows a video thumbnail with a play button but no video URL was provided. The play button is implemented as an accessible interactive element (keyboard + click) ready to be wired to a modal or video player.
- **"Book a Demo" CTA** — appears in multiple sections but has no form, modal, or destination URL in scope. Rendered as a styled button placeholder.
- **Nav link destinations** — Product, Solution, Resources, Sign In, and Sign Up were shown in the header but had no corresponding pages in the design. Implemented as real routes with on-brand `<ComingSoon>` placeholder pages rather than dead `href="#"` links.
- **Testimonial content** — customer names, companies, and quotes appear to be representative/placeholder copy in the design. Kept as-is with Unsplash images for visual fidelity.
- **Color values and gradient stops** — exact hex values and gradient parameters were inferred by visually matching the design reference, as no design tokens or Figma file were provided.
- **Typography** — Inter (Google Fonts) was inferred as the typeface from the design; no font specification was provided.

---

## Tradeoffs

- **No animations library** — all motion (carousel, spotlights, pulse) is implemented in CSS to avoid bundle weight. A library like Framer Motion would add ~50 KB for diminishing returns on a static page.
- **Placeholder pages** — nav links (`/product`, `/solution`, `/resources`, `/sign-in`, `/sign-up`) are real routes that render a `<ComingSoon>` page. Footer sub-links remain `href="#"` until those sections are built out.
- **Testimonial images from Unsplash** — used for layout fidelity; real customer images would replace these.
- **No i18n** — out of scope for this assignment.
- **No test suite** — not required by the challenge. Next step would be Vitest + Testing Library for components and Playwright for end-to-end flows.

---

## AI Tools Used

**V0 (Vercel)** — Used to translate design reference sections into initial TSX markup. Each section of the design was cropped and submitted separately to improve accuracy.

**Cursor / Antigravity** — Used for implementation, iteration, and lint-driven fixes. The AI was given explicit rules guardrails:

- `vercel-react-best-practices` — performance patterns (no barrel imports, lazy loading, hoisted static data)
- `vercel-composition-patterns` — no boolean prop proliferation, explicit variants, no forwardRef
- `web-design-guidelines` — semantic HTML, ARIA attributes, OG meta tags

All AI-generated output was reviewed, linted (`npm run lint`), and visually inspected against the design reference before acceptance. Manual additions included the spotlight effect, logo carousel animation, and responsive QA passes.

---

## Linting

```bash
npm run lint
```

ESLint is configured with `typescript-eslint`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh`.
