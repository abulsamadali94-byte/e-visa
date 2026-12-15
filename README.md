# Document Information Demo (Mobile-First)

Mobile-first demo web page that shows document information, generates a real QR code for the document URL, and opens an existing demo PDF on a dynamic route.

> **DEMO ONLY:** This project displays a visible `DEMO — NOT AN OFFICIAL DOCUMENT` notice. It is not a government service and must not be used as real verification.

## What it does

- Mobile-first document information page (`/`)
- Real QR code generated from the current site domain + configured document number
- `HAP DOKUMENTIN` button opens the same URL as the QR code
- Dynamic document route: `/:numberOfVisa` (example: `/ALB10026998`)
- PDF viewer page for the mapped demo PDF
- Safe document-number to PDF mapping (no direct URL-to-filesystem path usage)
- Clean "Document not found" page for unknown numbers

## Configure the document

Edit `client/src/lib/documentConfig.js`:

- `numberOfVisa` - used in the QR/link route
- `fullName`, `visaType`, `serialNumber`, `institution`
- `documentPdfMap` - safe mapping of document number to PDF file in `client/public/documents/`

The QR URL is generated as:

```js
const documentUrl = `${window.location.origin}/${encodeURIComponent(numberOfVisa)}`;
```

## Local run

```bash
npm run install:all
npm run dev
```

- Frontend (dev): http://localhost:5173
- API/server: http://localhost:4000

## Production run (same as Render)

```bash
npm run install:all
npm run build
npm start
```

The Express server serves the built React app and the PDF/document routes on one port.

## Upload to GitHub

1. Create a new GitHub repository (empty).
2. In this project folder:

```bash
git add .
git commit -m "Prepare mobile-first demo for deployment"
git branch -M main
git remote add origin https://github.com/<YOUR-USER>/<YOUR-REPO>.git
git push -u origin main
```

If this repo already has a remote, just commit and push.

## Deploy on Render (recommended: Web Service)

This project should be deployed as a **Render Web Service** (Node/Express), because Express handles the SPA route refresh and host rules.

1. Push the project to GitHub.
2. In Render: **New +** -> **Web Service**.
3. Connect your GitHub repo.
4. Use these settings:
   - **Runtime:** Node
   - **Build Command:** `npm run install:all && npm run build`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
5. Add environment variable (optional, see below):
   - `PUBLIC_HOSTS` = `your-public-subdomain.example.com`
6. Deploy.

Render will provide a URL like `https://your-service.onrender.com`.

## Make the main domain NOT public, but subdomain public

Use this setup:

### 1) DNS / domains (recommended)
- Attach **only the public subdomain** to the Render service (example: `documents.example.com`).
- Do **not** attach the main domain (`example.com` / `www.example.com`) to this Render service.
- Point the main domain somewhere else (or leave it not serving this app).

This is the cleanest way to keep the main domain from serving this project.

### 2) App-level protection (recommended extra)
Set the `PUBLIC_HOSTS` environment variable on Render to the allowed public host(s):

```text
PUBLIC_HOSTS=documents.example.com
```

You can allow multiple hosts (comma-separated):

```text
PUBLIC_HOSTS=documents.example.com,your-service.onrender.com
```

How it works:
- Requests to allowed hosts are served normally.
- Requests to other hosts (including a main domain pointed to the same service) return `404 Not found`.
- `/api/health` remains available for Render health checks.

Important:
- If you set `PUBLIC_HOSTS`, include every host you want to work (including the Render `*.onrender.com` URL if you still want it public).
- If `PUBLIC_HOSTS` is empty, all hosts are allowed (useful for local development).

## After deploy

- Open the public subdomain (example: `https://documents.example.com/`)
- Confirm the QR code points to `https://documents.example.com/ALB10026998` (or your configured number)
- Scan the QR on a phone and confirm it opens the PDF page
- Test direct refresh on `/ALB10026998` (should work)

## Notes

- The PDF is a demo placeholder: `client/public/documents/sample-document.pdf`
- Replace it with your real PDF and update `documentPdfMap` in `client/src/lib/documentConfig.js`
- The old visa-check API routes are still present under `/api`, but the main UI is the mobile document page.
