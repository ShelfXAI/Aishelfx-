# AIShelfX launch site — architecture and design

## Product shape

A single-route, responsive, static website. The launch clock is a browser-only calculation against a hard-coded shared launch timestamp; it has no relation to registration or visitor state. There is no application API, database, server-side email delivery, or custom automation. A minimal Node static-file server exists solely for previewing the files. Early access is an explicitly inactive design placeholder until the owner replaces the marked Sender slot with the official Sender website-form embed. The success screen is an opt-in visual preview, never a submission result.

## Design direction

- **Design movement:** Editorial sci-fi with quiet luxury, drawing on observatory instruments and premium software launch pages rather than a generic neon dashboard.
- **Core principles:** Restraint before spectacle; strong editorial hierarchy; generous negative space; every luminous detail signals a meaningful moment.
- **Color philosophy:** A near-black plum canvas gives the violet light a sense of depth. Electric violet owns the brand; icy lavender and muted lilac provide contrast without flattening the night-sky atmosphere.
- **Layout paradigm:** Asymmetric editorial hero with a sculptural orbital product vignette; a broad, framed countdown strip; then full-width alternating narrative and access panels. On narrow screens the composition becomes a calm, single-column reading flow.
- **Signature elements:** (1) A luminous, orbital diamond mark; (2) a restrained field of tiny star points and fine radial lines; (3) thin violet edge-lighting around glass panels.
- **Interaction philosophy:** Controls are clear and quiet. No fake submission, false success, or reset-on-refresh countdown; the preview-only confirmation is deliberately identified as a design preview.
- **Animation:** Slow orbital drift and soft light breathing on the decorative hero art; short, subtle hover/entry transitions; one-second countdown updates; all nonessential movement is removed for `prefers-reduced-motion`.
- **Typography:** Space Grotesk for display and interface headings; DM Sans for body copy; a compact monospace face for timer labels and technical eyebrow text. System fallbacks keep the page legible if remote fonts are unavailable.
- **Brand essence:** A considered new home for the AI toolkit, introduced with a focused, launch-first experience. Personality: precise, optimistic, quietly audacious.
- **Brand voice:** Confident and editorial, never breathless. Example lines: “Your AI world. Within reach.” “A new chapter is taking shape.”
- **Wordmark & logo:** Custom orbital-diamond monogram paired with a tracked AISHELF wordmark and a violet X terminal accent.
- **Signature brand color:** Electric violet `#9b72ff`.

## Project structure

- `index.html`: Single-page semantic structure, metadata, and Sender embed marker.
- `styles.css`: Responsive visual system, custom art direction, motion and reduced-motion treatment.
- `src/countdown.mjs`: Pure countdown calculation with a fixed launch timestamp.
- `app.js`: DOM enhancement, countdown rendering, mobile navigation and clearly labeled confirmation-screen preview.
- `server.mjs`: Static-file-only development server; no API routes.
- `public/manus-routes.json`: Required page-route manifest.
- `tests/countdown.test.mjs`: Persistent tests for the fixed 30-day target and expired-state behavior.
- `SENDER_SETUP.md`: Exact integration boundary and paste-in instructions for the user's native Sender form.

## Runtime

The app runs on port 3000 with `node server.mjs`, using only the Node standard library. Sender remains a direct browser integration supplied and configured by the site owner; no keys or project-side service are needed.

## Static export

`node scripts/build.mjs` produces a dependency-free `dist/` directory for static hosting. It copies only the page, styles, browser modules, brand icon, favicon, and public route manifest. The managed Webdev build configuration points at this output; saving a checkpoint does not publish it.
