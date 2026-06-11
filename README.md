# Nox-Cheat-

NOX Cheats is a static GTA cheat-code web app. The main app now uses separate HTML, CSS, JavaScript, and data files so it is easier to maintain than a single large HTML file.

## Files

- `NoxCheat-v2.html` — main user app.
- `admin.html` — local admin panel for editing home page game cards.
- `assets/css/styles.css` — main app styles.
- `assets/css/admin.css` — admin panel styles.
- `assets/js/app.js` — main app navigation, settings, voice, game grid, and cheat rendering logic.
- `assets/js/security.js` — shared validation, sanitizing, and local admin session helpers.
- `assets/js/admin.js` — admin login and local game-card management.
- `assets/data/app-data.json` — documented static data shape for app/admin content.

## Run locally

Option 1: open `NoxCheat-v2.html` directly in a browser.

Option 2: run a small local server from the repository folder:

```bash
python3 -m http.server 8080
```

Then open:

- App: `http://localhost:8080/NoxCheat-v2.html`
- Admin panel: `http://localhost:8080/admin.html`

## Admin panel

The admin panel is a local static editor. Default PIN: `1234`.

It saves updated home game cards in browser `localStorage` under `nox_admin_games`, so changes are visible in the same browser when opening the app. Export JSON from the admin panel if you want to copy updated data into the repository.

> Security note: because this is a static app, the admin PIN is only a lightweight local gate. Use a real backend, authentication, and database before storing private production data.
