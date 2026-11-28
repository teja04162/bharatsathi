# BharatSathi

BharatSathi is a responsive, voice-first prototype for checking a fictional electricity bill and simulating its payment. It supports Telugu, Hindi, English (India), Tamil, and Kannada. It does **not** connect to an electricity provider or bank, and no real payment is made.

## Requirements

- Node.js 18 or newer
- npm
- A modern browser for voice input (Chrome or Edge recommended). Microphone access requires `localhost` or HTTPS.

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`). The Express demo API runs on `http://localhost:3001`; Vite proxies `/api` requests to it. For a production-style local run:

```bash
npm run build
npm start
```

Then open `http://localhost:3001`. Set `PORT` in the environment to use a different backend port. `.env.example` documents the optional setting.

## Run with Docker

Docker Compose builds and starts the production app at `http://localhost:3001`:

```bash
docker compose up --build
```

The Compose file defines one service because Express serves both the built React frontend and the API. Demo payment data is persisted under `server/data` on the host. Stop the container with `Ctrl+C`; run `docker compose down` to remove the container.

## Voice flow

1. Select the language and tap the microphone, or type into the message field.
2. Ask to check an electricity/current bill. Give the 10-digit consumer number when asked (or use the number pad).
3. Review the mock bill and explicitly confirm before the payment simulation.
4. View the generated transaction ID on the receipt. An already-paid consumer cannot be paid again.

Demo consumer numbers:

| Consumer number | Demo customer | Amount | Initial status |
| --- | --- | ---: | --- |
| `1234567890` | Ravi Kumar | ₹850 | Unpaid |
| `2345678901` | Lakshmi Devi | ₹1,240 | Unpaid |
| `3456789012` | Mohammed Irfan | ₹675 | Unpaid |
| `4567890123` | Meena Srinivasan | ₹2,100 | Paid |
| `5678901234` | Suresh Gowda | ₹990 | Unpaid |

The sample records are in `server/data/bills.json`. The API persists simulated payment receipts to `server/data/payments.json` when the service is running. This file is intentionally ignored by Git. If the API is unavailable, the browser falls back to local demo records and stores simulated receipts in localStorage on that device.

## API

- `GET /api/health` — demo API status
- `GET /api/bills/:consumerNumber` — fictional bill, including paid status
- `POST /api/payments` — create a simulated payment; JSON body: `{"consumerNumber":"1234567890"}`
- `GET /api/payments/:transactionId` — retrieve a simulated receipt

The API validates 10-digit numbers, returns 404 for unknown demo consumers, and returns 409 when a bill is already paid.

## Tests

Run API and rule-based intent tests with:

```bash
npm test
npm run build
```

### Browser acceptance checklist

The automated tests cover API lookup, missing/invalid consumers, a successful simulated payment, duplicate/already-paid bills, and mixed-language/Indic-digit intent helpers. Speech recognition and permission prompts depend on the browser and operating system; verify manually:

1. **English complete flow:** “Check my electricity bill” → `1234567890` → confirm “yes” → receipt.
2. **Telugu-English mix:** select Telugu; say “Na electricity bill check cheyyi”; provide the consumer number and confirm “అవును”.
3. **Invalid consumer:** enter `0000000000`; confirm the assistant asks for the number again.
4. **Decline:** look up an unpaid demo bill and say “no”; confirm cancellation without a receipt.
5. **Successful payment:** confirm payment and verify a simulated transaction ID.
6. **Microphone denied/unavailable:** deny browser permission or use a browser without SpeechRecognition; confirm the text field/keypad remain usable.
7. **Unclear input:** use the browser’s no-speech/unclear-input error path; confirm the retry prompt and text alternative.
8. **Already paid:** look up `4567890123`; confirm the paid status and that no payment is requested.

Browser speech recognition availability and language quality vary by browser, operating system, and locale. Chrome/Edge speech recognition may require an internet connection and access to the browser provider's recognition service; if that service is unreachable, the app displays an explanation and keeps text/keypad input available. BharatSathi does not record or store microphone audio. Speech synthesis depends on voices installed on the device: if a selected language has no voice, BharatSathi speaks the response using an available English voice and shows a notice. Installing that language's system speech voice enables replies in that language.

## Deployment

### GitHub

1. Create a GitHub repository and push this project to it.
2. Do not commit `.env` files or `server/data/payments.json`; both are ignored.
3. Enable repository security/dependency alerts as appropriate for your project.

### Live demo (Render)

The Express server serves the Vite production build, so deploy as one Node web service:

1. In Render, create a **Web Service** from the GitHub repository.
2. Use build command `npm install && npm run build`.
3. Use start command `npm start`; set `NODE_ENV=production` if desired.
4. Render sets `PORT` automatically. The application does not need API keys.
5. Open the Render URL and allow microphone access (HTTPS is required outside localhost).

The included demo database is fictional. Render's local filesystem may be ephemeral; receipts are prototype data and can reset when the service is redeployed. For persistent hosted demo receipts, attach a persistent disk at `server/data`, or replace the JSON store with a database before production use.

### Live demo (Vercel)

1. Import `teja04162/bharatsathi` from GitHub in the Vercel dashboard.
2. Keep the framework preset as **Vite** and the root directory as `./`.
3. Use `npm run build` as the build command and `dist` as the output directory (both are set in `vercel.json`).
4. Deploy. No environment variables or API keys are required.

The `api/` directory provides Vercel Functions for the demo REST API. Simulated payments are stored in the browser's localStorage so the same browser can see its receipt and paid status after a reload. Vercel Function memory is temporary and can reset; this demo does not provide a shared or durable payment database.

## Screenshots

Captured from the working local prototype:

- Desktop dashboard: [screenshots/dashboard.png](./screenshots/dashboard.png)
- Mobile dashboard: [screenshots/mobile-dashboard.png](./screenshots/mobile-dashboard.png)
- Simulated payment receipt: [screenshots/simulated-payment-receipt.png](./screenshots/simulated-payment-receipt.png)

Do not use real personal or account information in demo screenshots.
