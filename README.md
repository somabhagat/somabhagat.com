# somabhagat.com

Personal website and technical blog of **Soma Bhagat** — Payments Product Expert writing on European payment regulation, clearing infrastructure, messaging standards, and agentic commerce.

I use this space to bridge engineering realities (APIs, ISO messaging, DevOps, tokenisation) with business and regulatory drivers across European payments.

## Editorial Focus

- **Regulation & Sovereignty:** PSD1–PSD3/PSR, Open Banking, SCA, Wero, and the Digital Euro.
- **Rails & Infrastructure:** SEPA, Swiss payments (SIC5, QR-bill, TWINT), BaaS, A2A/P2P rails, and ISO 8583 / ISO 20022 messaging.
- **Agentic AI & Engineering:** Agentic commerce (Mastercard Agent Pay), Passkeys, DevOps, and AI-assisted engineering.
- **Perspective:** Career resilience, product delivery, and practical lessons from card schemes and acquiring.

## Structure

- `index.html` — Landing page with full-width banner, background highlights, and Featured Blogs
- `allblogs.html` — Complete blog archive with topic filters and cover images
- `about.html` — Full-width portrait, technical background, career history, and credentials
- `blogs/` — Static HTML blog posts with inline SVG diagrams, interactive charts, and references
- `assets/js/layout.js` — Shared site header, footer, social links, scheduled date labels, and cookie-free Umami analytics
- `assets/css/` — Shared master stylesheet (`master.css`), core blog stylesheet (`blog.css`), and specialized per-post components (`blog-extras.css`)
- `assets/images/` — Portrait banners (`A11.png`, `A7.jpg`), favicon (`favicon.svg`), vector maps, icons (`assets/images/icons/`), and blog thumbnails (`assets/images/blogs/`)
- `CNAME`, `.nojekyll`, `sitemap.xml`, `robots.txt` — GitHub Pages custom domain (`somabhagat.com`) and search indexing configuration

## Editorial & Technical Standards

- **Design system:** Consistent modular themes and components across `master.css`, `blog.css`, and `blog-extras.css`.
- **Source-backed writing:** Every blog post includes a **References & Resources** section citing primary regulatory, scheme, or technical sources.
- **Diagrams & maps:** Clean inline SVG/CSS flow diagrams and factual vector maps (e.g., Wikimedia SVGs) rather than AI-generated maps.
- **Relative paths:** All internal links and assets use relative paths (e.g., `../assets/images/...` inside `blogs/`).

## Local Preview

Open `index.html` directly or serve the directory over any static server. All links and assets use relative paths with zero build steps or backend dependencies.
