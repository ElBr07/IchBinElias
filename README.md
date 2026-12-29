# Elias Braun – Persönliche Portfolio-Website

[![GitHub Pages](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge)](https://elbr07.github.io/IchBinElias/)
[![HTML](https://img.shields.io/badge/HTML5-CSS3-JavaScript-orange?style=for-the-badge)](index.html)

Private Vorstellungs- und Portfolio-Website von **Elias Braun** – erstellt im Enrichment-Kurs *„Mit KI zur eigenen Website“*.

## Über mich

Ich bin Elias Braun, Schüler am Helene-Lange-Gymnasium in Rendsburg (voraussichtliches Abitur 2027, aktueller Notendurchschnitt 2,27) und interessiere mich für **Softwareentwicklung, Informatik und Mathematik**.

Mich motiviert vor allem die Verbindung aus Struktur, Logik und der Möglichkeit, eigene Ideen in funktionierende Anwendungen umzusetzen. Aktuell lerne ich **Flutter** und arbeite an eigenen App- und Webprojekten (z. B. „RaumFinder HeLaRD“, ein interaktiver Schulraum-Finder mit Godot). Erste Berufserfahrung sammelte ich bei Schülerpraktika bei **ACO Ahlmann (IT)** und **Dampsoft (Produktentwicklung)** sowie als Mitglied der schulischen Informatik-AG.

Neben dem Programmieren interessieren mich **Schach, Schwimmen, Radfahren und Lesen**.

## Funktionen der Website

- **Home** – Persönliche Vorstellung mit Call-to-Action zu Projekten und Über-mich
- **About** – Detaillierter Steckbrief, Schwerpunkte, Praktika und Lebenslauf-Download
- **Skills** – Technische Kompetenzen mit Balken-Ansicht (Godot, Flutter, Java, Python, HTML/CSS, JavaScript, Git, Problemlösen, Lernbereitschaft)
- **Portfolio** – Projekte mit Technologie-Tags und Links (dynamisch aus `data/portfolio.json`)
- **Contact** – Kontaktdaten, vCard-Download und QR-Code (dynamisch aus `data/contact.json`)
- **Shop** – Gamification: Punkte sammeln, Themes und Effekte freischalten
- **Geheimer Bereich** – Freischaltbar über den Shop
- **Impressum** – Rechtliche Angaben
- **Responsive Design** – optimiert für Desktop und Mobile (Hamburger-Menü)
- **Dark-Theme** mit optionalen Neon-/Dark-Themes aus dem Shop

## Projektstruktur

```
IchBinElias/
├── index.html              # Home-Seite
├── impressum.html          # Impressum
├── README.md               # Diese Datei
├── script.js               # Globale UI-Interaktivität (Menü, aktive Links, Spielmodus)
├── loadVersion.js          # Cache-Busting über version.json
├── version.json            # Versionsnummer für Cache-Busting
├── style.css               # Globales Stylesheet (Design, Layout, Responsive)
├── FileTree.md             # Automatisch generierter Dateibaum
│
├── assets/
│   ├── font/               # Eigene Schriftarten (Google Sans Code u. a.)
│   ├── icons/              # Material Design Icons (SVG)
│   ├── img/                # Bilder (z. B. hallo.png)
│   ├── js/
│   │   ├── game.js         # Gamification (Punkte, Erfolge, Shop, Themes, Mausspur)
│   │   ├── contact-render.js # Rendert Kontakte aus data/contact.json
│   │   └── portfolio-render.js # Rendert Projekte aus data/portfolio.json
│   ├── projects/
│   │   └── RaumFinderHeLaRD/ # Exportiertes Godot-Projekt (Web)
│   └── downloads/
│       ├── Lebenslauf_Elias_Braun.pdf  # Lebenslauf als Download
│       └── apks/           # Android-App-Downloads
│
├── data/
│   ├── contact.json        # Kontaktdaten (Name, Adresse, E-Mail, Telefon, Links …)
│   └── portfolio.json      # Portfolio-Projekte (Titel, Beschreibung, Tech, Links)
│
└── pages/
    ├── about.html          # Über mich
    ├── contact.html        # Kontakt
    ├── portfolio.html      # Portfolio
    ├── skills.html         # Skills
    ├── shop.html           # Shop / Gamification
    └── secret.html         # Geheimer Bereich (freischaltbar)
```

## Lokale Entwicklung

Die Seite ist reine statische HTML/CSS/JS – kein Build-Schritt erforderlich.

1. Repository klonen:
   ```bash
   git clone https://github.com/ElBr07/IchBinElias.git
   cd IchBinElias
   ```
2. Im Browser öffnen, z. B. mit der Erweiterung „Live Server“ (VS Code) oder einem einfachen lokalen Server:
   ```bash
   python3 -m http.server 8000
   # dann http://localhost:8000 im Browser öffnen
   ```

> Hinweis: Einige Funktionen (Portfolio-, Kontakt-Rendering, QR-Code, Versions-Cache-Busting) laden JSON-Dateien per `fetch`. Diese funktionieren zuverlässig über einen lokalen HTTP-Server (nicht reines `file://`-Öffnen).

## Veröffentlichung über GitHub Pages

Die Seite ist auf GitHub Pages veröffentlicht unter:

> https://elbr07.github.io/IchBinElias/

So veröffentlichen Sie sie selbst:

1. Repository auf GitHub hochladen (Branch `main`).
2. In GitHub: **Settings → Pages**.
3. Unter „Build and deployment“ → **Branch: `main`** und **Folder: `/ (root)`** auswählen.
4. Auf „Save“ klicken. Nach kurzer Zeit ist die Seite unter der obigen URL erreichbar.

Bei jeder Änderung an `version.json` werden CSS/JS/Links automatisch mit einem neuen `?v=…`-Parameter versehen (Cache-Busting über `loadVersion.js`).

## Daten anpassen (Lebenslauf & Kontakt)

Alle personenbezogenen Inhalte liegen zentral in JSON-Dateien und lassen sich leicht anpassen:

- **`data/contact.json`** – Name, Adresse, E-Mail, Telefon, Webseite, GitHub, gewünschte Rolle, Sprachen usw.
- **`data/portfolio.json`** – Projekte mit Titel, Beschreibung, Icon, Technologie-Stack und Links.

Der aktuelle Inhalt basiert auf meinem Lebenslauf (Stand 30.07.2026):

| Bereich | Details |
|---------|---------|
| Schule | Helene-Lange-Gymnasium (HeLa), Rendsburg |
| Abschluss | Voraussichtliches Abitur 2027, DN 2,27 |
| Praktika | ACO Ahlmann SE & Co. KG (IT, 2023) · Dampsoft Software Vertrieb GmbH (Produktentwicklung, 2025) |
| EDV / Skills | Godot, Flutter (lernen), Java, Python, HTML/CSS, JavaScript, GIT, LaTeX (Grundlagen), Office Suite |
| Sprachen | Deutsch (Muttersprache), Englisch (verständlich) |
| Hobbys | Programmieren, Schach, Schwimmen, Radfahren, Lesen |
| E-Mail | elibraun2007@gmail.com |
| Telefon | +49 1590 6844175 |

## Technologien

- HTML5, CSS3 (CSS-Variablen, Grid, Flexbox, Glassmorphism, Responsive Media Queries)
- Vanilla JavaScript (ES6+)
- Git & GitHub Pages
- Godot (für das RaumFinder-Projekt)
- Flutter (aktuell im Lernen)

## Lizenz

Diese Website und die enthaltenen Inhalte (Texte, Code, Bilder) wurden von Elias Braun erstellt und stehen unter dessen Urheberrecht. Genutzte Drittkomponenten (Schriftarten, Icons) unterliegen ihren jeweiligen Lizenzen (siehe Impressum → Lizenzinformationen).

## Kontakt

E-Mail: elibraun2007@gmail.com  
GitHub: https://github.com/ElBr07  
Portfolio: https://elbr07.github.io/IchBinElias/pages/portfolio.html  

> **Datenschutz-Hinweis:** Der Lebenslauf-PDF enthält persönliche Daten (Adresse, Telefon, Geburtsdatum). Wenn Sie die Seite öffentlich veröffentlichen, entscheiden Sie selbst, ob Sie die Datei `assets/downloads/Lebenslauf_Elias_Braun.pdf` im Repository belassen möchten.

---

*Erstellt im Enrichment-Kurs „Mit KI zur eigenen Website“ – mit Unterstützung von KI-Werkzeugen.*
