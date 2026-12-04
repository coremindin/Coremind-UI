# Project memory

## Product intent & audience

- Marketing website for "CoreMind AI Engineering" — the user's AI company; lead-generation focused single-page experience.
- Reference templates (ValueCoders, Pixel Web Solutions AI development landing pages) indicate a classic AI development agency style: hero pitch, services/solutions, proof of work, FAQ, contact CTA.
- Target audience: prospective clients searching for AI development services (B2B).

## Brand personality & voice

- Premium, confident, engineering-credible; "dream company" framing suggests aspirational polish.
- Authoritative `.bolt/prompt` exists (production-quality, non-cookie-cutter designs; JSX + Tailwind + lucide-react only; `@/` alias) — follow it without restating details here.

## Visual design & UX direction

- Dark editorial aesthetic: dark navy base with teal "signal" accents and gold highlights; uses supplied CoreMind logo/artwork in hero.
- Single-page scroll with anchored sections: hero → solutions (tabbed, interactive content switching) → approach → work showcase → principles → FAQ (accordion) → contact.
- Lead-focused flow: prominent CTAs; contact form with inline success confirmation state.
- Responsive desktop + mobile layouts, including mobile navigation menu.
- Smooth hover states, subtle animations, polished interactions.

## Decisions, constraints & rationale

- Framework: Vite + React with Tailwind and lucide-react (per `.bolt/prompt`); avoid extra UI/icon packages.
- Built as a blank-starter one-page site rather than multi-page, prioritizing a conversion path.
- Implemented interactive components natively (tabs, accordion, mobile menu, form confirmation) to avoid dependency additions.
- Build, TypeScript, and lint checks passing.

## Open questions & assumptions

- Company name "CoreMind AI Engineering" inferred from supplied artwork — confirm official branding and tagline.
- No real copy, case studies, testimonials, or team info supplied yet; placeholder/showcase content in place.
- Contact form has no backend; success state is client-side only.
- Hosting/domain, SEO details, analytics, and multi-page expansion (blog, careers, individual service pages) undecided.