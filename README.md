# Passline

A demo visa-check app: type a serial number on the first page and you land on a result page showing the holder, visa type, issuing office, dates and a valid / expired / revoked status. English and Albanian included.

> **Demo only.** All people, numbers and offices are fictional. This is not an official service and is not affiliated with any government.

Stack: **React 18 + Vite** (client) and **Node.js + Express** (API).

## Requirements
- Node.js 18 or newer

## Quick start
```bash
npm run install:all   # installs root, server and client dependencies
npm run dev           # API on :4000, React app on http://localhost:5173
```
Open http://localhost:5173 and try `1`, `2` or `3` (or `DEMO-0001`, …).

## Production-style run
```bash
npm run build         # builds client/dist
npm start             # Express serves the API and the built app on http://localhost:4000
```
Set `PORT` to change the port.

## Project layout
```
server/
  src/index.js          Express app (helmet, rate limit, static serving)
  src/routes/visas.js   GET /api/visas/:serial
  src/lib/serial.js     Serial normalisation ("1" -> "DEMO-0001")
  src/data/records.js   Fictional sample data (swap for a real source)
  test/                 node:test unit tests (npm test)
client/
  src/pages/            CheckPage (page 1), ResultPage (page 2)
  src/components/       LanguageToggle, StatusBadge
  src/i18n.jsx          EN / SQ strings
  src/lib/api.js        fetch wrapper
```

## API
`GET /api/visas/:serial`
- `200` → `{ serial, holder, visaType, status, issuedOn, expiresOn, office: { en, sq } }`
- `400` → `{ "error": "invalid_serial" }`
- `404` → `{ "error": "not_found" }`

## Next steps for a real deployment
Replace `server/src/data/records.js` with a database or an authorised data source, add authentication for officers, audit logging, and HTTPS. Apply the customer's own branding.
