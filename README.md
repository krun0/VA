# Verso Altima Group — Static site package

This folder is a clean, responsive, SEO-friendly static website generated from your provided page copy and aligned to your brand standards.

## How to run locally
Open `index.html` in a browser, or use any static server.

Example (Python):
```bash
python -m http.server 8000
```

## What to replace
- `assets/img/logo.svg` — placeholder logo (replace with official logo)
- `assets/img/favicon.svg` — optional
- Social link placeholders in the footer
- `SITE_URL` / canonical URLs (currently: https://www.your-domain.com)

## WordPress / Elementor migration notes
This site is structured in a way that ports cleanly to Astra + Elementor:
- Each section is a clear block with consistent spacing
- Reusable patterns (Hero, cards, CTA) are consistent across pages
- Copy uses semantic HTML with heading hierarchy

## Forms
The contact form is a static wireframe (no backend). In WordPress, connect it to Elementor Forms + your email/CRM.