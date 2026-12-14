# SME Marble Works — Premium Catalogue Website

A fast, responsive, enquiry-led static website for **SME Marble Works** based on the Instagram profile supplied by the project owner.

- Instagram: https://www.instagram.com/sme_1_1/
- Repository: https://github.com/harshrathore1640-collab/sme
- Default branch: `main`

## What's built

- Editorial homepage with premium deep-green, warm-stone and brass visual system
- Category cards for **Marble Fountains**, **Basins & Planters**, **Carved Stonework**
- **12 catalogue items** based on products and projects visible in the supplied screenshot
- Filtering by category; modal product details; project enquiry CTAs
- Copy-ready project enquiry message and Instagram messaging link
- Workshop craftsmanship, company introduction, custom project invitation, FAQ, contact form
- Mobile navigation, keyboard navigation for product cards, dialog focus management
- SEO meta tags, social previews, JSON-LD organization profile and custom favicon
- No backend, paid API, database, checkout or JavaScript framework

## Image provenance and replacement

All images used in the catalogue are **cropped from the Instagram screenshot supplied by the project owner**; no stock photos or another company's product photography have been substituted. They are assembled into a single 3-column × 4-row sprite:

`assets/showcase.webp`

Each of the twelve tiles corresponds to one product in `app.js` (indexed from 0 to 11). CSS uses `background-size: 300% 400%` and `background-position` to select individual tiles.

**Important:** The source is a compressed screenshot. The committed WebP file is a lightweight preview of those crops and will appear soft when enlarged. Before a final public launch, replace it with higher-resolution photographs authorized by the business; ideally use individual product images and update the cards accordingly.

The collection uses **descriptive product names**, not verified model/SKU names. Confirm stone species, availability, dimensions, prices, delivery and installation directly with the business.

## Contact and lead handling

The screenshot's phone/link text could not be verified reliably, so the site intentionally does **not** show an invented number or claim a particular shipping area. The primary contact channel is the official profile:

- https://www.instagram.com/sme_1_1/
- https://ig.me/m/sme_1_1

The enquiry form **does not collect or store submissions**. Its action opens an Instagram conversation and copies an enquiry text to the browser clipboard (with a manual copy fallback). The visitor should paste the text into the conversation and send it.

## Local development

The site is pure HTML, CSS and JavaScript. Run a basic local static server:

```bash
python -m http.server 8000
```

Open http://localhost:8000. No `npm install` or build command is required.

## Deployment

The project is ready for a standard static-file deployment on Cloudflare Pages, GitHub Pages or any static host.

For Cloudflare Pages (Git integration):
1. Select this repository and the `main` branch.
2. Framework preset: **None**.
3. Build command: **leave empty**.
4. Output directory: **repository root** (`/` or the hosting UI's equivalent).
5. Ensure the deployed build includes `index.html`, `styles.css`, `app.js`, `favicon.svg`, and `assets/showcase.webp`.

A custom domain and canonical URL have not been configured, so there is no invented sitemap URL.

## Pre-publication checklist

- [ ] Verify the business display name and preferred contact number.
- [ ] Add licensed original high-resolution product photography.
- [ ] Confirm product category labels and product naming with SME Marble Works.
- [ ] Confirm whether delivery/installation is available and its service area.
- [ ] Test Instagram messaging links on mobile, including users who aren't logged in.
- [ ] Test category filters and product-dialog buttons on mobile.
- [ ] Add domain-specific sitemap and canonical metadata once the domain exists.

No fake reviews, awards, years of experience, production statistics or product prices were invented.
