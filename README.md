# KAVIQ — Official Website & App Store Launch Kit

Official marketing website, legal/support pages, deterministic Seed Challenge fallback page, and App Store Connect launch assets for **KAVIQ** (*Train Your Reflexes in Milliseconds*) by **Rendezvous Labs**.

- **Live Website (GitHub Pages)**: [https://aroraharsh010.github.io/KAVIQ/](https://aroraharsh010.github.io/KAVIQ/)
- **Support & FAQ**: [https://aroraharsh010.github.io/KAVIQ/support/](https://aroraharsh010.github.io/KAVIQ/support/)
- **Privacy Policy**: [https://aroraharsh010.github.io/KAVIQ/privacy/](https://aroraharsh010.github.io/KAVIQ/privacy/)
- **Terms of Use**: [https://aroraharsh010.github.io/KAVIQ/terms/](https://aroraharsh010.github.io/KAVIQ/terms/)

---

## Repository Structure

```text
KAVIQ/
├── index.html                           # Flagship landing page (interactive demo, 8 drills, ecosystem, pricing)
├── styles.css                           # KAVIQ OLED Dark & Crisp Light design system
├── app.js                               # Theme toggle, playable Start Lights & 3x3 Reflex Wall, filters
├── 404.html                             # Custom 404 page
├── robots.txt & sitemap.xml             # Search indexing metadata
├── .nojekyll                            # Prevents GitHub Pages Jekyll from stripping .well-known/
├── _headers                             # Cloudflare Pages header rules for AASA (ready for kaviq.app)
├── .well-known/
│   └── apple-app-site-association       # Team ID 62JC783HBP Universal Links & App Clip config
├── privacy/index.html                   # App Review compliant Privacy Policy
├── terms/index.html                     # App Review Guideline 3.1.2 Terms of Use
├── support/index.html                   # Support & FAQ Help Center
├── c/index.html                         # Seed Challenge URL fallback page (?d=&s=&sc=&u=)
├── assets/
│   ├── app-icon.png, apple-touch-icon.png, favicon.png
│   ├── og-card.png                      # 1200x630 Open Graph social share preview
│   └── previews/                        # Crisp KAVIQ UI previews used on the website
├── app-store-connect/
│   ├── APP_STORE_CONNECT_KIT.md         # Copy-paste App Store metadata, ASO keywords, Review Notes & social posts
│   ├── iphone-6.9/                      # 6 screenshots @ 1320x2868 px (opaque PNG, no alpha)
│   ├── ipad-13/                         # 4 screenshots @ 2752x2064 px (opaque PNG, no alpha)
│   └── apple-watch/                     # 3 pure watchOS screenshots @ 416x496 px (opaque PNG, no alpha)
```

---

## Enabling GitHub Pages (1-Time Setup)

1. Go to **Repository Settings → Pages** on GitHub (`https://github.com/aroraharsh010/KAVIQ/settings/pages`).
2. Under **Build and deployment → Source**, select **Deploy from a branch** → Branch **`main`** → Folder **`/(root)`** → click **Save**.
3. Wait ~60 seconds for GitHub Pages to publish to `https://aroraharsh010.github.io/KAVIQ/`.

## Migrating to Custom Domain (`kaviq.app`) Later

All internal links use relative paths, so migrating to `kaviq.app` takes 3 quick steps:
1. Add a `CNAME` file containing `kaviq.app` (or deploy to Cloudflare Pages so `_headers` serves `/.well-known/apple-app-site-association` with `Content-Type: application/json`).
2. Update `og:url`, `og:image`, `robots.txt`, and `sitemap.xml` from `https://aroraharsh010.github.io/KAVIQ/` to `https://kaviq.app/`.
3. Update the Support, Marketing, and Privacy Policy URLs in App Store Connect to `https://kaviq.app/...`.
