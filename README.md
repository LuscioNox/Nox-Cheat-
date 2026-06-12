# Nox-Cheat-

NOX Cheats is now a mobile-first **Gaming Hub** with GTA cheat codes, game guides, company profiles, Cloudinary/direct video trailer support, screenshots, real-time search, a saved library, and a local admin panel.

## Main features

- Fixed bottom navigation with: Home, Search, Library, Profile.
- Header hamburger menu with: Games, Game Companies, Settings, About, Contact, Admin Panel.
- Home sections: Trending Games, Featured Games, Latest Updates, Game Guides, Game Facts, Game Companies Preview.
- Real-time search across games, companies, guides, facts, tips, and cheat codes.
- Local Library with saved games, favorites, and recently viewed games.
- Game details with cheat codes, complete guide, story guide, mission guide, completion guide, tips, facts, screenshots, release date, company name, and trailer playback.
- Game Companies section with logo, description, website, popular games, release information, screenshots, and trailer playback.
- Dark theme support and profile customization.
- Admin data management for games, guides, facts, cheats, screenshots, videos, companies, and JSON import/export.

## Files

- `index.html` — main user app and GitHub Pages entrypoint.
- `NoxCheat-v2.html` — backward-compatible redirect to `index.html`.
- `admin.html` — local admin panel for editing Gaming Hub data.
- `assets/css/styles.css` — main app gaming-hub styles.
- `assets/css/admin.css` — admin panel styles.
- `assets/js/app.js` — main app navigation, pages, search, library, game details, cheat codes, video modal, and profile logic.
- `assets/js/security.js` — shared validation, sanitizing, URL validation, hub data validation, and admin session helpers.
- `assets/js/admin.js` — admin login and local data management.
- `assets/data/app-data.json` — documented static data shape for app/admin content.

## Run locally

Option 1: open `index.html` directly in a browser.

Option 2: run a local server from the repository folder:

```bash
python3 -m http.server 8080
```

Then open:

- App: `http://localhost:8080/index.html`
- Admin panel: `http://localhost:8080/admin.html`
- GitHub Pages root: `https://luscionox.github.io/Nox-Cheat-/`

## Admin panel

Default PIN: `1234`.

The admin panel saves updated hub data in browser `localStorage` under `nox_hub_data`, so changes are visible in the same browser after opening the app. Use JSON export/download to copy updated data into the repository if needed.

> Security note: because this is a static app, the admin PIN is only a lightweight local gate. Use a real backend, authentication, and database before storing private production data.

## GitHub Pages

GitHub Pages serves `index.html` automatically from the selected branch/root folder. After enabling Pages from the `main` branch and `/ (root)`, open:

```text
https://luscionox.github.io/Nox-Cheat-/
```

If an old link points to `NoxCheat-v2.html`, it redirects to `index.html`.
