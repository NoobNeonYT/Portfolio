# Weerapat "Save" Loungthong · Game Developer Portfolio

A pure static Game Developer portfolio built with vanilla HTML5, CSS3, and ES2020 JavaScript — zero build tools, zero frameworks, ready for GitHub Pages and local `file://` preview.

## Project Structure

```text
/
├── index.html
├── 404.html                  # Meta-refresh redirect to ./
├── .nojekyll                 # Disables Jekyll on GitHub Pages
├── README.md
├── css/
│   ├── style.css             # Design tokens, layout, HUD components, responsive rules
│   └── mascots.css           # Mascot overlay, sprite rendering, bubbles, FX keyframes
├── js/
│   ├── projects-data.js      # Profile, projects, skills, awards, socials (single source of truth)
│   ├── mascot-config.js      # Sprite dimensions, states, timings, breakpoints
│   ├── mascot-dialogues.js   # All mascot lines & idle banter sequences
│   ├── app.js                # Hash SPA router, view renderer, YouTube facade, Modrinth stats
│   └── mascot-manager.js     # MascotManager class & event triggers
└── assets/
    ├── sprites/              # butler.png, demon.png, coolgirl.png
    ├── img/                  # avatar.webp, og-cover.png, favicon.png
    │   └── projects/         # <project-id>.webp screenshots
    └── docs/                 # weerapat-loungthong-resume.pdf
```

## Editing Portfolio Content

All text, project entries, links, skills, and awards live in **`js/projects-data.js`** (`window.PORTFOLIO_DATA`).

- **YouTube videos:** Replace `"TODO_YOUTUBE_ID"` with the 11-character YouTube video ID (e.g. `"dQw4w9WgXcQ"`). Cards automatically render a lightweight thumbnail facade and load `youtube-nocookie.com` only on click.
- **Project screenshots:** Place `.webp` images in `assets/img/projects/<project-id>.webp`. If a video ID is still `TODO_YOUTUBE_ID` and the image is missing, a HUD `"CLIP INCOMING"` placeholder renders automatically.
- **External links:** Any project link whose `url` starts with `TODO` is automatically hidden until you fill in a real URL.
- **Modrinth live stats:** Set `stats.modrinthSlug` on any Minecraft project to fetch live download counts from the public Modrinth API (falls back to `stats.downloads` when offline or unset). CurseForge downloads remain manual.
- **Resume PDF:** Drop your PDF at `assets/docs/weerapat-loungthong-resume.pdf`.

## Editing Mascot Dialogues & Timings

- **Lines & Banter:** Edit **`js/mascot-dialogues.js`** (`window.MASCOT_DIALOGUES`). Add more strings to any array for more variety — a shuffle bag prevents immediate repeats. Supports `{project}` and `{tab}` variables.
- **Timings & Scale:** Edit **`js/mascot-config.js`** (`window.MASCOT_CONFIG`) to adjust cooldowns (`GLOBAL_COOLDOWN_MS`, `CHAR_COOLDOWN_MS`), typing speed (`TYPE_SPEED_MS`), or integer sprite scales (`SCALE_DESKTOP`, `SCALE_TABLET`, `SCALE_MOBILE`).

## Sprite Sheet Convention

Place one transparent-background PNG per character in `assets/sprites/`:

- `assets/sprites/butler.png`
- `assets/sprites/demon.png`
- `assets/sprites/coolgirl.png`

**Layout rules:**
1. Every frame must be exactly `FRAME_WIDTH × FRAME_HEIGHT` (default `64 × 64` px; optional per-character `frameWidth`, `frameHeight`, and `flip: true` overrides are supported in `mascot-config.js`).
2. **One row per state** in the exact row order defined in `mascot-config.js`:
   - **butler:** `0: idle (4f)`, `1: bow (6f)`, `2: point (4f)`, `3: angry (4f)`, `4: facepalm (5f)`
   - **demon:** `0: present (4f)`, `1: dramatic_bow (6f)`, `2: hype (6f)`, `3: sulk (4f)`, `4: panic (4f)`
   - **coolgirl:** `0: idle (4f)`, `1: adjust_glasses (5f)`, `2: point (4f)`, `3: cheer (6f)`, `4: sit_idle (4f)`
3. Frames run **left → right**. Leave unused cells in shorter rows transparent/empty.
4. Total sheet width = `maxFrames × FRAME_WIDTH`.
5. If a PNG is missing, the mascot gracefully renders a pixel-bordered placeholder showing its initial (`B`/`D`/`G`) and live state name.

## Local Preview & Debugging

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in your browser (or open `index.html` directly via `file://`).

- Append `?mascotDebug=1` to the URL to show the live Mascot Debug overlay (states, cooldowns, last trigger).
- Test lines from DevTools console via `window.mascots`, e.g.:
  ```js
  mascots.say("demon", "xo2Leave", { state: "panic", force: true });
  ```

## Deploying to GitHub Pages

1. Commit and push this repository to GitHub (keep `.nojekyll` at the repository root).
2. In your GitHub repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select your branch (e.g. `main`) and folder **`/ (root)`**, then click **Save**.
5. Your site will be live at `https://<username>.github.io/<repo-name>/` within 1–2 minutes.
