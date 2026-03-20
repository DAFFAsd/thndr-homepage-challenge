<div align="center">

# ⚡ Thndr AI — Homepage

A production-style implementation of the **Thndr AI** homepage.  
Fully containerized and runnable with a single command.

<br />

[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Nginx](https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white)](https://nginx.org/)

</div>

---

## Tech Stack

| Category | Technology | Purpose |
|---|---|---|
| **Framework** | React 19 + TypeScript | Component model & type safety |
| **Build Tool** | Vite | Fast HMR & optimized static builds |
| **Styling** | Tailwind CSS v4 | Utility-first styling |
| **Component API** | CVA + clsx + tailwind-merge | Variant-based props without boolean proliferation |
| **Icons** | Lucide React | Consistent icon set |
| **Routing** | React Router DOM | Client-side page routing |
| **Server** | Nginx | Static file serving in production |

---

## Quick Start

### Option 1 — Docker (recommended)

> Requires [Docker Desktop](https://www.docker.com/products/docker-desktop/)

```bash
docker-compose up --build
```

Or in detached mode:

```bash
docker compose up -d
```

Open **http://localhost:3000** — then to stop:

```bash
docker-compose down
```

### Option 2 — Local Development

> Requires Node.js 18+

```bash
npm install
npm run dev
```

Open **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── components/                     # Shared UI primitives
│   ├── ui/
│   │   └── button.tsx              # Reusable Button with CVA variants
│   └── coming-soon.tsx             # Shared placeholder for unbuilt pages
├── pages/
│   ├── homepage/                   # ✅ Fully implemented
│   │   ├── header.tsx              # Persistent site header (links + active state)
│   │   ├── footer.tsx              # Persistent site footer
│   │   ├── hero.tsx
│   │   ├── challenges.tsx
│   │   ├── intro.tsx
│   │   ├── foundation.tsx
│   │   ├── governance-layers.tsx
│   │   ├── customer-stories.tsx
│   │   ├── services.tsx
│   │   └── index.tsx               # Assembles all home sections
│   ├── product/index.tsx           # 🚧 Placeholder → /product
│   ├── solution/index.tsx          # 🚧 Placeholder → /solution
│   ├── resources/index.tsx         # 🚧 Placeholder → /resources
│   ├── sign-in/index.tsx           # 🚧 Placeholder → /sign-in
│   └── sign-up/index.tsx           # 🚧 Placeholder → /sign-up
├── lib/
│   └── utils.ts                    # cn() helper (clsx + tailwind-merge)
├── App.tsx                         # BrowserRouter + Routes + shared layout
└── index.css
```

> **Adding a new page is a single operation:** create `src/pages/<name>/index.tsx`, export your page component, and add one `<Route>` in `App.tsx`. Non-implemented routes automatically show the `<ComingSoon>` placeholder.

---

## Architecture Decisions

<details>
<summary><strong>Vite instead of Next.js</strong></summary>
<br />
The assignment is a homepage — no server-side data fetching and no API layer needed. Next.js would introduce SSR/RSC complexity for no practical benefit here. Vite gives fast HMR, minimal config, and an optimized static build that is straightforwardly served by Nginx.
</details>

<details>
<summary><strong>Page-based routing with <code>react-router-dom</code></strong></summary>
<br />
Each route lives in its own folder under <code>src/pages/</code>. The <code>Header</code> and <code>Footer</code> are rendered once in <code>App.tsx</code> as a persistent layout — all routes share them. Unimplemented routes render a shared <code>&lt;ComingSoon&gt;</code> component automatically. Adding a new page means creating one folder with an <code>index.tsx</code> and one <code>&lt;Route&gt;</code> entry — no other files need to change.
</details>

<details>
<summary><strong>Tailwind CSS + CVA</strong></summary>
<br />
Tailwind accelerates UI implementation and keeps styles co-located with components. CVA (<code>class-variance-authority</code>) is used for the Button component to define explicit variants without boolean prop proliferation — aligned with the Vercel composition patterns guideline.
</details>

<details>
<summary><strong>No backend / mock API</strong></summary>
<br />
The homepage is entirely static content. A backend would add operational overhead without demonstrating anything meaningful for this scope. The Docker setup serves the compiled static assets directly via Nginx, which is the appropriate production pattern for a static marketing page.
</details>

<details>
<summary><strong>Component data separation</strong></summary>
<br />
All list data (challenge cards, governance tabs, footer links, company logos, testimonials) is defined as typed constant arrays at module scope, keeping render functions clean and the data easy to update independently.
</details>

---

## Assumptions

Where the reference design was ambiguous or assets were missing, the following decisions were made:

- **Company logos** — not supplied in the design assets. Logos were sourced online and edited in Photopea to match the style and background of the design reference.
- **Video section** — the Intro section shows a video thumbnail with a play button but no video URL was provided. The play button is implemented as an accessible interactive element (keyboard + click) ready to be wired to a modal or video player.
- **"Book a Demo" CTA** — appears in multiple sections but has no form, modal, or destination URL in scope. Rendered as a styled button placeholder.
- **Nav link destinations** — Product, Solution, Resources, Sign In, and Sign Up were shown in the header but had no corresponding pages in the design. Implemented as real routes with on-brand `<ComingSoon>` placeholder pages rather than dead `href="#"` links.
- **Testimonial content** — customer names, companies, and quotes appear to be representative/placeholder copy in the design. Kept as-is with Unsplash images for visual fidelity.
- **Color values and gradient stops** — exact hex values and gradient parameters were inferred by visually matching the design reference, as no design tokens or Figma file were provided.
- **Typography** — Inter (Google Fonts) was inferred as the typeface from the design; no font specification was provided.

---

## Tradeoffs

| Decision | Rationale |
|---|---|
| No animations library | All motion (carousel, spotlights, pulse) is pure CSS to avoid bundle weight. Framer Motion would add ~50 KB for diminishing returns on a static page. |
| Placeholder nav pages | `/product`, `/solution`, etc. are real routes rendering `<ComingSoon>` — footer sub-links remain `href="#"` until those sections are built. |
| Unsplash testimonial images | Used for layout fidelity; real customer images would replace these in production. |
| No i18n | Out of scope for this assignment. |
| No test suite | Not required by the challenge. Next step: Vitest + Testing Library for components, Playwright for end-to-end flows. |

---

## AI Tools Used

**[V0 (Vercel)](https://v0.dev/)** — Used to translate design reference sections into initial TSX markup. Each section of the design was cropped and submitted separately to improve accuracy.

**[Cursor](https://cursor.com/)** — Used for implementation, iteration, and lint-driven fixes. The AI was given explicit rule guardrails:

| Rule | Scope |
|---|---|
| `vercel-react-best-practices` | Performance patterns: no barrel imports, lazy loading, hoisted static data |
| `vercel-composition-patterns` | No boolean prop proliferation, explicit variants, no `forwardRef` |
| `web-design-guidelines` | Semantic HTML, ARIA attributes, OG meta tags |

All AI-generated output was reviewed, linted (`npm run lint`), and visually inspected against the design reference before acceptance. Manual additions included the spotlight effect, logo carousel animation, and responsive QA passes.

---

## Linting

```bash
npm run lint
```

ESLint is configured with `typescript-eslint`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh`.
