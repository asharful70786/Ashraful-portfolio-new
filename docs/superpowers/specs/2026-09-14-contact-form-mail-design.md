# Contact Form Mail Delivery Design

## Goal

Deliver submissions from `ContactSection` to `ashrafulmomin2@gmail.com` through Gmail SMTP using Nodemailer, without exposing credentials to the browser.

## Design

- `app/api/contact/route.js` accepts JSON `POST` requests, validates the required fields, and sends a plain-text plus HTML email through a server-only Nodemailer transporter.
- `components/contact-section.jsx` submits with `fetch`, shows a pending state, transitions to the existing success state only after a successful API response, and displays an accessible error message when delivery fails.
- `.env.local` provides `SMTP_USER`, `SMTP_PASS`, and `CONTACT_RECIPIENT`. The existing `.gitignore` keeps all `.env*` files out of version control.
- Gmail SMTP uses `smtp.gmail.com` with port `465` and `secure: true`; the supplied password is expected to be a Gmail App Password.

## Validation and errors

- Server validation requires name, phone, email, and project type; project details remain optional.
- Invalid JSON or fields return `400`; missing configuration returns `500` without revealing secrets; SMTP failures return a generic `500` response.
- The client prevents duplicate submissions while sending and keeps entered values available when an error occurs.

## Verification

- Run ESLint and `npm run build`.
- Run a direct route smoke test only when environment variables are available, without logging credential values.
