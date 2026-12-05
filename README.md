# Joris — Musiker-Website

Statische Website. Kein Framework, kein Build-Schritt, keine externen Abrufe
(Schriften liegen lokal). Läuft auf Cloudflare Pages.

## Aufbau

```
index.html        Startseite: Hero, neuester Release, Musik, Über, Live, Newsletter, Kontakt
impressum.html    Impressum (Platzhalter ausfüllen!)
datenschutz.html  Datenschutzerklärung
404.html          Fehlerseite
style.css         komplettes Design
app.js            Footer-Jahr + Newsletter-Validierung (mehr nicht)
fonts/            Instrument Serif + Inter, lokal
_headers          Security-Header + Caching für Cloudflare Pages
```

## Was du ersetzen musst

Alle Stellen sind im HTML mit `ERSETZEN` kommentiert. Suche danach:

```powershell
Select-String -Path *.html -Pattern "ERSETZEN|\[" | Select-Object Filename, LineNumber, Line
```

Konkret:

1. **Name** — „Joris" steht in `index.html` (Hero, Footer, Titel), `impressum.html`,
   `datenschutz.html`, `404.html` und in den Meta-Tags.
2. **Stadt / Genre** — Hero-Zeile, JSON-LD (`"genre"`).
3. **Release-Daten** — Titel, Monat, Beschreibung und die Plattform-Links in
   `#release`. Cover unter `img/` ablegen und im `.media`-Block als `<img>` einsetzen.
4. **Diskografie** — Listeneinträge in `#musik`. Der Kommentar darüber zeigt den
   Block zum Kopieren für neue Releases.
5. **Über-Text** — drei Absätze in `#ueber`, plus Porträtfoto.
6. **Live-Termine** — solange keine Termine da sind, bleibt der leere Zustand stehen.
   Der Kommentar in `#live` enthält die fertige Liste zum Einkopieren.
7. **Newsletter** — das Formular validiert nur. Für echten Versand einen Dienst
   anbinden (Buttondown, MailerLite o. ä.) und in `app.js` den `fetch`-Aufruf
   ergänzen. Datenschutztext dann entsprechend anpassen.
8. **Kontakt** — Mailadresse (`mailto:` und Text) und die Social-Links mit echten
   Handles. Nicht genutzte Zeilen löschen.
9. **Impressum** — Name, Adresse, Mail. **Pflicht, bevor die Seite live geht.**
10. **OG-Bild** — `img/og.jpg` (1200 × 630 px) anlegen und in `index.html` die
    absolute URL eintragen.

Bilder gehören in einen Ordner `img/` (selbst anlegen). Empfehlung: Cover als
JPG/WebP, max. 1600 px, unter 300 KB.

## Lokal ansehen

`index.html` doppelklicken reicht. Für korrekte Pfade auf Unterseiten:

```powershell
python -m http.server 8080
```

## Veröffentlichen

Push auf `main`. Cloudflare Pages ist mit dem Repo verbunden und deployt automatisch.

Neues Projekt einrichten: **Cloudflare Dashboard → Workers & Pages → Create →
Pages → Connect to Git**, Framework `None`, Build-Command leer,
Output-Directory `/`.

## Design anpassen

Farben und Typografie stehen oben in `style.css` unter `:root`:

- `--paper` / `--paper-deep` — Hintergründe
- `--ink` / `--ink-soft` / `--muted` — Text
- `--accent` — Rot für Hover-Zustände
- `--gutter`, `--section` — Abstände

Schriften tauschen: Dateien in `fonts/` ersetzen und die `@font-face`-Blöcke
oben in `style.css` anpassen.
