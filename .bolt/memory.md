# Project memory

## Product intent & audience

- Digital agency site ("Agency AI" evolution) in Spanish, targeting businesses seeking: e-commerce, professional websites, digital platforms, digital marketing, branding, business automation, AI integration, social media management, and digital transformation consulting.
- Goal: evolve the existing site without redesigning — update commercial copy and add advanced functionality on top of the original visual identity.
- Must not invent certifications, clients, results, or partnerships; testimonials only if real ones are provided.

## Brand personality & voice

- Professional, innovative, trustworthy, technologically capable.
- Commercial Spanish copy; canonical messaging chosen: hero "Transformamos ideas en experiencias digitales que impulsan negocios." with CTAs "Explorar servicios" / "Solicitar propuesta".

## Visual design & UX direction

- React + Tailwind CSS (Vite), original design is immutable: colors, gradients, typography, spacing, layout, images, hover effects, transitions, responsive behavior, and animations (including original GSAP/Framer Motion effects, custom cursor, light/dark mode) must be preserved.
- New components must blend seamlessly: service cards with expandable descriptions (keeping original shine/glow effect), multipstep quote form (services → budget → details → summary), portfolio filters + project detail views, FAQ accordions grouped by category, floating WhatsApp button, scroll progress bar, 4-step process section, smooth scrolling, scroll-reveal animations, microinteractions, page transitions.
- Canva embed section driven by centralized config; hidden until real embed links are provided; never invent links.
- Accessibility, SEO metadata in Spanish, lazy-loaded images, clean console.

## Decisions, constraints & rationale

- Strict "no redesign" rule: only text content + additive features; original routes and StackBlitz compatibility must keep working (`npm run dev`/`build` verified).
- Existing libs preferred over new installs (React, TypeScript if present, Framer Motion, GSAP, ScrollTrigger, Lenis, Lucide Icons).
- Centralized config/data file holds agency name, contact info, WhatsApp number, services, portfolio, FAQs, Canva links — user must supply real values; current ones are placeholders pending replacement.
- Quote requests and contact/newsletter messages persist to a private write-only database table (no public read access).
- Pre-existing linter errors on `motion` JSX usage were left as-is (not introduced by the evolution).

## Open questions & assumptions

- Real agency name, email, phone, WhatsApp number, and Canva embed links not yet provided.
- No real testimonials available yet.
- Assumed build errors must be resolved before delivery; user may request further copy or data updates once real info is supplied.