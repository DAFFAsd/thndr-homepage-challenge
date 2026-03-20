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
├── components/
│   ├── ui/
│   │   └── button.tsx          # Reusable Button with CVA variants
│   ├── header.tsx
│   ├── hero.tsx
│   ├── challenges.tsx
│   ├── intro.tsx
│   ├── foundation.tsx
│   ├── governance-layers.tsx
│   ├── customer-stories.tsx
│   ├── services.tsx
│   └── footer.tsx
├── lib/
│   └── utils.ts                # cn() helper (clsx + tailwind-merge)
├── App.tsx
└── index.css
```

One component per file. All static data (arrays, config objects) is hoisted to module level to avoid allocations on every render.

---

## Architecture Decisions

**Vite instead of Next.js**
The assignment is a homepage — no server-side data fetching, no routing, no API layer. Next.js would introduce SSR/RSC complexity for no practical benefit here. Vite gives fast HMR, minimal config, and an optimized static build that is straightforwardly served by Nginx.

**Tailwind CSS + CVA**
Tailwind accelerates UI implementation and keeps styles co-located with components. CVA (`class-variance-authority`) is used for the Button component to define explicit variants without boolean prop proliferation — aligned with the Vercel composition patterns guideline.

**No backend / mock API**
The homepage is entirely static content. A backend would add operational overhead without demonstrating anything meaningful for this scope. The Docker setup serves the compiled static assets directly via Nginx, which is the appropriate production pattern for a static marketing page.

**Component data separation**
All list data (challenge cards, governance tabs, footer links, company logos, testimonials) is defined as typed constant arrays at module scope, keeping render functions clean and the data easy to update independently.

---

## Tradeoffs

- **No animations library** — all motion (carousel, spotlights, pulse) is implemented in CSS to avoid bundle weight. A library like Framer Motion would add ~50 KB for diminishing returns on a static page.
- **Placeholder links** — nav and footer links use `href="#"` since no routing or separate pages exist in scope.
- **Testimonial images from Unsplash** — used for layout fidelity; real customer images would replace these.
- **No i18n** — out of scope for this assignment.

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
