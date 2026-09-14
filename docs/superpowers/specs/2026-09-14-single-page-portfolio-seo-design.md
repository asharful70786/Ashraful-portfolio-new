# Single-Page Portfolio SEO Design

## Goal

Make `ashraful.in` technically complete and accurately described for search engines, AI systems, and social sharing without adding claims that are not visible on the portfolio.

## Approach

Use Next.js 16 metadata conventions and keep all production URLs fixed to `https://ashraful.in`. Generate share and Apple touch images with Next.js metadata image routes so their dimensions and URLs remain valid without introducing manually maintained duplicate assets.

## Metadata

- Position Ashraful Momin as a web designer and full-stack developer for growing businesses.
- Add canonical, authorship, publisher, explicit crawler directives, Open Graph, and Twitter metadata.
- Use the generated 1200 x 630 Open Graph image for social previews.

## Structured Data

- Render a single JSON-LD graph on the homepage containing `Person`, `ProfessionalService`, `WebSite`, and `FAQPage` entities.
- Connect entities with stable `@id` values.
- Use the supplied LinkedIn, GitHub, and Instagram profiles in `sameAs`.
- Match service types and FAQ answers to visible page content.
- Omit `Review` and `AggregateRating`: the current cards do not provide attributable written review text or genuine numeric ratings.

## Technical SEO

- Keep one root entry in the sitemap and use the production domain unconditionally.
- Allow crawlable pages, disallow API endpoints, and advertise the production sitemap.
- Add a web manifest and generated Apple touch icon.
- Preserve the existing semantic page structure and Next.js image/font usage, which already satisfy the requested baseline.

## Verification

- Run lint and a production build.
- Inspect generated HTML and metadata routes from build output where possible without starting a development server.
- Validate JSON-LD syntax locally. Live Rich Results, social-debugger, and Lighthouse URL checks require the completed changes to be deployed and will be reported separately from local verification.
