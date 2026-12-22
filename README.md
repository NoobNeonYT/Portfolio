# Weerapat "Save" Loungthong · Game Developer Portfolio

A static Game Developer portfolio designed as a **Modern Architectural Gallery / Steam-Style Storefront** built with vanilla HTML5, CSS3, and ES2020 JavaScript — zero build tools, zero frameworks, ready for GitHub Pages and local preview.

## Project Structure

```text
/
├── index.html               # App shell, fonts, SEO/OG metadata, inline SVG favicon
├── 404.html                 # Redirects cleanly back to ./
├── .nojekyll                # Disables Jekyll on GitHub Pages
├── README.md
├── EDITING_GUIDE.txt        # Thai quick-reference editing guide
├── css/
│   └── style.css            # Modern White + Crimson + Subtle Gold design system
├── js/
│   ├── projects-data.js     # Single source of truth (profile, projects, skills, awards)
│   └── app.js               # Hash SPA router, storefront, hybrid media, lightbox & toast
└── assets/
    └── img/
        ├── save-portrait.jpg
        ├── save-portrait-frown.jpg
        ├── projects/        # 16:9 covers for Unreal / Unity games
        └── thumbnail/       # 1:1 square icons for Minecraft mods
```

## Key Features

- **Above-the-Fold Storefront (`#/`):** Compact identity strip + Steam-style Hero Spotlight for flagship project `XOII` + balanced adaptive grid for core games + all 11 Minecraft mods visible immediately with live download aggregation (`cfwidget` API with static fallback).
- **Future-Ready Categories:** Supports `unreal`, `unity`, `minecraft`, and `tools` (e.g. Discord bots; auto-hidden when empty).
- **Hybrid Media Preview:** Supports optional muted `.mp4` / `.webm` preview clips (`media.previewVideo`) for autoplay on the spotlight and hover preview on game cards, with automatic fallback to static covers and click-to-load YouTube facades.
- **Case Study Detail View (`#/projects/<id>`):** Sticky Table of Contents, optional Behind-the-Scenes gallery (`technicalMedia`) with keyboard-navigable Lightbox, and optional code blocks (`codeSnippets`) with one-click copy + toast feedback.
- **About Page (`#/about`):** Dedicated profile page with portrait hover interaction, education, awards timeline, skills, and copyable contact details.

## Local Preview

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in your browser.

## Deploying to GitHub Pages

Push to the `main` branch (keeping `.nojekyll` at root) with GitHub Pages configured to deploy from `main / (root)`.
