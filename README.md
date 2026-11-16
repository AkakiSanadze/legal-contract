# LegalTech

Browser-based Georgian contract drafting tool. The app currently includes templates for residential leases, commercial leases, real-estate sales, vehicle sales, and employment agreements. It supports Georgian, English, Russian, and Georgian-English or Georgian-Russian document layouts.

The generated documents are drafts. The app does not verify that a template is suitable for a particular transaction or guarantee legal validity. Have the terms reviewed by a qualified lawyer before signing.

## Features

- Live document preview, reusable presets, and multiple local drafts.
- Hand-drawn signature images, inventory and annex forms, and JSON backup/restore.
- Print or save as PDF through the browser's print dialog.
- Word-compatible export as an HTML-based `.doc` file; this is not a native `.docx` file.
- Optional share links. A link contains the document data encoded with Base64, not encrypted. Anyone who receives the link can decode and read that data. Photos are omitted from share links.
- Progressive Web App caching for offline use after the app has been opened online.

## Privacy and storage

Drafts, signatures, and photos are stored in browser `localStorage` without encryption. Anyone with access to the browser profile may be able to read them. JSON backups also contain document data.

The app loads Google Fonts from an external service. Creating a share link puts contract data in the URL fragment in reversibly encoded form. Do not share links or backups unless you are comfortable disclosing their contents.

## Run locally

The page loads the JavaScript modules directly. Serve the project over HTTP to enable the service worker and offline caching:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in a modern browser. The service worker and offline caching require HTTP or HTTPS.

## Project structure

```text
index.html          Main application
about.html          About and FAQ page
marketing.html      Marketing and social-media materials
css/                Application styles
js/app.js           Application entry point
js/about.js         Standalone FAQ page behavior
js/                 Active ES modules for forms, templates, preview, storage, export, and API
templates/          Legacy rental JSON files; not loaded by the current application
assets/             Icons and marketing images
sw.js               Service worker and offline asset cache
manifest.json       PWA metadata
```

There is no build step; `index.html` imports `js/app.js` and its modules directly. The obsolete generated bundle has been removed so it cannot drift from the active source.

## Quality checks

Run `npm run check` with Node.js 22 or newer to run the built-in tests and check JavaScript syntax. GitHub Actions runs the same checks for pushes and pull requests.

The agent `postMessage` bridge trusts only same-origin messages by default. To enable an iframe or popup hosted on another origin, set the `legaltech-trusted-origins` meta tag in `index.html` to the exact origins you control.
