# Project memory

## Product intent & audience

- Restaurant website for "Krakatoa" — modern, production-ready, responsive.
- Mobile-first experience optimized for in-venue QR scanning and home delivery.
- Audience: diners ordering from phones at the table or for delivery.

## Brand personality & voice

- Bold, modern, energetic restaurant brand.
- Spanish-language primary interface (user communicates in Spanish; UI copy in Spanish).

## Visual design & UX direction

- Color scheme: orange and black.
- Mobile menu: two-column grid with compact cards (target 4–6 products visible per screen on phones).
- Card content must remain legible: product name, price, and "agregar" (add) button stay visible.
- Avoid overly tall or padded cards on mobile; condense without shrinking primary actions.
- Icons from lucide-react; import project modules via `@/` path alias.

## Decisions, constraints & rationale

- Dual ordering system:
  - Table ordering via QR scan → order sent through WhatsApp.
  - Home delivery with customer details form.
- Shopping cart shared across both flows.
- Mobile density: cards compacted to show more products per viewport while preserving two-column layout and key affordances.
- Framework stack fixed: Vite + React + Tailwind; no extra UI packages.

## Open questions & assumptions

- Desktop menu grid density not yet specified (mobile prioritized).
- Exact number of products per category and category ordering not confirmed.
- WhatsApp ordering message format and phone number configuration details not yet provided.
- Delivery customer detail fields (name, address, phone, notes) assumed standard but not finalized.
- Payment integration not mentioned; assumed out of scope.