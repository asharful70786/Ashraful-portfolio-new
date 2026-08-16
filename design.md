# design.md — Ashraful Portfolio Hero System

> Reference this file for hero-section decisions on this project. The current implementation is a cinematic, full-bleed portrait hero with an overlaid header, editorial brand copy, a transparent inquiry surface, and a focused mobile chat takeover. Stack: Next.js App Router + plain JavaScript (`.jsx` / `.js`) + CSS Modules. Keep the UI minimal, premium, and image-led.

---

## 1. Design Source

The hero is built around a personal brand portrait and a lightweight assistant-style chat prompt. The visual direction is:

- cinematic
- minimal
- editorial
- personal
- premium but not flashy

The portrait spans the complete hero frame. Brand copy sits over the lower-left of the image, while the inquiry interface occupies a transparent right-side column. On screens up to `1040px`, the interaction becomes the primary focus once the user starts typing.

---

## 2. Core Hero Structure

### Desktop

- Near-full-viewport hero inset `12px` from the page, with a subtle border and `14px` corner radius on a plain-white page.
- The portrait fills the entire frame and remains the dominant visual layer.
- Lower-left content includes the availability cue, oversized “ashraful” title, “digital studio” label, and one short supporting sentence.
- The transparent right column contains the inquiry prompt, conversation history, composer, and desktop scroll cue.
- The absolute header overlays the image and uses a thin white bottom divider.
- Dark image treatments improve text contrast without creating separate opaque content panels.

### Tablet and Mobile

- The outer hero margin, border, and radius are removed so the portrait reaches the viewport edges.
- The portrait remains the full-screen background, with the title and description visible before interaction.
- The navigation links and desktop scroll cue are hidden; the brand mark and contact CTA remain.
- The chat composer sits near the bottom of the portrait.
- Once the user types, the header and marketing copy are hidden and the chat becomes a fixed full-screen layer.
- The active chat stays transparent with background blur, preserving the portrait beneath it.
- A circular close control appears at the top-right and resets the draft without refreshing the page.

---

## 3. Brand Tokens and Surface Rules

Use the existing project tokens and CSS variables already defined in the app. Keep the hero aligned to these rules:

- Primary palette: deep green, plain white, and muted gold accents.
- Use plain white for thin rules, borders, and dividers.
- Keep gold as an accent, not a large fill.
- Avoid heavy colored panels behind the chat composer on mobile.
- Preserve transparency in the chat layer whenever the user is interacting.

### Recommended surface behavior

- Hero frame: dark, softly bordered, image-led.
- Header divider: a thin white line that reads as a section break, not a hard rule.
- Chat surface: glassy/transparent, with blur only when needed for readability.
- Mobile takeover: transparent overlay, not a solid block.

### Corner and button shape system

- Use restrained rounded rectangles rather than pill-shaped primary controls.
- The “Start a project” header CTA uses a `5px` border radius on desktop and mobile.
- The desktop assistant prompt uses the same `5px` radius so its geometry matches the CTA.
- Keep the hero frame softer and larger at `14px`; it is a container, not a control.
- The mobile composer may use `12px` because it is a wider floating surface.
- Reserve fully circular radii for status dots and round icon controls such as the mobile close button.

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

- Use `public/logo/blue-logo-transparent.png` as the navbar logo without a separate text monogram.
- Keep navigation minimal: About, Services, Work, and Pricing on desktop; hide it at narrower breakpoints.
- Keep the header divider thin and white.
- Avoid heavy borders or bright white lines.
- Keep the “Start a project” CTA as a plain-white rounded rectangle with a `5px` radius, dark text, and northeast arrow.
- The CTA is `42px` tall on desktop and `38px` tall at the responsive breakpoint.
- On hover and keyboard focus, brighten the surface, add a muted-gold border, and lift it by `2px`.

### Hero image

- Use the existing portrait image as the hero’s visual anchor.
- The image should remain visible on all breakpoints.
- Do not obscure the subject with opaque overlays unless required for readability.

### Chat interaction

- Default desktop state: a compact glass prompt with a `5px` radius plus the composer.
- Active state: messages appear above the composer.
- Mobile active state: full chat takeover with a close button.
- The close button resets the draft and collapses the takeover without a full page refresh.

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
- Do not turn the header CTA or desktop prompt into pills; keep both at `5px`.

---

## 9. Locked Hero Decisions

- Keep the portrait visible beneath the blurred mobile chat takeover.
- Hide the header and hero copy as soon as the chat becomes active.
- Keep the hero image, chat layer, and copy visually unified as one scene.
- Use `5px` corners for the header CTA and desktop assistant prompt.
