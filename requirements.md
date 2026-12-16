# Product requirements — AIShelfX launch countdown

## Experience

- Create a polished, premium, responsive AIShelfX launch landing page for desktop and mobile.
- Use a futuristic dark theme, electric-violet accents, and tasteful glassmorphism.
- Include a professional launch announcement.
- Show a fixed 30-day launch countdown with days, hours, minutes, and seconds. The target is one hard-coded timestamp shared by every visitor; it must not reset per visit, be stored per visitor, or depend on registration.
- Include a full-name and email form design for early access, a beautiful success-screen design, and a subscriber-list path compatible with Sender's native website form or no-code integration.

## Integration and truthfulness constraints

- No application API endpoints, API keys, database, or custom backend email automation.
- Until the owner has configured Sender and inserted the official Sender embed, registrations are unavailable. The form area must say so plainly; a visual placeholder must not accept or claim to submit personal data.
- The success-screen design may be previewed, but it must be marked as a design preview and must never claim that someone registered.
- The native Sender embed is the future live registration integration; document a clear replacement location without inventing embed code or claiming a connection.
- The countdown remains fully functional independent of Sender.

## Responsive/accessibility

- Adapt layout and controls for mobile and desktop.
- Use semantic structure, keyboard-operable controls, accessible labels and status copy, visible focus, sufficient contrast, and reduced-motion support.

## Acceptance checks

- The launch target remains fixed and produces an exact 30-day interval at its start instant; remaining time clamps to zero after launch.
- No server-side route accepts submissions; the static server serves files only.
- The inactive form and preview-only success state do not imply a Sender connection or successful registration.
