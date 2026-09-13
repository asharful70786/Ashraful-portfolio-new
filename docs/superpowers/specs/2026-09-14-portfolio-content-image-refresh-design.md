# Portfolio Content and Image Refresh Design

## Goal

Update the landing page using the supplied content and image brief while preserving the existing visual layout and the current HeroSection and FooterSection implementations.

## Scope

- Keep `HeroSection` and `FooterSection` unchanged, except that the navigation CTA copy may be updated in the existing header markup if it is part of the preserved hero system.
- Refresh `ClientGallerySection` copy to honestly describe the businesses served and replace its five remote images with generated local editorial images.
- Refresh `ServicesSection` descriptions and CTA copy, keeping three cards and the existing layout. Replace its three remote images with generated local editorial images.
- Keep the existing real testimonial videos in `VideoTestimonialsSection`. Preserve the section heading and avoid inventing client outcomes. Only update generic captions if a defensible replacement is available; otherwise retain them.
- Replace FAQ answers with the supplied objection-handling copy, keeping the existing accordion interaction.
- Update `ContactSection` heading and description, keep its existing collage layout and rotating-image behavior, add a small number of useful fields: email, project type, and project details alongside the existing name and phone fields.
- Replace contact collage assets with generated local editorial images, without changing the overall three-column composition.

## Design direction

Use the existing warm editorial portfolio language: image-led sections, restrained typography, existing spacing/radius system, and accessible contrast. New generated images should feel documentary, candid, Canadian-SMB appropriate, and use muted olive, mustard, cream, and dark-green tones. No abstract filler, fake client portraits, fabricated testimonials, or invented metrics.

## Interaction and accessibility

- Preserve current section IDs and navigation targets where possible.
- Keep the FAQ keyboard-operable accordion behavior.
- Keep the contact form success state and add visible labels, appropriate input types, autocomplete values, and a required project-type select.
- Ensure generated images have meaningful alt text for content images and empty alt text for decorative contact collage images.
- Respect the existing responsive CSS behavior; only make targeted adjustments required by longer copy and the added fields.

## Verification

- Run ESLint.
- Run the production build with `npm run build`.
- Inspect the diff for accidental HeroSection/FooterSection redesign or invented proof claims.

