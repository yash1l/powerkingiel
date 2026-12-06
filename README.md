# POWERKINGIEL — Power Gadget Company (Static React Website)

A production-ready static corporate and wholesale product showcase website built with **React.js** and **Vite**.

## Project Folder Structure

```text
PowerKingel2/
├── index.html                        # Entry HTML with SEO metadata & typography
├── package.json                      # Dependencies and build scripts
├── vite.config.js                    # Static build configuration (relative base)
├── public/
│   └── favicon.svg                   # Brand crown + lightning favicon
└── src/
    ├── main.jsx                      # React mount entry point
    ├── App.jsx                       # Static-friendly HashRouter & route definitions
    ├── index.css                     # Global theme tokens & utility classes
    ├── assets/
    │   └── images/
    │       └── powerkingiel-logo.jpg # Client-provided brand logo
    ├── data/
    │   └── siteData.js               # Centralized brand, product, office & FAQ content
    ├── components/
    │   ├── common/                   # Reusable UI blocks (BrandLogo, PageBanner, SectionHeading)
    │   ├── layout/                   # Navbar, Footer, ScrollToTop
    │   └── sections/                 # Hero, About, Products, GlobalTrade, FAQ, Contact
    └── pages/                        # HomePage, AboutPage, ProductsPage, ContactPage
```

## Customization for Client

All company details, office addresses, business hours, email/phone contacts, products, and FAQs are centralized in:
- `src/data/siteData.js`

Replace the placeholder office addresses, phone numbers, and email addresses in `siteConfig` before deploying to production.

## Local Development & Static Build

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build static production files into dist/
npm run build

# Preview production static build locally
npm run preview
```

The `npm run build` command outputs pure static files (`HTML`, `CSS`, `JS`, and assets) in the `dist/` directory, ready to deploy to Netlify, Vercel, GitHub Pages, Cloudflare Pages, AWS S3, or any static web server.

## Deploy to Netlify

Connect the GitHub repository to Netlify and use the build settings in `netlify.toml`:

- Build command: `npm run build`
- Publish directory: `dist`

Netlify installs dependencies from `package-lock.json`; `node_modules/` and the generated `dist/` output are excluded from Git.
# powerkingiel
