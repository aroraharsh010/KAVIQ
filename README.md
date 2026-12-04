# KAVIQ — Official Website & App Store Launch Kit

Official marketing website, legal/support pages, deterministic Seed Challenge fallback page, and App Store Connect launch assets for **KAVIQ** (*Train Your Reflexes in Milliseconds*) by **Rendezvous Labs**.

- **Live Website**: [https://kaviq.app/](https://kaviq.app/)
- **Support & FAQ**: [https://kaviq.app/support/](https://kaviq.app/support/)
- **Privacy Policy**: [https://kaviq.app/privacy/](https://kaviq.app/privacy/)
- **Terms of Use**: [https://kaviq.app/terms/](https://kaviq.app/terms/)
- **Bug Reports & Feature Requests**: [GitHub Issues](https://github.com/aroraharsh010/KAVIQ/issues)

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

## Deployment (Cloudflare Pages & GitHub Pages)

- **Primary Production (`https://kaviq.app/`)**: Deployed via **Cloudflare Pages** connected to `main` (root `/`), which honors `_headers` so `/.well-known/apple-app-site-association` serves with `Content-Type: application/json` for Apple Universal Links and App Clips.
- **GitHub Pages Mirror**: Also compatible with **Settings → Pages → Deploy from a branch (`main` / `/(root)`)**.
