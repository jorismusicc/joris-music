# Joris Music — Platzhalter-Website

Statische Coming-Soon-Seite. Kein Framework, kein Build-Schritt, keine npm-Abhängigkeiten.
Einfach hochladen und fertig.

## Dateien

| Datei        | Zweck                                              |
| ------------ | -------------------------------------------------- |
| `index.html` | Die eigentliche Seite                              |
| `style.css`  | Design (Aurora-Hintergrund, Equalizer, Glass-Cards) |
| `app.js`     | Maus-Spotlight, Jahr im Footer, Formular-Platzhalter |
| `404.html`   | Eigene Fehlerseite (komplett eigenständig, ohne externe CSS-Datei) |
| `_headers`   | Sicherheits-Header + Caching (Cloudflare Pages)    |
| `robots.txt` | Suchmaschinen-Freigabe                             |

## Lokal ansehen

Doppelklick auf `index.html` reicht schon. Für realistischere Bedingungen
(z. B. damit `/style.css` in der 404-Seite lädt):

```powershell
# mit Python (falls installiert)
python -m http.server 8080
```

Dann <http://localhost:8080> öffnen.

## Auf Cloudflare veröffentlichen — Option A: Pages (einfachster Weg)

1. <https://dash.cloudflare.com> öffnen → **Workers & Pages** → **Create** → **Pages**.
2. **Upload assets** (Direkt-Upload) wählen.
3. Den kompletten Ordner `Joris-music` hineinziehen (oder die Dateien daraus).
4. **Deploy site** klicken. Nach ein paar Sekunden gibt es eine URL wie
   `https://joris-music.pages.dev`.

Kein Build-Command, kein Framework-Preset, Output-Directory = der Ordner selbst.

## Auf Cloudflare veröffentlichen — Option B: Pages + Git

1. Ordner in ein GitHub-Repo pushen.
2. In Cloudflare: **Pages** → **Connect to Git** → Repo wählen.
3. Framework-Preset: **None**. Build command: *leer*. Build output directory: `/`.
4. Deploy. Jeder Push aktualisiert die Seite automatisch.

## Auf Cloudflare veröffentlichen — Option C: Wrangler (Worker mit Assets)

Nur nötig, wenn du später echte Server-Logik (z. B. das E-Mail-Formular) willst.
Voraussetzung: Node.js installiert.

```powershell
npm i -D wrangler
npx wrangler login
npx wrangler deploy --assets . --name joris-music --compatibility-date 2026-01-01
```

## Eigene Domain

Im Cloudflare-Dashboard beim Pages-Projekt unter **Custom domains** →
`joris-music.de` (oder was auch immer) hinzufügen. DNS-Einträge macht Cloudflare
bei einer dort verwalteten Domain automatisch.

## Was noch Platzhalter ist

- Die drei Karten (Drops / Live / About) sind reiner Text.
- Die Social-Links im Footer zeigen auf `#`.
- Das E-Mail-Formular validiert nur und zeigt eine Hinweis-Meldung — es speichert
  nichts. Für echte Anmeldungen: Cloudflare Worker + KV/D1 oder ein Dienst wie Buttondown.
- Kein echtes Audio — der Equalizer ist reines CSS.

## Anpassen

- Farben: oben in `style.css` unter `:root` (`--violet`, `--cyan`, `--pink`, `--bg`).
- Texte: direkt in `index.html`.
- Fonts: Google Fonts `Outfit` + `Space Mono` (in `index.html` verlinkt).
