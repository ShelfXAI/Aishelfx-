# Connect AIShelfX to Sender

The current page is **not collecting registrations**. It contains only an inactive visual mockup and a preview-only confirmation screen; neither saves or transmits visitor details. No Sender account, embed, mailing list, or email automation has been connected from this project.

To activate early access:

1. In your Sender account, create or select the subscriber list and generate Sender's **native website subscription form / embed code** for it.
2. Review the form's required fields so it collects full name and email. Confirm any consent language, welcome message, and launch-update sequence directly in Sender.
3. Open `index.html` and locate the comment beginning `SENDER EMBED SLOT` within the `registration-card` section.
4. Replace the entire `sender-placeholder` block (the `<div id="sender-placeholder"> ... </div>`) with Sender's exact embed snippet. Keep the snippet and its script exactly as Sender provides it; do not invent an endpoint or replace it with a simulated form.
5. Preview the page and test a real opt-in. Verify the subscriber appears in the intended Sender list and any confirmation flow behaves as configured in Sender before announcing that registration is live.

The fixed launch countdown is independent of this integration. The "Preview success screen" control below the slot is a design preview only; it submits nothing. Once the Sender form is installed, customize its own confirmation state in Sender or adapt this page's preview design to Sender's documented success/redirect options.
