# Cinematic Portfolio Hero Design

## Scope

Build only the homepage hero. Later portfolio sections remain unchanged until the user supplies the next step.

## Visual Direction

The hero adapts the supplied Sonido reference into Ashraful Momin's personal brand rather than copying its content. It uses a near-full-viewport framed composition with a cinematic portrait field on the left and a restrained inquiry interface on the right.

- Use `public/IMG/ASHRFAUL.png` as the primary portrait.
- Preserve Ashraful's face when cropping the portrait into a wide desktop composition.
- Apply a controlled dark overlay so foreground copy remains readable while the portrait's colorful setting stays visible.
- Use a desktop split of approximately 68% portrait/content and 32% chat.
- Keep corners restrained and the overall surface minimal.
- Use the established forest-green, plain-white, ink, and structural-gold brand palette.

## Header

Place a lightweight transparent navigation layer across the top of the hero. It contains compact personal branding, anchor navigation, and one contact CTA. The header should remain visually secondary to the portrait and hero statement.

## Hero Copy

Place an oversized `Ashraful` heading near the lower-left of the portrait field. A short, one-line service proposition appears directly beneath it. Copy should remain concise and outcome-focused.

Until the user supplies final wording, use:

- Heading: `Ashraful`
- Description: `I design and build websites that turn attention into business.`

## Inquiry Chat

The right panel presents a minimal ChatGPT-inspired inquiry experience without model controls, sidebars, or unrelated interface chrome.

- Show a compact title and short prompt.
- Keep the conversation area visually quiet until the visitor sends a message.
- Provide a multiline text input and send button.
- Submit on the send button or Enter; Shift+Enter creates a new line.
- After submission, clear the composer and append the visitor's message as a right-aligned bubble.
- Append the automated response `This feature will be enabled soon.` as a left-aligned message after a short delay.
- Preserve earlier messages during the current browser session.
- Ignore empty submissions and disable sending while the input is empty.
- Announce new responses to assistive technology with an appropriate live region.

No API, AI model, database, authentication, or message persistence is included in this phase.

## Component Boundaries

- `app/page.js`: homepage composition and approved hero copy.
- `components/site-header.jsx`: semantic navigation and contact CTA.
- `components/inquiry-chat.jsx`: client-side composer and local conversation state.
- `components/hero-section.jsx`: portrait, copy, decorative layout, and chat placement.
- `app/globals.css`: brand tokens, responsive layout, motion, and visual treatment.

Each exported component or function receives JSDoc. Components remain functional and use named exports, except the required default export in `app/page.js`.

## Responsive Behavior

- Desktop: framed near-full-viewport split composition.
- Tablet: maintain two columns while reducing the oversized heading and navigation density.
- Mobile: stack the portrait/copy first and the chat below; collapse navigation links while keeping the primary CTA available.
- Keep touch targets at least 44px and ensure the input remains usable with the on-screen keyboard.

## Accessibility and Motion

- Use semantic `header`, `nav`, `main`, `section`, and form controls.
- Provide meaningful portrait alternative text.
- Maintain sufficient text contrast over the image.
- Include visible keyboard focus states.
- Respect `prefers-reduced-motion` for entrance and response animations.

## Verification

- Run ESLint and the production build.
- Verify submit-by-button, submit-by-Enter, Shift+Enter, empty input, repeated messages, and the automated reply.
- Check desktop and mobile layouts for portrait crop, text readability, overflow, and usable controls.
