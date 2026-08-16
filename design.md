# design.md — Ashraful Portfolio Hero System

> Reference this file for hero-section decisions on this project. The current implementation is a cinematic personal portfolio hero with a split-screen feel, a transparent chat surface, and a strong mobile takeover state. Stack: Next.js App Router + plain JavaScript (`.jsx` / `.js`) + CSS modules. Keep the UI minimal, premium, and image-led.

---

## 1. Design Source

The hero is built around a personal brand portrait and a lightweight assistant-style chat prompt. The visual direction is:

- cinematic
- minimal
- editorial
- personal
- premium but not flashy

The left side carries identity and message. The right side carries the interaction surface. On mobile and tablet, the interaction becomes the primary focus once the user starts typing.

---

## 2. Core Hero Structure

### Desktop

- Full-width framed hero with a soft off-white outer border and rounded corners.
- Left side: portrait image, brand title, short descriptive line, and availability cue.
- Right side: transparent chat panel with a small intro, the chat history, and a composer pinned near the lower area.
- A thin off-white divider line separates the header from the hero body.
- The visual treatment stays inside the hero image; no extra solid background blocks should interrupt the composition.

### Tablet and Mobile

- The hero collapses into a stacked layout.
- The portrait remains the main background, with the title and description still visible before interaction.
- The chat input appears directly after the short description.
- Once the user types, the full chat interface takes over the screen and the title/description fade away.
- The chat overlay stays transparent so the portrait remains visible behind it.
- A close button appears at the top-right of the chat overlay so the user can collapse it without refreshing the page.

---

## 3. Brand Tokens and Surface Rules

Use the existing project tokens and CSS variables already defined in the app. Keep the hero aligned to these rules:

- Primary palette: deep green, warm white, and muted gold accents.
- Use off-white rather than pure white for thin rules and dividers.
- Keep gold as an accent, not a large fill.
- Avoid heavy colored panels behind the chat composer on mobile.
- Preserve transparency in the chat layer whenever the user is interacting.

### Recommended surface behavior

- Hero frame: dark, softly bordered, image-led.
- Header divider: a thin off-white line that reads as a section break, not a hard rule.
- Chat surface: glassy/transparent, with blur only when needed for readability.
- Mobile takeover: transparent overlay, not a solid block.

---

## 4. Hero Content Rules

### Left side

- One large H1 only.
- One short supporting line only.
- One availability cue, small and understated.
- Keep copy concise and direct.

### Right side

- Treat the chat as a UI interaction, not a real model.
- The initial state should read like an assistant prompt.
- When the user types, show a simple system reply such as: “This feature will be enabled soon.”
- Keep the chat log visually clean and minimal.

### Messaging tone

- Friendly
- Direct
- Short
- No filler

---

## 5. Responsive Behavior

### Desktop

- Split layout should feel balanced, with the portrait taking most of the visual weight.
- The chat panel should feel embedded into the same scene rather than detached.
- Horizontal and vertical separators should remain subtle.

### Tablet

- The layout may compress, but the hero should still feel like one unified section.
- The chat composer must remain reachable without awkward spacing or duplicate sections.

### Mobile

- Avoid making the page feel like two separate blocks.
- The chat input belongs immediately after the description.
- Once typing starts, collapse the marketing copy and let the chat interface take over.
- Do not add extra background panels or decorative blocks behind the input.
- The portrait must remain visible behind the interaction layer.

---

## 6. Component Behavior Notes

### Header

- Use the brand mark already in `public/`.
- Keep navigation minimal.
- Keep the header divider thin and off-white.
- Avoid heavy borders or bright white lines.

### Hero image

- Use the existing portrait image as the hero’s visual anchor.
- The image should remain visible on all breakpoints.
- Do not obscure the subject with opaque overlays unless required for readability.

### Chat interaction

- Default state: short prompt plus composer.
- Active state: messages appear above the composer.
- Mobile active state: full chat takeover with a close button.
- The close button should reset the chat experience without a full page refresh.

---

## 7. Interaction Principles

1. Keep the interface calm and premium.
2. Prefer transparency over heavy panels.
3. Make the hero feel like one scene, not two unrelated sections.
4. Animate lightly and only where it improves clarity.
5. Preserve the portrait and brand presence on every breakpoint.
6. The interaction should feel immediate, but still clearly “coming soon.”

---

## 8. Implementation Guardrails

- Do not add unnecessary colors, gradients, or decorative shapes.
- Do not introduce additional callouts that compete with the hero headline.
- Do not turn the chat area into a full product mockup.
- Do not reintroduce duplicated labels or extra “assistant” branding.
- Do not hide the portrait behind an opaque mobile background.
- Keep the divider and frame details subtle and refined.

---

## 9. Open Questions

- [ ] Should the mobile chat takeover also dim the hero image slightly, or keep it fully visible?
- [ ] Should the hero copy stay fixed in place while the chat expands, or fully fade out immediately?
- [ ] Do we want to document exact spacing tokens for the hero once the final polish is locked?

